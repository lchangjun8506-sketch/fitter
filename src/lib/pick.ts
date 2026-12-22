/** 오늘 고른 부위 (이 기기에 저장, 날짜가 바뀌면 다시 고름) */
import { ROUTINES } from '../data/exercises';
import type { Routine } from './types';

const KEY = 'fitter.pick';

export interface Pick {
  date: string;
  routine: Routine;
}

export function getPick(): Pick | null {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Pick | null;
    return p && ROUTINES.includes(p.routine) ? p : null;
  } catch {
    return null;
  }
}

export function savePick(p: Pick) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* noop */
  }
}
