export const REPO_FULL_NAME = "cloud-itonami/app-itonami-jp-ashiba" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-jp-ashiba-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ashibascaffoldingmatching" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiJpAshiba" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ashiba Scaffolding Supply-Demand Matching" as const;
export const ONTOLOGY_SUMMARY = "Ontology for construction-site scaffolding supply-demand matching decision logic, actor task orchestration, and Lean BMC version governance." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "ashibaScaffoldingMatchingToRepositoryAnchor",
    "fromObject": "ScaffoldingSite",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "ashibaScaffoldingMatchingToCanonicalParent",
    "fromObject": "ScaffoldingSite",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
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
  "ActorTask": "entityId",
  "BmcVersion": "entityId",
  "SafetyPrediction": "entityId",
  "OutreachMessage": "entityId"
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
    "objectType": "SafetyPrediction",
    "primaryKey": "entityId"
  },
  "promote-bmc-version": {
    "objectType": "BmcVersion",
    "primaryKey": "entityId"
  },
  "register-actor-task": {
    "objectType": "ActorTask",
    "primaryKey": "entityId"
  },
  "dispatch-outreach-message": {
    "objectType": "OutreachMessage",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
