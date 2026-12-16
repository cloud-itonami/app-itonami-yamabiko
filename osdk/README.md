<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-yamabiko — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-yamabiko-v1`
- **Display Name**: Yamabiko Trainset Manufacture Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `yamabikoTrainsetManufactureToRepositoryAnchor` -> `gov.RepositoryAnchor`, `yamabikoTrainsetManufactureToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `TrainsetManufactureRecord` (PK: `entityId`) — Top-level record tracking end-to-end manufacture of a Shinkansen-class trainset from carbody through homologation.
- `CarbodyFabricationRecord` (PK: `entityId`) — Record for friction-stir-welded extruded-aluminum carbody fabrication including weld quality and dimensional tolerances.
- `BogieAssemblyRecord` (PK: `entityId`) — Record for modular bogie assembly including axle box, primary/secondary suspension, and brake rigging integration.
- `TractionElectricalRecord` (PK: `entityId`) — Record for traction and electrical system integration including pantograph, main transformer, and inverter assembly.
- `DynamicTestRecord` (PK: `entityId`) — Record for dynamic testing including running stability, braking distance, and tunnel micro-pressure wave measurement.
- `HomologationRecord` (PK: `entityId`) — Record for regulatory homologation certification including safety audit, emissions/acoustic compliance, and type-approval issuance.
