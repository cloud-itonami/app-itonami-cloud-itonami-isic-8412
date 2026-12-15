export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8412" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-841-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isic8412regulatoryadmin" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8412" as const;
export const ONTOLOGY_DISPLAY_NAME = "Health Care & Social Services Regulatory Administration" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a regulatory agency's administrative support operations covering provider registration, inspection scheduling, compliance reporting, violation logging, and audit trail management for ISIC" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isic-8412-regulatory-admin-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProviderRegistration": "entityId",
  "InspectionSchedule": "entityId",
  "ComplianceReport": "entityId",
  "ViolationLog": "entityId",
  "AuditTrailEntry": "entityId",
  "LicensingApplicationDraft": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-provider-verification": {
    "objectType": "ProviderRegistration",
    "primaryKey": "entityId"
  },
  "schedule-regulatory-inspection": {
    "objectType": "InspectionSchedule",
    "primaryKey": "entityId"
  },
  "log-compliance-violation": {
    "objectType": "ViolationLog",
    "primaryKey": "entityId"
  },
  "seal-audit-trail-entry": {
    "objectType": "AuditTrailEntry",
    "primaryKey": "entityId"
  },
  "finalize-licensing-draft": {
    "objectType": "LicensingApplicationDraft",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
