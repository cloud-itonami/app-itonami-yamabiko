import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CarbodyFabricationRecord } from './CarbodyFabricationRecord.js';
import type { BogieAssemblyRecord } from './BogieAssemblyRecord.js';
import type { TractionElectricalRecord } from './TractionElectricalRecord.js';
import type { DynamicTestRecord } from './DynamicTestRecord.js';
import type { HomologationRecord } from './HomologationRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TrainsetManufactureRecord {
  export type PropertyKeys =
    | 'carCount'
    | 'createdAt'
    | 'designSpeedKmh'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'homologationStatus'
    | 'manufactureComplete'
    | 'manufactureStartDate'
    | 'trainsetDesignation'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly bogieRecords: BogieAssemblyRecord.ObjectSet;
    readonly carbodyRecords: CarbodyFabricationRecord.ObjectSet;
    readonly dynamicTestRecords: DynamicTestRecord.ObjectSet;
    readonly homologationRecords: HomologationRecord.ObjectSet;
    readonly tractionRecords: TractionElectricalRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CarCount'
     */
    readonly carCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DesignSpeedKmh'
     */
    readonly designSpeedKmh: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HomologationStatus'
     */
    readonly homologationStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManufactureComplete'
     */
    readonly manufactureComplete: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManufactureStartDate'
     */
    readonly manufactureStartDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrainsetDesignation'
     */
    readonly trainsetDesignation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TrainsetManufactureRecord, TrainsetManufactureRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TrainsetManufactureRecord.Props = keyof TrainsetManufactureRecord.Props,
  > = $Osdk.Instance<TrainsetManufactureRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TrainsetManufactureRecord.Props = keyof TrainsetManufactureRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TrainsetManufactureRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TrainsetManufactureRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TrainsetManufactureRecord.ObjectSet;
    props: TrainsetManufactureRecord.Props;
    linksType: TrainsetManufactureRecord.Links;
    strictProps: TrainsetManufactureRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'TrainsetManufactureRecord';
    description: 'Top-level record representing a complete high-speed rail trainset being manufactured, tracking its lifecycle from carbody fabrication through homologation.';
    displayName: 'Trainset Manufacture Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      bogieRecords: $ObjectMetadata.Link<BogieAssemblyRecord, true>;
      carbodyRecords: $ObjectMetadata.Link<CarbodyFabricationRecord, true>;
      dynamicTestRecords: $ObjectMetadata.Link<DynamicTestRecord, true>;
      homologationRecords: $ObjectMetadata.Link<HomologationRecord, true>;
      tractionRecords: $ObjectMetadata.Link<TractionElectricalRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CarCount'
       */
      carCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DesignSpeedKmh'
       */
      designSpeedKmh: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HomologationStatus'
       */
      homologationStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManufactureComplete'
       */
      manufactureComplete: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManufactureStartDate'
       */
      manufactureStartDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrainsetDesignation'
       */
      trainsetDesignation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TrainsetManufactureRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const TrainsetManufactureRecord = {
  type: 'object',
  apiName: 'TrainsetManufactureRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TrainsetManufactureRecord',
  },
} satisfies TrainsetManufactureRecord & { internalDoNotUseMetadata: { rid: string } } as TrainsetManufactureRecord;
