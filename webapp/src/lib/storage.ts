import { api } from './api';
import { setToken, clearSession, getToken } from './auth';
import { Participant, Match, Prediction, LeaderboardEntry } from './types';
import { predictorLiveEnabled } from './predictorMode';
import * as fixture from './fixtureStore';

const PARTICIPANT_KEY = 'barefoot_current_participant';

export function getCurrentParticipant(): Participant | null {
  try {
    const raw = localStorage.getItem(PARTICIPANT_KEY);
    return raw ? (JSON.parse(raw) as Participant) : null;
  } catch {
    return null;
  }
}

export function setCurrentParticipant(p: Participant): void {
  localStorage.setItem(PARTICIPANT_KEY, JSON.stringify(p));
}

export function clearCurrentParticipant(): void {
  clearSession();
}

export function isLoggedIn(): boolean {
  return !!getToken();
}

export async function verifySession(): Promise<{ participant: Participant; isAdmin: boolean } | null> {
  if (!predictorLiveEnabled()) return fixture.verifySession();
  if (!getToken()) return null;
  try {
    const result = await api.get<{ participant: Participant; isAdmin: boolean }>('/api/auth/me');
    setCurrentParticipant(result.participant);
    return result;
  } catch {
    clearSession();
    return null;
  }
}

export async function joinParticipant(data: {
  fullName: string; displayName: string; email: string; password: string;
  phone?: string; city?: string; country?: string; favoriteTeam?: string;
}): Promise<{ participant: Participant; token: string; isAdmin: boolean }> {
  if (!predictorLiveEnabled()) return fixture.joinParticipant(data);
  const result = await api.post<{ participant: Participant; token: string; isAdmin: boolean }>('/api/auth/join', data);
  setToken(result.token);
  setCurrentParticipant(result.participant);
  return result;
}

export async function loginParticipant(email: string, password: string): Promise<{ participant: Participant; token: string; isAdmin: boolean }> {
  if (!predictorLiveEnabled()) return fixture.loginParticipant(email, password);
  const result = await api.post<{ participant: Participant; token: string; isAdmin: boolean }>('/api/auth/login', { email, password });
  setToken(result.token);
  setCurrentParticipant(result.participant);
  return result;
}

export async function getMatches(): Promise<Match[]> {
  if (!predictorLiveEnabled()) return fixture.getMatches();
  return api.get<Match[]>('/api/matches');
}

export async function adminGetMatches(): Promise<Match[]> {
  if (!predictorLiveEnabled()) return fixture.adminGetMatches();
  return api.get<Match[]>('/api/admin/matches');
}

export async function adminUpdateMatch(matchId: string, update: Partial<Match>): Promise<Match> {
  if (!predictorLiveEnabled()) return fixture.adminUpdateMatch(matchId, update);
  return api.put<Match>(`/api/admin/matches/${matchId}`, update);
}

export async function adminRecalculate(): Promise<{ recalculated: number }> {
  if (!predictorLiveEnabled()) return fixture.adminRecalculate();
  return api.post<{ recalculated: number }>('/api/admin/recalculate');
}

export async function getMyPredictions(): Promise<Prediction[]> {
  if (!predictorLiveEnabled()) return fixture.getMyPredictions();
  if (!getToken()) return [];
  try {
    return await api.get<Prediction[]>('/api/predictions/mine');
  } catch {
    return [];
  }
}

export async function savePrediction(
  data: { matchId: string; team1ScorePredicted: number; team2ScorePredicted: number; winnerPredicted: string; methodPredicted: string },
  existingId?: string
): Promise<Prediction> {
  if (!predictorLiveEnabled()) return fixture.savePrediction(data, existingId);
  if (existingId) {
    return api.put<Prediction>(`/api/predictions/${existingId}`, data);
  }
  return api.post<Prediction>('/api/predictions', data);
}

export async function getLeaderboard(): Promise<LeaderboardEntry[]> {
  if (!predictorLiveEnabled()) return fixture.getLeaderboard();
  return api.get<LeaderboardEntry[]>('/api/leaderboard');
}

export function getParticipants(): Participant[] { return []; }
export function saveParticipant(_p: Participant): void {}
export function initializeMatches(_m: Match[]): void {}
export function initializePredictions(_p: Prediction[]): void {}
export function getMatches_sync(): Match[] { return []; }
export function getPredictions(): Prediction[] { return []; }
export function saveMatch(_m: Match): void {}
