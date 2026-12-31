export type IESDiagnosticCode =
  | 'IES_PARSE_ERROR'
  | 'IES_MISSING_TILT'
  | 'IES_UNSUPPORTED_HEADER'
  | 'IES_EXTERNAL_TILT'
  | 'IES_INVALID_NUMBER'
  | 'IES_INVALID_COUNT'
  | 'IES_TABLE_LIMIT'
  | 'IES_INVALID_RANGE'
  | 'IES_INVALID_ANGLES'
  | 'IES_INVALID_COVERAGE'
  | 'IES_NEGATIVE_CANDELA'
  | 'IES_SCALED_OVERFLOW'
  | 'IES_TRAILING_DATA'
  | 'IES_REQUIRED_METADATA'
  | 'IES_UNSUPPORTED_COORDINATES'
  | 'IES_PARTIAL_VERTICAL_COVERAGE'
  | 'IES_HORIZONTAL_SEAM_MISMATCH'
  | 'IES_RESERVED_FIELD'
  | 'IES_FILE_GENERATION_TYPE';

/** Embedded LM-63 lamp tilt correction. Angles are degrees; factors are dimensionless. */
export interface IESTilt {
  geometry: number;
  angles: number[];
  factors: number[];
}

export interface IESProfile {
  version: string;
  metadata: Record<string, string>;
  lampCount: number;
  lumensPerLamp: number;
  candelaMultiplier: number;
  photometricType: number;
  units: 'feet' | 'meters';
  dimensions: { width: number; length: number; height: number };
  ballastFactor: number;
  /** Raw second field: multiplier in 1986/1991, reserved in 1995/2002, generation code in 2019. */
  ballastLampPhotometricFactor: number;
  /** LM-63-2019 provenance code, not an intensity multiplier. Absent in earlier editions. */
  fileGenerationType?: number;
  inputWatts: number;
  verticalAngles: number[];
  horizontalAngles: number[];
  /** Horizontal-major values in candela, with candela and ballast multipliers applied. */
  candelaValues: number[][];
  tilt: IESTilt | null;
}

/**
 * @requires 0 < angles.length && angles.length <= 1000000000
 * @ensures 0 <= result[0] && result[0] < angles.length
 * @ensures 0 <= result[1] && result[1] < angles.length
 * @ensures !(angle <= angles[0]) || (result[0] === 0 && result[1] === 0)
 */
function bracket(angles: number[], angle: number): [number, number, number] {
  if (angles.length === 1 || angle <= angles[0]!) return [0, 0, 0];
  const last = angles.length - 1;
  if (angle >= angles[last]!) return [last, last, 0];
  let lo = 0;
  let hi = last;
  /**
   * @invariant Number.isInteger(lo) && Number.isInteger(hi) && 0 <= lo && lo < hi && hi <= last
   * @decreases hi - lo
   */
  while (hi - lo > 1) {
    const mid = (lo + hi) >>> 1;
    if (angles[mid]! <= angle) lo = mid;
    else hi = mid;
  }
  return [lo, hi, (angle - angles[lo]!) / (angles[hi]! - angles[lo]!)];
}

/**
 * @ensures t !== 0 || !Number.isFinite(b - a) || result === a
 * @ensures a !== b || !Number.isFinite(a) || !Number.isFinite(t) || result === a
 */
function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Sample Type C luminous intensity in candela using bilinear interpolation and LM-63 symmetries.
 * Vertical 0° points down; horizontal angles wrap around the luminaire. Missing hemispheres are dark.
 * Tilt correction is applied at the supplied luminaire tilt angle (default 0°).
 */
export function sampleIntensity(
  profile: IESProfile,
  verticalDegrees: number,
  horizontalDegrees: number,
  tiltDegrees = 0,
): number {
  if (profile.photometricType !== 1) throw new Error('Intensity sampling supports Type C photometry only (type 1)');
  if (![verticalDegrees, horizontalDegrees, tiltDegrees].every(Number.isFinite))
    throw new RangeError('Sample angles must be finite');
  const va = profile.verticalAngles;
  if (verticalDegrees < va[0]! || verticalDegrees > va.at(-1)!) return 0;
  const ha = profile.horizontalAngles;
  const span = ha.at(-1)! - ha[0]!;
  let h = (((horizontalDegrees - ha[0]!) % 360) + 360) % 360;
  let h0: number, h1: number, ht: number;
  if (ha.length === 1) [h0, h1, ht] = [0, 0, 0];
  else if (span <= 180) {
    h %= 2 * span;
    if (h > span) h = 2 * span - h;
    [h0, h1, ht] = bracket(ha, h + ha[0]!);
  } else if (h > span) {
    // Some exporters omit the duplicate 360° plane; interpolate across that seam.
    [h0, h1, ht] = [ha.length - 1, 0, (h - span) / (360 - span)];
  } else [h0, h1, ht] = bracket(ha, h + ha[0]!);
  const [v0, v1, vt] = bracket(va, verticalDegrees);
  let value = lerp(
    lerp(profile.candelaValues[h0]![v0]!, profile.candelaValues[h0]![v1]!, vt),
    lerp(profile.candelaValues[h1]![v0]!, profile.candelaValues[h1]![v1]!, vt),
    ht,
  );
  if (profile.tilt) {
    const [a, b, t] = bracket(profile.tilt.angles, Math.abs(tiltDegrees));
    value *= lerp(profile.tilt.factors[a]!, profile.tilt.factors[b]!, t);
  }
  return value;
}
