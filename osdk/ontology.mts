import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3114 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMeasurementRecord = defineObject({
  apiName: "MeasurementRecord",
  displayName: "Measurement Record",
  pluralDisplayName: "Measurement Records",
  description: "A single electronics measurement captured by the test/inspection robot during field testing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    capturedAt: ts(),
    isCalibrated: bool(),
    testStationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionLedgerEntry = defineObject({
  apiName: "InspectionLedgerEntry",
  displayName: "Inspection Ledger Entry",
  pluralDisplayName: "Inspection Ledger Entrys",
  description: "An immutable audit-ledger entry recording an inspection event on an electronics system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionResult: str(),
    inspectedAt: ts(),
    defectCount: int(),
    requiresFollowUp: bool(),
    ledgerSequence: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyLog = defineObject({
  apiName: "SafetyLog",
  displayName: "Safety Log",
  pluralDisplayName: "Safety Logs",
  description: "A safety-related log entry capturing hazard observations or safety-critical events during field work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hazardType: str(),
    severityLevel: int(),
    loggedAt: ts(),
    isResolved: bool(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objElectronicsSystemRecord = defineObject({
  apiName: "ElectronicsSystemRecord",
  displayName: "Electronics System Record",
  pluralDisplayName: "Electronics System Records",
  description: "A registry entry for an electronics system under test or inspection, serving as the central asset record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    systemName: str(),
    commissionedAt: ts(),
    operationalStatus: str(),
    maintenanceIntervalDays: int(),
    isFieldDeployed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiteDocumentation = defineObject({
  apiName: "SiteDocumentation",
  displayName: "Site Documentation",
  pluralDisplayName: "Site Documentations",
  description: "Documentation artifact produced by the robot during site visits, capturing installation and configuration details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    documentedAt: ts(),
    photoCount: int(),
    isComplete: bool(),
    documentationFormat: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An immutable record of a decision made by the Electronics Engineering Governor to approve, reject, or escalate a proposed action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    decidedAt: ts(),
    governorRationale: str(),
    isSafetyCritical: bool(),
    decisionLatencyMs: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSystemMeasurementRecords = defineLink({
  apiName: "systemMeasurementRecords",
  one: {
    object: objElectronicsSystemRecord,
    metadata: {
      apiName: "measurementRecords",
      displayName: "measurementRecords",
      pluralDisplayName: "measurementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeasurementRecord,
    metadata: {
      apiName: "systemRecord",
      displayName: "systemRecord",
      pluralDisplayName: "systemRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSystemInspectionEntries = defineLink({
  apiName: "systemInspectionEntries",
  one: {
    object: objElectronicsSystemRecord,
    metadata: {
      apiName: "inspectionEntries",
      displayName: "inspectionEntries",
      pluralDisplayName: "inspectionEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionLedgerEntry,
    metadata: {
      apiName: "systemRecord",
      displayName: "systemRecord",
      pluralDisplayName: "systemRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteSafetyLogs = defineLink({
  apiName: "siteSafetyLogs",
  one: {
    object: objSiteDocumentation,
    metadata: {
      apiName: "safetyLogs",
      displayName: "safetyLogs",
      pluralDisplayName: "safetyLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyLog,
    metadata: {
      apiName: "siteDocumentation",
      displayName: "siteDocumentation",
      pluralDisplayName: "siteDocumentation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionsForInspections = defineLink({
  apiName: "governorDecisionsForInspections",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedInspectionEntries",
      displayName: "governedInspectionEntries",
      pluralDisplayName: "governedInspectionEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionLedgerEntry,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteDocumentationRecords = defineLink({
  apiName: "siteDocumentationRecords",
  one: {
    object: objElectronicsSystemRecord,
    metadata: {
      apiName: "siteDocumentations",
      displayName: "siteDocumentations",
      pluralDisplayName: "siteDocumentations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteDocumentation,
    metadata: {
      apiName: "systemRecord",
      displayName: "systemRecord",
      pluralDisplayName: "systemRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRecordElectronicsMeasurement = defineCreateObjectAction({
  objectType: objMeasurementRecord,
  apiName: "record-electronics-measurement",
  displayName: "Record Electronics Measurement",
  description: "Creates a new measurement record from robot-captured electronics test data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    capturedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogInspectionResult = defineCreateObjectAction({
  objectType: objInspectionLedgerEntry,
  apiName: "log-inspection-result",
  displayName: "Log Inspection Result",
  description: "Appends a new entry to the inspection audit ledger with pass/fail determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionResult: reqStr(),
    inspectedAt: reqTs(),
    defectCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateSafetyHazard = defineCreateObjectAction({
  objectType: objSafetyLog,
  apiName: "escalate-safety-hazard",
  displayName: "Escalate Safety Hazard",
  description: "Flags a safety-critical hazard for immediate governor review and escalation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hazardType: reqStr(),
    severityLevel: reqInt(),
    loggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterElectronicsSystem = defineCreateObjectAction({
  objectType: objElectronicsSystemRecord,
  apiName: "register-electronics-system",
  displayName: "Register Electronics System",
  description: "Registers a new electronics system into the central asset registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    systemName: reqStr(),
    commissionedAt: reqTs(),
    operationalStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "render-governor-decision",
  displayName: "Render Governor Decision",
  description: "Records the Electronics Engineering Governor's approval, rejection, or escalation of a proposed action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    decidedAt: reqTs(),
    governorRationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteSiteDocumentation = defineCreateObjectAction({
  objectType: objSiteDocumentation,
  apiName: "complete-site-documentation",
  displayName: "Complete Site Documentation",
  description: "Marks site documentation as complete after all required fields and photos are captured.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteName: reqStr(),
    documentedAt: reqTs(),
    photoCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
