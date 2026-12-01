import schedule from '@/archive/officialSchedule.json';
import { clearSession, getToken, setToken } from './auth';
import { ApiError } from './api';
import { calculateMatchPredictionScore } from './scoring';
import type { LeaderboardEntry, Match, MatchMethod, Participant, Prediction } from './types';

const PARTICIPANT_KEY = 'barefoot_current_participant';
const ACCOUNTS_KEY = 'barefoot_archive_accounts';
const PREDICTIONS_KEY = 'barefoot_archive_predictions';
const OVERRIDES_KEY = 'barefoot_archive_match_overrides';

interface FixtureAccount {
  participant: Participant;
  passwordDigest: string;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value));
}

function baseMatches(): Match[] {
  return (schedule as Match[]).map((match) => ({ ...match }));
}

function loadOverrides(): Record<string, Match> {
  return readJson<Record<string, Match>>(OVERRIDES_KEY, {});
}

function loadPredictions(): Prediction[] {
  const rows = readJson<Prediction[]>(PREDICTIONS_KEY, []);
  return Array.isArray(rows) ? rows : [];
}

function loadAccounts(): FixtureAccount[] {
  const rows = readJson<FixtureAccount[]>(ACCOUNTS_KEY, []);
  return Array.isArray(rows) ? rows : [];
}

function persistPredictions(rows: Prediction[]): void {
  writeJson(PREDICTIONS_KEY, rows);
}

export async function getMatches(): Promise<Match[]> {
  const overrides = loadOverrides();
  return baseMatches().map((match) => overrides[match.id] ?? match);
}

export async function adminGetMatches(): Promise<Match[]> {
  const matches = await getMatches();
  const predictions = loadPredictions();
  return matches.map((match) => {
    const related = predictions.filter((prediction) => prediction.matchId === match.id);
    const scored = related.filter((prediction) => prediction.pointsAwarded !== undefined).length;
    return {
      ...match,
      predictionStats: {
        total: related.length,
        scored,
        unscored: related.length - scored,
      },
    };
  });
}

async function digestPassword(password: string): Promise<string> {
  const bytes = new TextEncoder().encode(`barefoot-archive-v1:${password}`);
  const buf = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(buf)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

function currentParticipant(): Participant | null {
  try {
    const raw = localStorage.getItem(PARTICIPANT_KEY);
    return raw ? (JSON.parse(raw) as Participant) : null;
  } catch {
    return null;
  }
}

function remember(participant: Participant, token: string): void {
  setToken(token);
  localStorage.setItem(PARTICIPANT_KEY, JSON.stringify(participant));
}

export async function joinParticipant(data: {
  fullName: string;
  displayName: string;
  email: string;
  password: string;
  phone?: string;
  city?: string;
  country?: string;
  favoriteTeam?: string;
}): Promise<{ participant: Participant; token: string; isAdmin: boolean }> {
  const accounts = loadAccounts();
  const email = data.email.toLowerCase();
  const displayName = data.displayName.trim();
  if (accounts.some((account) => account.participant.displayName.toLowerCase() === displayName.toLowerCase())) {
    throw new ApiError('Display name already taken', 409, { code: 'DISPLAY_NAME_TAKEN' });
  }
  if (accounts.some((account) => account.participant.email === email)) {
    throw new ApiError('Email already registered', 409, { code: 'EMAIL_TAKEN' });
  }
  const participant: Participant = {
    id: `fixture-${crypto.randomUUID()}`,
    fullName: data.fullName,
    displayName,
    email,
    phone: data.phone,
    city: data.city,
    country: data.country,
    favoriteTeam: data.favoriteTeam,
    createdAt: new Date().toISOString(),
  };
  accounts.push({ participant, passwordDigest: await digestPassword(data.password) });
  writeJson(ACCOUNTS_KEY, accounts);
  const token = `fixture.${participant.id}`;
  remember(participant, token);
  return { participant, token, isAdmin: true };
}

export async function loginParticipant(
  email: string,
  password: string,
): Promise<{ participant: Participant; token: string; isAdmin: boolean }> {
  const accounts = loadAccounts();
  const account = accounts.find((item) => item.participant.email === email.toLowerCase());
  const digest = await digestPassword(password);
  if (!account || account.passwordDigest !== digest) {
    throw new ApiError('Invalid email or password', 401, { code: 'INVALID_CREDENTIALS' });
  }
  const token = `fixture.${account.participant.id}`;
  remember(account.participant, token);
  return { participant: account.participant, token, isAdmin: true };
}

export async function verifySession(): Promise<{ participant: Participant; isAdmin: boolean } | null> {
  const token = getToken();
  if (!token?.startsWith('fixture.')) {
    if (token) clearSession();
    return null;
  }
  const participant = currentParticipant();
  const account = loadAccounts().find((item) => item.participant.id === participant?.id);
  if (!participant || !account) {
    clearSession();
    return null;
  }
  return { participant: account.participant, isAdmin: true };
}

export async function getMyPredictions(): Promise<Prediction[]> {
  const participant = currentParticipant();
  if (!participant || !getToken()?.startsWith('fixture.')) return [];
  return loadPredictions().filter((prediction) => prediction.participantId === participant.id);
}

function scoreAndStore(prediction: Prediction, match: Match, rows: Prediction[]): Prediction {
  const scored = calculateMatchPredictionScore(prediction, match);
  const index = rows.findIndex((item) => item.id === prediction.id);
  rows[index] = scored;
  persistPredictions(rows);
  return scored;
}

export async function savePrediction(
  data: {
    matchId: string;
    team1ScorePredicted: number;
    team2ScorePredicted: number;
    winnerPredicted: string;
    methodPredicted: string;
  },
  existingId?: string,
): Promise<Prediction> {
  const participant = currentParticipant();
  if (!participant) throw new ApiError('Sign in on this device to save a prediction', 401);
  const match = (await getMatches()).find((item) => item.id === data.matchId);
  if (!match) throw new ApiError('Match not found', 404);
  const rows = loadPredictions();
  const now = new Date().toISOString();
  let prediction: Prediction;
  if (existingId) {
    const index = rows.findIndex((item) => item.id === existingId && item.participantId === participant.id);
    if (index < 0) throw new ApiError('Prediction not found', 404);
    prediction = {
      ...rows[index],
      team1ScorePredicted: data.team1ScorePredicted,
      team2ScorePredicted: data.team2ScorePredicted,
      winnerPredicted: data.winnerPredicted,
      methodPredicted: data.methodPredicted as MatchMethod,
      updatedAt: now,
    };
    rows[index] = prediction;
  } else {
    prediction = {
      id: `fixture-pred-${crypto.randomUUID()}`,
      participantId: participant.id,
      matchId: data.matchId,
      team1ScorePredicted: data.team1ScorePredicted,
      team2ScorePredicted: data.team2ScorePredicted,
      winnerPredicted: data.winnerPredicted,
      methodPredicted: data.methodPredicted as MatchMethod,
      submittedAt: now,
      updatedAt: now,
    };
    rows.push(prediction);
  }
  return scoreAndStore(prediction, match, rows);
}

export async function getLeaderboard(): Promise<LeaderboardEntry[]> {
  const matches = new Map((await getMatches()).map((match) => [match.id, match]));
  const totals = new Map<string, LeaderboardEntry>();
  for (const account of loadAccounts()) {
    totals.set(account.participant.id, {
      participantId: account.participant.id,
      displayName: account.participant.displayName,
      totalPoints: 0,
      correctWinners: 0,
      exactScores: 0,
      goalDifferenceBonuses: 0,
      methodBonuses: 0,
      predictionsCount: 0,
    });
  }
  for (const prediction of loadPredictions()) {
    const match = matches.get(prediction.matchId);
    if (!match) continue;
    const scored = calculateMatchPredictionScore(prediction, match);
    const entry = totals.get(prediction.participantId);
    if (!entry) continue;
    entry.predictionsCount += 1;
    entry.totalPoints += scored.pointsAwarded ?? 0;
    if (scored.correctWinner) entry.correctWinners += 1;
    if (scored.exactScore) entry.exactScores += 1;
    if (scored.correctGoalDifference) entry.goalDifferenceBonuses += 1;
    if (scored.correctMethod) entry.methodBonuses += 1;
  }
  return [...totals.values()].sort((a, b) => b.totalPoints - a.totalPoints || a.displayName.localeCompare(b.displayName));
}

export async function adminUpdateMatch(
  matchId: string,
  update: Partial<Match>,
): Promise<Match & { scoringResult?: { scored: number; errors: number } | null }> {
  const current = (await getMatches()).find((match) => match.id === matchId);
  if (!current) throw new ApiError('Match not found', 404);
  const next: Match = { ...current, ...update, id: matchId };
  const overrides = loadOverrides();
  overrides[matchId] = next;
  writeJson(OVERRIDES_KEY, overrides);
  const rows = loadPredictions();
  let scored = 0;
  for (const prediction of rows) {
    if (prediction.matchId !== matchId) continue;
    scoreAndStore(prediction, next, rows);
    scored += 1;
  }
  return { ...next, scoringResult: { scored, errors: 0 } };
}

export async function adminRecalculate(): Promise<{ recalculated: number; predictionsScored: number; errors: number }> {
  const matches = await getMatches();
  const rows = loadPredictions();
  let predictionsScored = 0;
  for (const match of matches) {
    for (const prediction of rows) {
      if (prediction.matchId !== match.id) continue;
      scoreAndStore(prediction, match, rows);
      predictionsScored += 1;
    }
  }
  return { recalculated: matches.length, predictionsScored, errors: 0 };
}
