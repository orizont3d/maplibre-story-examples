// SPDX-License-Identifier: MIT
// SPDX-FileCopyrightText: Copyright (c) 2026 Alexa Cristina (MapTheClouds)
// The types of map-scene.js: the scene of a story on a MapLibre map the host already has, for the story page.
import type { IControl, Map as MLMap } from 'maplibre-gl';
import type { Padding, Step, Story, StoryPlayer } from '@orizont3d/maplibre-story';
import type { PageScene } from './story-page.js';

type Lang = 'en' | 'ro';

/** The Video's frame over the map, as the host gives it (for example mountClipFrame of
 *  @orizont3d/maplibre-story-scene). */
export interface SceneFrame {
  /** Draws the frame of the Video's second. */
  draw(seconds: number): unknown;
  /** How long each step stays in the frame; the map's steps play by these seconds. */
  seconds?: number[];
  resize?(): unknown;
  destroy?(): void;
}

export interface MapSceneOptions {
  lang?: Lang;
  /** The padding to fit a step's `x-fit` box with: "read" (beside the page) or "video" (inside the frame). */
  pad(mode: 'read' | 'video', step: Step): Padding;
  /** A control added at the bottom right, `true` for MapLibre's compass when the page has the `maplibregl` global,
   *  `false` for none. */
  north?: boolean | IControl;
  /** Makes the Video's frame over the map. `story` is the Video's story (`videoStory`), `format` the story's "x-clip".format while a
   *  recorder captures (the html class `is-story-capture`), else null: the frame takes the shape nearest to the map's. */
  frame?: ((map: MLMap, story: Story, o: { lang: Lang; format: string | null }) => Promise<SceneFrame> | SceneFrame) | null;
}

/** One step of the open Video, as a recorder reads it. */
export interface CaptureStep { step: number; seconds: number; title: string; text: string; source: string }

/** The open Video, frame by frame. */
export interface VideoCapture {
  total: number;
  steps: CaptureStep[];
  /** `written`: the seconds the story names; `frame`: the seconds played. A clip is recorded when they are the same. */
  timing: { written: number[]; frame: number[] };
  /** The shape the story names for its clip (`x-clip.format`), for the recorder's window; null when it names none. */
  format: string | null;
  /** The map and the frame at that second, paused; resolves when the map has drawn it. */
  show(seconds: number): Promise<void>;
}

export interface MapScene extends PageScene {
  story: Story;
  player: StoryPlayer;
  /** Resolves once the Video is open. */
  capture(): Promise<VideoCapture>;
}

/** The scene of `story` (parsed; its steps may carry `x-fit` boxes) on `map`. */
export function mapScene(map: MLMap, story: Story, options: MapSceneOptions): MapScene;
