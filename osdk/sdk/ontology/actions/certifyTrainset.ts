import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyTrainset {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    carCount: {
      displayName: 'CarCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    designSpeedKmh: {
      displayName: 'DesignSpeedKmh';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    homologationStatus: {
      displayName: 'HomologationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    manufactureComplete: {
      displayName: 'ManufactureComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    manufactureStartDate: {
      displayName: 'ManufactureStartDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    trainsetDesignation: {
      displayName: 'TrainsetDesignation';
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
   * Marks the trainset manufacture record as complete and updates homologationStatus to certified once all stages and tests are verified.
   */
  export interface Params {
    readonly carCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly designSpeedKmh: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly homologationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly manufactureComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly manufactureStartDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly trainsetDesignation: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks the trainset manufacture record as complete and updates homologationStatus to certified once all stages and tests are verified.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyTrainset.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyTrainset.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks the trainset manufacture record as complete and updates homologationStatus to certified once all stages and tests are verified.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} carCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} designSpeedKmh
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [homologationStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} [manufactureComplete]
 * @param {ActionParam.PrimitiveType<"timestamp">} [manufactureStartDate]
 * @param {ActionParam.PrimitiveType<"string">} trainsetDesignation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyTrainset extends ActionDefinition<certifyTrainset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyTrainset';
    description: 'Marks the trainset manufacture record as complete and updates homologationStatus to certified once all stages and tests are verified.';
    displayName: 'Certify Trainset';
    modifiedEntities: {
      TrainsetManufactureRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyTrainset.ParamsDefinition;
    rid: 'ri.action.certify-trainset';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-trainset';

    signatures: certifyTrainset.Signatures;
  };
  apiName: 'certifyTrainset';
  type: 'action';
  unsanitizedApiName: 'certify-trainset';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyTrainset: certifyTrainset = {
  apiName: 'certifyTrainset',
  type: 'action',
  unsanitizedApiName: 'certify-trainset',
  osdkMetadata: $osdkMetadata,
};
