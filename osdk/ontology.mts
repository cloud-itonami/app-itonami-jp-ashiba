import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objScaffoldingSite = defineObject({
  apiName: "ScaffoldingSite",
  displayName: "Scaffolding Site",
  pluralDisplayName: "Scaffolding Sites",
  description: "A construction site requiring temporary scaffolding, tracked via satellite detection and owner resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    prefectureCode: str(),
    satelliteDetected: bool(),
    detectionConfidence: dbl(),
    lastDetectionTimestamp: ts(),
    buildingPermitStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiteOwner = defineObject({
  apiName: "SiteOwner",
  displayName: "Site Owner",
  pluralDisplayName: "Site Owners",
  description: "The legal owner or general contractor of a construction site, resolved via owner_resolver actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ownerName: str(),
    corporateNumber: str(),
    contactEmail: str(),
    resolutionSource: str(),
    resolvedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorTask = defineObject({
  apiName: "ActorTask",
  displayName: "Actor Task",
  pluralDisplayName: "Actor Tasks",
  description: "A registered Zeebe worker task definition for one of the four decision actors (satellite detector, owner resolver, outbound emailer, safety predictor).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskType: str(),
    taskDefinitionId: str(),
    workerRegistered: bool(),
    registrationTimestamp: ts(),
    runtimeWired: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBmcVersion = defineObject({
  apiName: "BmcVersion",
  displayName: "BMC Version",
  pluralDisplayName: "BMC Versions",
  description: "A versioned Lean Business Model Canvas document used for scoring and promotion decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    versionNumber: int(),
    promotedTimestamp: ts(),
    coverageScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyPrediction = defineObject({
  apiName: "SafetyPrediction",
  displayName: "Safety Prediction",
  pluralDisplayName: "Safety Predictions",
  description: "A safety risk prediction generated by the safety_predictor actor for a specific site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    riskLevel: str(),
    riskScore: dbl(),
    predictionTimestamp: ts(),
    modelVersion: str(),
    requiresImmediateAction: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutreachMessage = defineObject({
  apiName: "OutreachMessage",
  displayName: "Outreach Message",
  pluralDisplayName: "Outreach Messages",
  description: "An outbound sales or notification message dispatched to a site owner via the outbound_emailer actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    messageSubject: str(),
    messageBody: str(),
    dispatched: bool(),
    dispatchTimestamp: ts(),
    llmGenerated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteHasOwner = defineLink({
  apiName: "siteHasOwner",
  one: {
    object: objScaffoldingSite,
    metadata: {
      apiName: "ownerRecords",
      displayName: "ownerRecords",
      pluralDisplayName: "ownerRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteOwner,
    metadata: {
      apiName: "ownedSites",
      displayName: "ownedSites",
      pluralDisplayName: "ownedSites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteHasSafetyPrediction = defineLink({
  apiName: "siteHasSafetyPrediction",
  one: {
    object: objScaffoldingSite,
    metadata: {
      apiName: "predictionRecords",
      displayName: "predictionRecords",
      pluralDisplayName: "predictionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyPrediction,
    metadata: {
      apiName: "predictedSite",
      displayName: "predictedSite",
      pluralDisplayName: "predictedSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOwnerReceivesOutreach = defineLink({
  apiName: "ownerReceivesOutreach",
  one: {
    object: objSiteOwner,
    metadata: {
      apiName: "outreachRecords",
      displayName: "outreachRecords",
      pluralDisplayName: "outreachRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutreachMessage,
    metadata: {
      apiName: "recipientOwner",
      displayName: "recipientOwner",
      pluralDisplayName: "recipientOwner",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBmcVersionHasActorTask = defineLink({
  apiName: "bmcVersionHasActorTask",
  one: {
    object: objBmcVersion,
    metadata: {
      apiName: "actorTaskRecords",
      displayName: "actorTaskRecords",
      pluralDisplayName: "actorTaskRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorTask,
    metadata: {
      apiName: "governingBmcVersion",
      displayName: "governingBmcVersion",
      pluralDisplayName: "governingBmcVersion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorTaskMonitorsSite = defineLink({
  apiName: "actorTaskMonitorsSite",
  one: {
    object: objActorTask,
    metadata: {
      apiName: "monitoredSites",
      displayName: "monitoredSites",
      pluralDisplayName: "monitoredSites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScaffoldingSite,
    metadata: {
      apiName: "monitoringTask",
      displayName: "monitoringTask",
      pluralDisplayName: "monitoringTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "ashibaScaffoldingMatchingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "ashibaScaffoldingMatchingGovernedRecords",
      displayName: "ashibaScaffoldingMatchingGovernedRecords",
      pluralDisplayName: "ashibaScaffoldingMatchingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScaffoldingSite,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "ashibaScaffoldingMatchingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "ashibaScaffoldingMatchingDomainItems",
      displayName: "ashibaScaffoldingMatchingDomainItems",
      pluralDisplayName: "ashibaScaffoldingMatchingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScaffoldingSite,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterSatelliteDetection = defineCreateObjectAction({
  objectType: objScaffoldingSite,
  apiName: "register-satellite-detection",
  displayName: "Register Satellite Detection",
  description: "Records a satellite detection result for a construction site, updating detection confidence and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteName: reqStr(),
    prefectureCode: reqStr(),
    satelliteDetected: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSiteOwner = defineCreateObjectAction({
  objectType: objSiteOwner,
  apiName: "resolve-site-owner",
  displayName: "Resolve Site Owner",
  description: "Triggers the owner_resolver actor logic to identify and link the legal owner of a construction site.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ownerName: reqStr(),
    corporateNumber: reqStr(),
    contactEmail: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateSafetyPrediction = defineCreateObjectAction({
  objectType: objSafetyPrediction,
  apiName: "generate-safety-prediction",
  displayName: "Generate Safety Prediction",
  description: "Invokes the safety_predictor actor to produce a risk assessment for a given site.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    riskLevel: reqStr(),
    riskScore: reqDbl(),
    predictionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteBmcVersion = defineCreateObjectAction({
  objectType: objBmcVersion,
  apiName: "promote-bmc-version",
  displayName: "Promote BMC Version",
  description: "Promotes a Lean BMC version to active status after validation digest check passes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    versionNumber: reqInt(),
    promotedTimestamp: reqTs(),
    coverageScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterActorTask = defineCreateObjectAction({
  objectType: objActorTask,
  apiName: "register-actor-task",
  displayName: "Register Actor Task",
  description: "Registers a new actor task definition in the Zeebe task registry for worker assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskType: reqStr(),
    taskDefinitionId: reqStr(),
    workerRegistered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchOutreachMessage = defineCreateObjectAction({
  objectType: objOutreachMessage,
  apiName: "dispatch-outreach-message",
  displayName: "Dispatch Outreach Message",
  description: "Creates and dispatches an outreach email to a site owner via the outbound_emailer actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    messageSubject: reqStr(),
    messageBody: reqStr(),
    dispatched: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
