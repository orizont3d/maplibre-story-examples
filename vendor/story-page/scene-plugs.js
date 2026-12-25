// SPDX-FileCopyrightText: 2026 Alexa Cristina (MapTheClouds)
// SPDX-License-Identifier: Apache-2.0
// The scene's plugs of the story page (Apache-2.0, the drawing): what each host hands openStoryPage (MIT, the layout,
// which imports none of it), the one set both the examples' story.html and the app's story route pass.
import { cardPanels } from "./card-panels.js";
import { dayDrawings } from "./day-drawings.js";

/** `openStoryPage({ ..., ...scenePlugs })`: the video's panels with data in the cards, day 30's drawings. */
export const scenePlugs = { panels: cardPanels, drawings: dayDrawings };
