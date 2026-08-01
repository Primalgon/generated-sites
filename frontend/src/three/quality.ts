/**
 * Quality tiering stub for a non-3D build.
 *
 * This site uses video instead of WebGL. The module is preserved for pipeline
 * compatibility but always returns 'off'.
 */

export type Tier = 'off' | 'low' | 'medium' | 'high';

export interface QualityProfile {
  tier: Tier;
  maxDpr: number;
  antialias: boolean;
  shadows: boolean;
  envResolution: 64 | 128 | 256;
  frameloop: 'always' | 'demand' | 'never';
  reason: string;
}

const OFF: QualityProfile = {
  tier: 'off', maxDpr: 1, antialias: false, shadows: false,
  envResolution: 64, frameloop: 'never', reason: 'video-only-build',
};

export function detectQuality(): QualityProfile {
  return OFF;
}

export function forceQuality(_tier: Tier): QualityProfile {
  return OFF;
}
