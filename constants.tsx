
import React from 'react';

export const MAX_FILE_SIZE_MB = 100;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

export const getPrompt = (mode: 'FLAT' | 'DRAMATIC', isTransparent: boolean) => {
  const bgInstruction = isTransparent 
    ? "CRITICAL: The output image MUST have a fully transparent background (alpha channel). Strictly no background elements, no white fills, no shadows."
    : "BACKGROUND: Use a solid, flat background color. This color MUST be a pastel or muted version of the dominant color found in the original photo. Do not use plain white unless it is the only dominant color. No gradients, no textures.";

  if (mode === 'FLAT') {
    return `Convert this image into a simple flat vector illustration, editorial look. 
${bgInstruction}

Parameters:
- STYLE: Simple flat vector illustration, editorial look
- OUTLINES: Thick, bold, confident hand-drawn marker contours
- COLORS: Max 4-6 solid colors, flat palette, no gradients, no textures
- SHADING: Minimalist, zero shading, zero grain
- SUBJECT RULES: Simplified to single-color pastel fills, ignore patterns. Solid black if dark hair, dominant flat color if light. Smooth curves, bold silhouettes.
- NEGATIVE PROMPT: photorealistic, realistic shading, gradients, skin texture, high detail, noise, watercolor, oil painting, pencil sketch, cross-hatching, 3D render, shadows, background scenery, complex textures, thin outlines`;
  } else {
    return `Convert this image into a dramatically lit flat vector illustration, high-impact editorial art.
${bgInstruction}

Parameters:
- STYLE: Dramatically lit flat vector illustration, high-impact editorial art
- LIGHTING: Extreme Cel-shading, sharp hard-edged shadows, high dynamic range between dark and light areas
- OUTLINES: Ultra-bold variable width strokes, black ink marker style
- COLORS: Vibrant saturated tones mixed with deep dark accents, solid fills only
- VISUAL MOOD: Sharp chiaroscuro effect using flat color blocks. Strategic heavy flat-black or deep-navy shadows.
- SUBJECT RULES: Sharp angular shapes, aggressive simplification, dramatic silhouette. Solid black with sharp flat-color highlights for sheen
- NEGATIVE PROMPT: soft lighting, blurry edges, gradients, realistic shadows, photorealism, textures, 3D depth, grainy, low contrast, messy lines`;
  }
};

export const PROMPTS = {
  FLAT: getPrompt('FLAT', false),
  DRAMATIC: getPrompt('DRAMATIC', false)
};
