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

export namespace DynamicTestRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'emergencyBrakeDistanceM'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'maxAchievedSpeedKmh'
    | 'rideQualityScore'
    | 'testDate'
    | 'testPassed'
    | 'testTrackSection'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentTrainset: $SingleLinkAccessor<TrainsetManufactureRecord>;
  }

  export interface Props {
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
     *   display name: 'EmergencyBrakeDistanceM'
     */
    readonly emergencyBrakeDistanceM: $PropType['double'] | undefined;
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
     *   display name: 'MaxAchievedSpeedKmh'
     */
    readonly maxAchievedSpeedKmh: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RideQualityScore'
     */
    readonly rideQualityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestDate'
     */
    readonly testDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestPassed'
     */
    readonly testPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestTrackSection'
     */
    readonly testTrackSection: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DynamicTestRecord, DynamicTestRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DynamicTestRecord.Props = keyof DynamicTestRecord.Props,
  > = $Osdk.Instance<DynamicTestRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DynamicTestRecord.Props = keyof DynamicTestRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DynamicTestRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DynamicTestRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DynamicTestRecord.ObjectSet;
    props: DynamicTestRecord.Props;
    linksType: DynamicTestRecord.Links;
    strictProps: DynamicTestRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DynamicTestRecord';
    description: 'Record of dynamic testing performed on a completed trainset including speed runs, braking tests, and ride-quality evaluation.';
    displayName: 'Dynamic Test Record';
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
       *   display name: 'EmergencyBrakeDistanceM'
       */
      emergencyBrakeDistanceM: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'MaxAchievedSpeedKmh'
       */
      maxAchievedSpeedKmh: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RideQualityScore'
       */
      rideQualityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestDate'
       */
      testDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestPassed'
       */
      testPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestTrackSection'
       */
      testTrackSection: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DynamicTestRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DynamicTestRecord = {
  type: 'object',
  apiName: 'DynamicTestRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DynamicTestRecord',
  },
} satisfies DynamicTestRecord & { internalDoNotUseMetadata: { rid: string } } as DynamicTestRecord;
