export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yamabiko" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yamabiko-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yamabikohighspeedrailmanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYamabiko" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yamabiko High-Speed Rail Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the end-to-end manufacturing pipeline of a Shinkansen-class high-speed rail trainset, covering carbody fabrication, bogie assembly, interior fitting, traction integration, final assembly," as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/yamabiko-high-speed-rail-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TrainsetManufactureRecord": "entityId",
  "CarbodyFabricationRecord": "entityId",
  "BogieAssemblyRecord": "entityId",
  "TractionElectricalRecord": "entityId",
  "DynamicTestRecord": "entityId",
  "HomologationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-carbody-fabrication": {
    "objectType": "CarbodyFabricationRecord",
    "primaryKey": "entityId"
  },
  "complete-bogie-assembly": {
    "objectType": "BogieAssemblyRecord",
    "primaryKey": "entityId"
  },
  "pass-dynamic-test": {
    "objectType": "DynamicTestRecord",
    "primaryKey": "entityId"
  },
  "submit-homologation-application": {
    "objectType": "HomologationRecord",
    "primaryKey": "entityId"
  },
  "certify-trainset": {
    "objectType": "TrainsetManufactureRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
