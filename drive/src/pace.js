import { clamp, lerp } from './util.js';
/* 자율주행 속도: 일반도로와 고속도로에서 고른 범위 안에서, 길의 제한속도에 맞춰 정한다 */
export const LO = [[30, 50], [50, 70], [70, 90]], HI = [[70, 90], [90, 110], [110, 130]];
export const isFast = (C) => (C.limit || 100) >= 70;
export const roadKind = (C) => (!isFast(C) ? '일반도로' : (C.limit || 100) >= 90 ? '고속도로' : '빠른 도로');
export const level = (C, p) => (isFast(C) ? p.hi : p.lo);
/* 다른 차들의 흐름: 내가 무엇을 고르든 길마다 정해진 만큼 달린다 */
export const flowV = (C) => (C.limit || 100) * (isFast(C) ? 0.94 : 1);
export function paceV(C, p) { const L = C.limit || 100, f = L >= 70, [a, b] = f ? HI[p.hi] : LO[p.lo]; return Math.min(lerp(a, b, f ? clamp((L - 80) / 30, 0, 1) : clamp((L - 30) / 20, 0, 1)), L + 30); }
