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

export const objTrainsetManufactureRecord = defineObject({
  apiName: "TrainsetManufactureRecord",
  displayName: "Trainset Manufacture Record",
  pluralDisplayName: "Trainset Manufacture Records",
  description: "Top-level record tracking end-to-end manufacture of a Shinkansen-class trainset from carbody through homologation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trainsetDesignation: str(),
    carCount: int(),
    designSpeedKmh: dbl(),
    manufactureStartDate: ts(),
    manufactureComplete: bool(),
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

export const objCarbodyFabricationRecord = defineObject({
  apiName: "CarbodyFabricationRecord",
  displayName: "Carbody Fabrication Record",
  pluralDisplayName: "Carbody Fabrication Records",
  description: "Record for friction-stir-welded extruded-aluminum carbody fabrication including weld quality and dimensional tolerances.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    carNumber: int(),
    extrusionBatchId: str(),
    weldQualityScore: dbl(),
    dimensionalToleranceMm: dbl(),
    fabricationComplete: bool(),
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

export const objBogieAssemblyRecord = defineObject({
  apiName: "BogieAssemblyRecord",
  displayName: "Bogie Assembly Record",
  pluralDisplayName: "Bogie Assembly Records",
  description: "Record for modular bogie assembly including axle box, primary/secondary suspension, and brake rigging integration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bogieType: str(),
    axleCount: int(),
    suspensionStiffnessNperMm: dbl(),
    brakeRiggingVerified: bool(),
    assemblyComplete: bool(),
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

export const objTractionElectricalRecord = defineObject({
  apiName: "TractionElectricalRecord",
  displayName: "Traction Electrical Record",
  pluralDisplayName: "Traction Electrical Records",
  description: "Record for traction and electrical system integration including pantograph, main transformer, and inverter assembly.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inverterModuleCount: int(),
    pantographType: str(),
    mainTransformerKva: dbl(),
    electricalTestPassed: bool(),
    integrationComplete: bool(),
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

export const objDynamicTestRecord = defineObject({
  apiName: "DynamicTestRecord",
  displayName: "Dynamic Test Record",
  pluralDisplayName: "Dynamic Test Records",
  description: "Record for dynamic testing including running stability, braking distance, and tunnel micro-pressure wave measurement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testTrackSection: str(),
    maxSpeedAchievedKmh: dbl(),
    brakingDistanceM: dbl(),
    microPressureWaveKpa: dbl(),
    testPassed: bool(),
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

export const objHomologationRecord = defineObject({
  apiName: "HomologationRecord",
  displayName: "Homologation Record",
  pluralDisplayName: "Homologation Records",
  description: "Record for regulatory homologation certification including safety audit, emissions/acoustic compliance, and type-approval issuance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regulatoryBody: str(),
    typeApprovalNumber: str(),
    acousticComplianceDb: dbl(),
    emissionsCompliant: bool(),
    certificationIssued: bool(),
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

export const linkTrainsetContainsCarbody = defineLink({
  apiName: "trainsetContainsCarbody",
  one: {
    object: objTrainsetManufactureRecord,
    metadata: {
      apiName: "carbodyRecords",
      displayName: "carbodyRecords",
      pluralDisplayName: "carbodyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarbodyFabricationRecord,
    metadata: {
      apiName: "trainsetRecord",
      displayName: "trainsetRecord",
      pluralDisplayName: "trainsetRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTrainsetContainsBogie = defineLink({
  apiName: "trainsetContainsBogie",
  one: {
    object: objTrainsetManufactureRecord,
    metadata: {
      apiName: "bogieRecords",
      displayName: "bogieRecords",
      pluralDisplayName: "bogieRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBogieAssemblyRecord,
    metadata: {
      apiName: "trainsetRecord",
      displayName: "trainsetRecord",
      pluralDisplayName: "trainsetRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCarbodyReceivesBogie = defineLink({
  apiName: "carbodyReceivesBogie",
  one: {
    object: objCarbodyFabricationRecord,
    metadata: {
      apiName: "mountedBogies",
      displayName: "mountedBogies",
      pluralDisplayName: "mountedBogies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBogieAssemblyRecord,
    metadata: {
      apiName: "carbodyRecord",
      displayName: "carbodyRecord",
      pluralDisplayName: "carbodyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTrainsetIncludesTraction = defineLink({
  apiName: "trainsetIncludesTraction",
  one: {
    object: objTrainsetManufactureRecord,
    metadata: {
      apiName: "tractionRecords",
      displayName: "tractionRecords",
      pluralDisplayName: "tractionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTractionElectricalRecord,
    metadata: {
      apiName: "trainsetRecord",
      displayName: "trainsetRecord",
      pluralDisplayName: "trainsetRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTrainsetSubjectToDynamicTest = defineLink({
  apiName: "trainsetSubjectToDynamicTest",
  one: {
    object: objTrainsetManufactureRecord,
    metadata: {
      apiName: "dynamicTestRecords",
      displayName: "dynamicTestRecords",
      pluralDisplayName: "dynamicTestRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDynamicTestRecord,
    metadata: {
      apiName: "trainsetRecord",
      displayName: "trainsetRecord",
      pluralDisplayName: "trainsetRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "yamabikoTrainsetManufactureToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "yamabikoTrainsetManufactureGovernedRecords",
      displayName: "yamabikoTrainsetManufactureGovernedRecords",
      pluralDisplayName: "yamabikoTrainsetManufactureGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrainsetManufactureRecord,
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
  apiName: "yamabikoTrainsetManufactureToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "yamabikoTrainsetManufactureDomainItems",
      displayName: "yamabikoTrainsetManufactureDomainItems",
      pluralDisplayName: "yamabikoTrainsetManufactureDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrainsetManufactureRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateCarbodyFabrication = defineCreateObjectAction({
  objectType: objCarbodyFabricationRecord,
  apiName: "initiate-carbody-fabrication",
  displayName: "Initiate Carbody Fabrication",
  description: "Creates a new carbody fabrication record and transitions the cell state machine to FABRICATING.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    carNumber: reqInt(),
    extrusionBatchId: reqStr(),
    weldQualityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteBogieAssembly = defineCreateObjectAction({
  objectType: objBogieAssemblyRecord,
  apiName: "complete-bogie-assembly",
  displayName: "Complete Bogie Assembly",
  description: "Marks bogie assembly as complete after brake rigging verification and suspension tuning.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bogieType: reqStr(),
    axleCount: reqInt(),
    suspensionStiffnessNperMm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPassDynamicTest = defineCreateObjectAction({
  objectType: objDynamicTestRecord,
  apiName: "pass-dynamic-test",
  displayName: "Pass Dynamic Test",
  description: "Records successful completion of dynamic testing including speed, braking, and micro-pressure wave thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testTrackSection: reqStr(),
    maxSpeedAchievedKmh: reqDbl(),
    brakingDistanceM: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitHomologationApplication = defineCreateObjectAction({
  objectType: objHomologationRecord,
  apiName: "submit-homologation-application",
  displayName: "Submit Homologation Application",
  description: "Submits the complete trainset package for regulatory type-approval review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regulatoryBody: reqStr(),
    typeApprovalNumber: reqStr(),
    acousticComplianceDb: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyTrainset = defineCreateObjectAction({
  objectType: objTrainsetManufactureRecord,
  apiName: "certify-trainset",
  displayName: "Certify Trainset",
  description: "Issues final certification marking the trainset as homologated and ready for revenue service.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trainsetDesignation: reqStr(),
    carCount: reqInt(),
    designSpeedKmh: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
