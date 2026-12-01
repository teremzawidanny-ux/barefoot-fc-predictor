export function shouldUseLivePredictor(flag: string | undefined, backendUrl: string | undefined): boolean {
  return flag === 'true' && typeof backendUrl === 'string' && backendUrl.trim().length > 0;
}

export function predictorLiveEnabled(): boolean {
  return shouldUseLivePredictor(import.meta.env.VITE_PREDICTOR_LIVE, import.meta.env.VITE_BACKEND_URL);
}
