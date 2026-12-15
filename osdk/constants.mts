export const REPO_FULL_NAME = "cloud-itonami/app-itonami-jp-ashiba" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-jp-ashiba-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ashibascaffoldingmatching" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiJpAshiba" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ashiba Scaffolding Supply-Demand Matching" as const;
export const ONTOLOGY_SUMMARY = "Ontology for construction-site scaffolding supply-demand matching, covering satellite detection, owner resolution, safety prediction, and Lean BMC version governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ashiba-scaffolding-matching-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ScaffoldingSite": "entityId",
  "SiteOwner": "entityId",
  "SafetyAssessment": "entityId",
  "OutreachMessage": "entityId",
  "BmcVersion": "entityId",
  "ActorTaskRegistration": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-satellite-detection": {
    "objectType": "ScaffoldingSite",
    "primaryKey": "entityId"
  },
  "resolve-site-owner": {
    "objectType": "SiteOwner",
    "primaryKey": "entityId"
  },
  "generate-safety-prediction": {
    "objectType": "SafetyAssessment",
    "primaryKey": "entityId"
  },
  "dispatch-outreach-message": {
    "objectType": "OutreachMessage",
    "primaryKey": "entityId"
  },
  "promote-bmc-version": {
    "objectType": "BmcVersion",
    "primaryKey": "entityId"
  },
  "register-actor-task": {
    "objectType": "ActorTaskRegistration",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
