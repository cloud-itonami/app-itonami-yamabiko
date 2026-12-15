import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace passDynamicTest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    emergencyBrakeDistanceM: {
      displayName: 'EmergencyBrakeDistanceM';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maxAchievedSpeedKmh: {
      displayName: 'MaxAchievedSpeedKmh';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    rideQualityScore: {
      displayName: 'RideQualityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    testDate: {
      displayName: 'TestDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    testPassed: {
      displayName: 'TestPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    testTrackSection: {
      displayName: 'TestTrackSection';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records the results of a dynamic test run and marks the test as passed when all speed, braking, and ride-quality thresholds are met.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emergencyBrakeDistanceM: ActionParam.PrimitiveType<'double'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maxAchievedSpeedKmh: ActionParam.PrimitiveType<'double'>;

    readonly rideQualityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly testDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly testPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly testTrackSection: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the results of a dynamic test run and marks the test as passed when all speed, braking, and ride-quality thresholds are met.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: passDynamicTest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<passDynamicTest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the results of a dynamic test run and marks the test as passed when all speed, braking, and ride-quality thresholds are met.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} emergencyBrakeDistanceM
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} maxAchievedSpeedKmh
 * @param {ActionParam.PrimitiveType<"double">} [rideQualityScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [testDate]
 * @param {ActionParam.PrimitiveType<"boolean">} [testPassed]
 * @param {ActionParam.PrimitiveType<"string">} testTrackSection
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface passDynamicTest extends ActionDefinition<passDynamicTest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'passDynamicTest';
    description: 'Records the results of a dynamic test run and marks the test as passed when all speed, braking, and ride-quality thresholds are met.';
    displayName: 'Pass Dynamic Test';
    modifiedEntities: {
      DynamicTestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: passDynamicTest.ParamsDefinition;
    rid: 'ri.action.pass-dynamic-test';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'pass-dynamic-test';

    signatures: passDynamicTest.Signatures;
  };
  apiName: 'passDynamicTest';
  type: 'action';
  unsanitizedApiName: 'pass-dynamic-test';
  osdkMetadata: typeof $osdkMetadata;
}

export const passDynamicTest: passDynamicTest = {
  apiName: 'passDynamicTest',
  type: 'action',
  unsanitizedApiName: 'pass-dynamic-test',
  osdkMetadata: $osdkMetadata,
};
