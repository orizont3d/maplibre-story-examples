// SPDX-License-Identifier: MIT
// SPDX-FileCopyrightText: Copyright (c) 2026 Alexa Cristina (MapTheClouds)
// The types of zones.js: where things sit on a story, per shape of the window.
export type Shape = '16x9' | '4x5' | '9x16' | 'phone';
export interface Zone { safe: { top: number; right: number; bottom: number; left: number }; line: number; band: [number, number]; foot: number }
export const ZONES: Record<Shape, Zone>;
export function shapeOf(w: number, h: number): Shape;
export function restIn(zone: Zone, h: number, H: number, top?: number): number;
export function contrast(a: readonly number[], b: readonly number[]): number;
export function cardAlpha(panel: readonly number[], inks: readonly (readonly number[])[], o?: { ratio?: number; min?: number; max?: number }): number;
