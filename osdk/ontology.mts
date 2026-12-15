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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8412 under ADR-2608130100 and ADR-0093.",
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

export const objProviderRegistration = defineObject({
  apiName: "ProviderRegistration",
  displayName: "Provider Registration Record",
  pluralDisplayName: "Provider Registration Records",
  description: "A registration record for a health care, education, cultural, or social service provider submitted to the regulatory agency for verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerName: str(),
    providerType: str(),
    registrationDate: ts(),
    verificationStatus: str(),
    jurisdictionCode: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionSchedule = defineObject({
  apiName: "InspectionSchedule",
  displayName: "Inspection Schedule Entry",
  pluralDisplayName: "Inspection Schedule Entrys",
  description: "A scheduled regulatory inspection for a provider facility, including scope, inspector assignment, and outcome tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduledDate: ts(),
    inspectionScope: str(),
    inspectorId: str(),
    completionStatus: str(),
    findingsCount: int(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceReport = defineObject({
  apiName: "ComplianceReport",
  displayName: "Compliance Report",
  pluralDisplayName: "Compliance Reports",
  description: "A compliance report submitted by a provider to the regulatory agency documenting adherence to applicable standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportingPeriod: str(),
    submissionDate: ts(),
    complianceScore: dbl(),
    documentCount: int(),
    reviewStatus: str(),
    isSelfReported: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objViolationLog = defineObject({
  apiName: "ViolationLog",
  displayName: "Violation Log Entry",
  pluralDisplayName: "Violation Log Entrys",
  description: "A logged regulatory violation associated with a provider, including severity, escalation path, and resolution tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    violationCode: str(),
    severityLevel: str(),
    loggedDate: ts(),
    escalationLevel: int(),
    resolutionStatus: str(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditTrailEntry = defineObject({
  apiName: "AuditTrailEntry",
  displayName: "Audit Trail Entry",
  pluralDisplayName: "Audit Trail Entrys",
  description: "An immutable audit record capturing a regulatory administrative action, ensuring traceability and accountability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    timestamp: ts(),
    governorApprovalId: str(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLicensingApplicationDraft = defineObject({
  apiName: "LicensingApplicationDraft",
  displayName: "Licensing Application Draft",
  pluralDisplayName: "Licensing Application Drafts",
  description: "A draft licensing application prepared on behalf of agency staff for a provider, explicitly not an issued license.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    draftVersion: int(),
    applicationType: str(),
    createdDate: ts(),
    status: str(),
    requiredDocuments: int(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProviderRegistrationHasInspections = defineLink({
  apiName: "providerRegistrationHasInspections",
  one: {
    object: objProviderRegistration,
    metadata: {
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionSchedule,
    metadata: {
      apiName: "providerRegistration",
      displayName: "providerRegistration",
      pluralDisplayName: "providerRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProviderRegistrationHasComplianceReports = defineLink({
  apiName: "providerRegistrationHasComplianceReports",
  one: {
    object: objProviderRegistration,
    metadata: {
      apiName: "complianceReports",
      displayName: "complianceReports",
      pluralDisplayName: "complianceReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceReport,
    metadata: {
      apiName: "providerRegistration",
      displayName: "providerRegistration",
      pluralDisplayName: "providerRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProviderRegistrationHasViolations = defineLink({
  apiName: "providerRegistrationHasViolations",
  one: {
    object: objProviderRegistration,
    metadata: {
      apiName: "violations",
      displayName: "violations",
      pluralDisplayName: "violations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objViolationLog,
    metadata: {
      apiName: "providerRegistration",
      displayName: "providerRegistration",
      pluralDisplayName: "providerRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInspectionScheduleGeneratedViolation = defineLink({
  apiName: "inspectionScheduleGeneratedViolation",
  one: {
    object: objInspectionSchedule,
    metadata: {
      apiName: "generatedViolations",
      displayName: "generatedViolations",
      pluralDisplayName: "generatedViolations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objViolationLog,
    metadata: {
      apiName: "inspectionSchedule",
      displayName: "inspectionSchedule",
      pluralDisplayName: "inspectionSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditTrailEntryReferencesProvider = defineLink({
  apiName: "auditTrailEntryReferencesProvider",
  one: {
    object: objAuditTrailEntry,
    metadata: {
      apiName: "referencedProviders",
      displayName: "referencedProviders",
      pluralDisplayName: "referencedProviders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderRegistration,
    metadata: {
      apiName: "auditTrailEntry",
      displayName: "auditTrailEntry",
      pluralDisplayName: "auditTrailEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterProviderVerification = defineCreateObjectAction({
  objectType: objProviderRegistration,
  apiName: "register-provider-verification",
  displayName: "Register Provider Verification",
  description: "Initiates the verification workflow for a newly submitted provider registration, routing through the governor-gated actor for approval before status update.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerName: reqStr(),
    providerType: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleRegulatoryInspection = defineCreateObjectAction({
  objectType: objInspectionSchedule,
  apiName: "schedule-regulatory-inspection",
  displayName: "Schedule Regulatory Inspection",
  description: "Creates a new inspection schedule entry for a provider, assigning an inspector and setting the scheduled date within governor-approved parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduledDate: reqTs(),
    inspectionScope: reqStr(),
    inspectorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogComplianceViolation = defineCreateObjectAction({
  objectType: objViolationLog,
  apiName: "log-compliance-violation",
  displayName: "Log Compliance Violation",
  description: "Records a new violation against a provider with severity classification and initiates the escalation workflow if severity exceeds threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    violationCode: reqStr(),
    severityLevel: reqStr(),
    loggedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditTrailEntry = defineCreateObjectAction({
  objectType: objAuditTrailEntry,
  apiName: "seal-audit-trail-entry",
  displayName: "Seal Audit Trail Entry",
  description: "Applies an immutable seal to an audit trail entry, computing the payload hash and locking the record against further modification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    timestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeLicensingDraft = defineCreateObjectAction({
  objectType: objLicensingApplicationDraft,
  apiName: "finalize-licensing-draft",
  displayName: "Finalize Licensing Application Draft",
  description: "Marks a licensing application draft as finalized for submission, validating all required documents and triggering governor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftVersion: reqInt(),
    applicationType: reqStr(),
    createdDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
