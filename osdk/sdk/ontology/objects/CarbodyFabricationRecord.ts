import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TrainsetManufactureRecord } from './TrainsetManufactureRecord.js';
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

export namespace CarbodyFabricationRecord {
  export type PropertyKeys =
    | 'carbodyWeightKg'
    | 'carNumber'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'extrusionBatchId'
    | 'fabricationComplete'
    | 'fabricationStartDate'
    | 'governanceStatus'
    | 'updatedAt'
    | 'validationDigest'
    | 'weldSeamCount';

  export interface Links {
    readonly parentTrainset: $SingleLinkAccessor<TrainsetManufactureRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CarbodyWeightKg'
     */
    readonly carbodyWeightKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CarNumber'
     */
    readonly carNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'ExtrusionBatchId'
     */
    readonly extrusionBatchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FabricationComplete'
     */
    readonly fabricationComplete: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FabricationStartDate'
     */
    readonly fabricationStartDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WeldSeamCount'
     */
    readonly weldSeamCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CarbodyFabricationRecord, CarbodyFabricationRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CarbodyFabricationRecord.Props = keyof CarbodyFabricationRecord.Props,
  > = $Osdk.Instance<CarbodyFabricationRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CarbodyFabricationRecord.Props = keyof CarbodyFabricationRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CarbodyFabricationRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CarbodyFabricationRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CarbodyFabricationRecord.ObjectSet;
    props: CarbodyFabricationRecord.Props;
    linksType: CarbodyFabricationRecord.Links;
    strictProps: CarbodyFabricationRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CarbodyFabricationRecord';
    description: 'Record tracking the fabrication of a friction-stir-welded extruded-aluminum carbody section for a trainset.';
    displayName: 'Carbody Fabrication Record';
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
      parentTrainset: $ObjectMetadata.Link<TrainsetManufactureRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CarbodyWeightKg'
       */
      carbodyWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CarNumber'
       */
      carNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'ExtrusionBatchId'
       */
      extrusionBatchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FabricationComplete'
       */
      fabricationComplete: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FabricationStartDate'
       */
      fabricationStartDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WeldSeamCount'
       */
      weldSeamCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.CarbodyFabricationRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CarbodyFabricationRecord = {
  type: 'object',
  apiName: 'CarbodyFabricationRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CarbodyFabricationRecord',
  },
} satisfies CarbodyFabricationRecord & { internalDoNotUseMetadata: { rid: string } } as CarbodyFabricationRecord;
