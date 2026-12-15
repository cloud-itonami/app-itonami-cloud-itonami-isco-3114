export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3114" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-311-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.elexisco3114" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3114" as const;
export const ONTOLOGY_DISPLAY_NAME = "Electronics Engineering Technician Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for electronics field testing and inspection management under ISCO-08 3114, where a robotics actor proposes actions and an independent Electronics Engineering Governor gates them." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/elex-isco-3114-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MeasurementRecord": "entityId",
  "InspectionLedgerEntry": "entityId",
  "SafetyLog": "entityId",
  "ElectronicsSystemRecord": "entityId",
  "SiteDocumentation": "entityId",
  "GovernorDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-electronics-measurement": {
    "objectType": "MeasurementRecord",
    "primaryKey": "entityId"
  },
  "log-inspection-result": {
    "objectType": "InspectionLedgerEntry",
    "primaryKey": "entityId"
  },
  "escalate-safety-hazard": {
    "objectType": "SafetyLog",
    "primaryKey": "entityId"
  },
  "register-electronics-system": {
    "objectType": "ElectronicsSystemRecord",
    "primaryKey": "entityId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "complete-site-documentation": {
    "objectType": "SiteDocumentation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
