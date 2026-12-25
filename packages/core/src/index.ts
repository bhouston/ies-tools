export * from './profile.js';
export * from './ies.js';
export { validateIES, diagnoseIES } from './diagnostics.js';
export type { IESDiagnostic, IESDiagnosticCode, IESValidationOptions, IESValidationResult } from './diagnostics.js';
export { calculateFluxBreakdown, calculateLuminousFlux, computePhotometricMetrics, getBeamAngles } from './metrics.js';
export type {
  PhotometricGrid,
  PhotometricMetrics,
  BeamAngles,
  BeamAngleStatus,
  FluxBreakdown,
  ZonalLumens,
} from './metrics.js';
export { LDTParseError, parseLDT, validateLDT, measuredCPlaneIndices, writeLDT } from './ldt.js';
export type { LDTProfile, LDTLampSet, LDTDimensions } from './ldt.js';
export {
  LampSetSelectionError,
  detectPhotometricFormat,
  parsePhotometry,
  toPhotometricDocument,
  toIESProfile,
  serializeIES,
  serializeLDT,
} from './photometry.js';
export type {
  PhotometricDocument,
  PhotometricLampSet,
  PhotometryOptions,
  PhotometricInput,
  ConversionResult,
  ConversionWarning,
  SerializeLDTOptions,
} from './photometry.js';

export {
  inputFormat,
  ldtDiagnostics,
  validatePhotometry,
  inspectPhotometry,
  inspectParsedPhotometry,
  describePhotometrySource,
} from './inspection.js';
export type {
  InputFormat,
  PhotometryDiagnostic,
  PhotometryInspection,
  PhotometrySourceDescription,
} from './inspection.js';
export type { SourceRange, SourceField } from './source.js';
export * from './fieldDescriptions.js';
export {
  LOG_DECADES,
  buildConeDiagram,
  buildIntensityCurves,
  buildIntensityTable,
  buildIntensityTopology,
  buildIsoluxGrid,
  buildLuminanceTable,
  extractContours,
  formatGraphValue,
  groundIlluminance,
  isoluxContourLevels,
  logRadius,
  logTicks,
  niceTicks,
  orientGraphPoint,
} from './charts.js';
export type {
  ConeDiagram,
  ConeOptions,
  ConePlane,
  ConeRow,
  Contour,
  ContourGrid,
  ContourLevelOptions,
  GraphAxis,
  IntensityCurve,
  IntensityCurveOptions,
  IntensityCurves,
  IntensityTable,
  IntensityTableOptions,
  IntensityTopology,
  IsoluxGrid,
  IsoluxOptions,
  LuminanceTable,
  LuminanceTableOptions,
  Point2,
  Point3,
  TopologyOptions,
  TopologyVertex,
  UpAxis,
} from './charts.js';
export {
  LUX_PER_FOOTCANDLE,
  METERS_PER_FOOT,
  formatIlluminance,
  formatLength,
  illuminanceInUnits,
  illuminanceLegend,
  illuminanceRampRgb,
  illuminanceUnit,
  lengthFromUnits,
  lengthInUnits,
  lengthUnit,
  peakReceiverIlluminance,
  peakReceiverLuminance,
  rulerTicks,
  saturationLuminance,
  autoExposureValue,
  AUTO_EXPOSURE_PEAK,
} from './measurement.js';
export type { IlluminanceLegend, MeasurementUnits, RulerTick } from './measurement.js';
export { luminousShape, projectedLuminousArea } from './shape.js';
export type { LuminousShape, LuminousShapeKind } from './shape.js';
