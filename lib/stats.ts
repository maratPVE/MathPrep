'use client';
import type { QuizResult } from './types';

const STORAGE_KEY = 'bac-maths-results';

export function saveResult(result: QuizResult): void {
  if (typeof window === 'undefined') return;
  const existing = getResults();
  existing.unshift(result);
  const trimmed = existing.slice(0, 100);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
}

export function getResults(): QuizResult[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getStatsByChapter(): Record<string, { attempts: number; avgScore: number; bestScore: number }> {
  const results = getResults();
  const byChapter: Record<string, number[]> = {};
  for (const r of results) {
    const pct = Math.round((r.score / r.total) * 100);
    if (!byChapter[r.chapter]) byChapter[r.chapter] = [];
    byChapter[r.chapter].push(pct);
  }
  const stats: Record<string, { attempts: number; avgScore: number; bestScore: number }> = {};
  for (const [ch, scores] of Object.entries(byChapter)) {
    stats[ch] = {
      attempts: scores.length,
      avgScore: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
      bestScore: Math.max(...scores),
    };
  }
  return stats;
}

export function clearResults(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}
