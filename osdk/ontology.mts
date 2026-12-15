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
  description: "Common governed interface for cloud-itonami/app-itonami-jp-ashiba under ADR-2608130100 and ADR-0093.",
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

export const objScaffoldingSite = defineObject({
  apiName: "ScaffoldingSite",
  displayName: "Scaffolding Site",
  pluralDisplayName: "Scaffolding Sites",
  description: "A construction site requiring temporary scaffolding, detected via satellite imagery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    prefectureCode: str(),
    detectedBySatellite: bool(),
    detectionTimestamp: ts(),
    estimatedAreaSquareMeters: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiteOwner = defineObject({
  apiName: "SiteOwner",
  displayName: "Site Owner",
  pluralDisplayName: "Site Owners",
  description: "The legal entity or individual responsible for the construction project at a site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ownerName: str(),
    corporateNumber: str(),
    resolvedByRegistry: bool(),
    contactEmail: str(),
    lastResolvedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyAssessment = defineObject({
  apiName: "SafetyAssessment",
  displayName: "Safety Assessment",
  pluralDisplayName: "Safety Assessments",
  description: "Predicted safety risk score and classification for a scaffolding installation plan.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    riskScore: dbl(),
    riskLevel: str(),
    predictedByModel: bool(),
    assessmentTimestamp: ts(),
    requiresHumanReview: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutreachMessage = defineObject({
  apiName: "OutreachMessage",
  displayName: "Outreach Message",
  pluralDisplayName: "Outreach Messages",
  description: "An outbound sales or notification email generated for a site owner.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subjectLine: str(),
    bodyPreview: str(),
    sentViaResend: bool(),
    generatedTimestamp: ts(),
    deliveryStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBmcVersion = defineObject({
  apiName: "BmcVersion",
  displayName: "Lean BMC Version",
  pluralDisplayName: "Lean BMC Versions",
  description: "A versioned Lean Business Model Canvas document used for scoring and governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    versionNumber: int(),
    coverageScore: dbl(),
    isCurrent: bool(),
    createdTimestamp: ts(),
    filePath: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorTaskRegistration = defineObject({
  apiName: "ActorTaskRegistration",
  displayName: "Actor Task Registration",
  pluralDisplayName: "Actor Task Registrations",
  description: "A data record describing a Zeebe worker task contract for one of the four actors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    taskType: str(),
    isRegistered: bool(),
    registrationTimestamp: ts(),
    workerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
      apiName: "siteRecords",
      displayName: "siteRecords",
      pluralDisplayName: "siteRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteHasSafetyAssessment = defineLink({
  apiName: "siteHasSafetyAssessment",
  one: {
    object: objScaffoldingSite,
    metadata: {
      apiName: "safetyAssessments",
      displayName: "safetyAssessments",
      pluralDisplayName: "safetyAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyAssessment,
    metadata: {
      apiName: "siteRecord",
      displayName: "siteRecord",
      pluralDisplayName: "siteRecord",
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
      apiName: "outreachMessages",
      displayName: "outreachMessages",
      pluralDisplayName: "outreachMessages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutreachMessage,
    metadata: {
      apiName: "ownerRecord",
      displayName: "ownerRecord",
      pluralDisplayName: "ownerRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBmcVersionCoversActor = defineLink({
  apiName: "bmcVersionCoversActor",
  one: {
    object: objBmcVersion,
    metadata: {
      apiName: "actorRegistrations",
      displayName: "actorRegistrations",
      pluralDisplayName: "actorRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorTaskRegistration,
    metadata: {
      apiName: "bmcVersion",
      displayName: "bmcVersion",
      pluralDisplayName: "bmcVersion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyAssessmentInformsOutreach = defineLink({
  apiName: "safetyAssessmentInformsOutreach",
  one: {
    object: objSafetyAssessment,
    metadata: {
      apiName: "informedOutreachMessages",
      displayName: "informedOutreachMessages",
      pluralDisplayName: "informedOutreachMessages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutreachMessage,
    metadata: {
      apiName: "safetyAssessment",
      displayName: "safetyAssessment",
      pluralDisplayName: "safetyAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSatelliteDetection = defineCreateObjectAction({
  objectType: objScaffoldingSite,
  apiName: "register-satellite-detection",
  displayName: "Register Satellite Detection",
  description: "Record a new satellite-detected scaffolding need as a site entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteName: reqStr(),
    prefectureCode: reqStr(),
    detectedBySatellite: reqBool(),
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
  description: "Trigger owner resolution via legal registry lookup for a given site.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ownerName: reqStr(),
    corporateNumber: reqStr(),
    resolvedByRegistry: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateSafetyPrediction = defineCreateObjectAction({
  objectType: objSafetyAssessment,
  apiName: "generate-safety-prediction",
  displayName: "Generate Safety Prediction",
  description: "Run the safety predictor model to produce a risk assessment for a site.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    riskScore: reqDbl(),
    riskLevel: reqStr(),
    predictedByModel: reqBool(),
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
  description: "Generate and queue an outbound email to a site owner based on detection and safety data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subjectLine: reqStr(),
    bodyPreview: reqStr(),
    sentViaResend: reqBool(),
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
  description: "Mark a new Lean BMC version as current and deprecate the previous one.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    versionNumber: reqInt(),
    coverageScore: reqDbl(),
    isCurrent: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterActorTask = defineCreateObjectAction({
  objectType: objActorTaskRegistration,
  apiName: "register-actor-task",
  displayName: "Register Actor Task",
  description: "Record a Zeebe worker task contract for one of the four decision actors.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    taskType: reqStr(),
    isRegistered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
