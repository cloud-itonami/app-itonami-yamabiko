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
  description: "Common governed interface for cloud-itonami/app-itonami-yamabiko under ADR-2608130100 and ADR-0093.",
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

export const objTrainsetManufactureRecord = defineObject({
  apiName: "TrainsetManufactureRecord",
  displayName: "Trainset Manufacture Record",
  pluralDisplayName: "Trainset Manufacture Records",
  description: "Top-level record representing a complete high-speed rail trainset being manufactured, tracking its lifecycle from carbody fabrication through homologation.",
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
    homologationStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCarbodyFabricationRecord = defineObject({
  apiName: "CarbodyFabricationRecord",
  displayName: "Carbody Fabrication Record",
  pluralDisplayName: "Carbody Fabrication Records",
  description: "Record tracking the fabrication of a friction-stir-welded extruded-aluminum carbody section for a trainset.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    carNumber: int(),
    extrusionBatchId: str(),
    weldSeamCount: int(),
    fabricationStartDate: ts(),
    fabricationComplete: bool(),
    carbodyWeightKg: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBogieAssemblyRecord = defineObject({
  apiName: "BogieAssemblyRecord",
  displayName: "Bogie Assembly Record",
  pluralDisplayName: "Bogie Assembly Records",
  description: "Record tracking the modular bogie assembly process including frame welding, axle mounting, and suspension integration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bogieType: str(),
    axleCount: int(),
    suspensionSystem: str(),
    assemblyStartDate: ts(),
    assemblyComplete: bool(),
    staticLoadTestPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTractionElectricalRecord = defineObject({
  apiName: "TractionElectricalRecord",
  displayName: "Traction Electrical Record",
  pluralDisplayName: "Traction Electrical Records",
  description: "Record tracking the traction and electrical system integration including pantograph, main transformer, traction converters, and auxiliary equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tractionMotorCount: int(),
    pantographType: str(),
    mainTransformerKva: dbl(),
    electricalIntegrationComplete: bool(),
    hiPotTestPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDynamicTestRecord = defineObject({
  apiName: "DynamicTestRecord",
  displayName: "Dynamic Test Record",
  pluralDisplayName: "Dynamic Test Records",
  description: "Record of dynamic testing performed on a completed trainset including speed runs, braking tests, and ride-quality evaluation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testTrackSection: str(),
    maxAchievedSpeedKmh: dbl(),
    emergencyBrakeDistanceM: dbl(),
    rideQualityScore: dbl(),
    testDate: ts(),
    testPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHomologationRecord = defineObject({
  apiName: "HomologationRecord",
  displayName: "Homologation Record",
  pluralDisplayName: "Homologation Records",
  description: "Record of the homologation (type-approval) process for a completed trainset, bundling all attestation records and regulatory submissions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    homologationAuthority: str(),
    applicationDate: ts(),
    certificationDate: ts(),
    homologationNumber: str(),
    certified: bool(),
    validityPeriodYears: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
      apiName: "parentTrainset",
      displayName: "parentTrainset",
      pluralDisplayName: "parentTrainset",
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
      apiName: "parentTrainset",
      displayName: "parentTrainset",
      pluralDisplayName: "parentTrainset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTrainsetContainsTraction = defineLink({
  apiName: "trainsetContainsTraction",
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
      apiName: "parentTrainset",
      displayName: "parentTrainset",
      pluralDisplayName: "parentTrainset",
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
      apiName: "parentTrainset",
      displayName: "parentTrainset",
      pluralDisplayName: "parentTrainset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTrainsetSubmittedForHomologation = defineLink({
  apiName: "trainsetSubmittedForHomologation",
  one: {
    object: objTrainsetManufactureRecord,
    metadata: {
      apiName: "homologationRecords",
      displayName: "homologationRecords",
      pluralDisplayName: "homologationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHomologationRecord,
    metadata: {
      apiName: "parentTrainset",
      displayName: "parentTrainset",
      pluralDisplayName: "parentTrainset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateCarbodyFabrication = defineCreateObjectAction({
  objectType: objCarbodyFabricationRecord,
  apiName: "initiate-carbody-fabrication",
  displayName: "Initiate Carbody Fabrication",
  description: "Creates a new carbody fabrication record and sets fabricationStartDate, linking it to the parent trainset.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    carNumber: reqInt(),
    extrusionBatchId: reqStr(),
    weldSeamCount: reqInt(),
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
  description: "Marks a bogie assembly record as complete after all sub-assemblies and static load testing have been verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bogieType: reqStr(),
    axleCount: reqInt(),
    suspensionSystem: reqStr(),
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
  description: "Records the results of a dynamic test run and marks the test as passed when all speed, braking, and ride-quality thresholds are met.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testTrackSection: reqStr(),
    maxAchievedSpeedKmh: reqDbl(),
    emergencyBrakeDistanceM: reqDbl(),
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
  description: "Creates a homologation record and sets the applicationDate, bundling all required attestation records for regulatory submission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    homologationAuthority: reqStr(),
    applicationDate: reqTs(),
    certificationDate: reqTs(),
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
  description: "Marks the trainset manufacture record as complete and updates homologationStatus to certified once all stages and tests are verified.",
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
