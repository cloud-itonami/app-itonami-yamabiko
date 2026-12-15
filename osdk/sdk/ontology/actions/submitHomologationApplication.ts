import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitHomologationApplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicationDate: {
      displayName: 'ApplicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    certificationDate: {
      displayName: 'CertificationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    certified: {
      displayName: 'Certified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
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
    homologationAuthority: {
      displayName: 'HomologationAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    homologationNumber: {
      displayName: 'HomologationNumber';
      multiplicity: false;
      nullable: true;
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
    validityPeriodYears: {
      displayName: 'ValidityPeriodYears';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Creates a homologation record and sets the applicationDate, bundling all required attestation records for regulatory submission.
   */
  export interface Params {
    readonly applicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly certificationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly certified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly homologationAuthority: ActionParam.PrimitiveType<'string'>;

    readonly homologationNumber?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validityPeriodYears?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a homologation record and sets the applicationDate, bundling all required attestation records for regulatory submission.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitHomologationApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitHomologationApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a homologation record and sets the applicationDate, bundling all required attestation records for regulatory submission.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} applicationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} certificationDate
 * @param {ActionParam.PrimitiveType<"boolean">} [certified]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} homologationAuthority
 * @param {ActionParam.PrimitiveType<"string">} [homologationNumber]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [validityPeriodYears]
 */
export interface submitHomologationApplication extends ActionDefinition<submitHomologationApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitHomologationApplication';
    description: 'Creates a homologation record and sets the applicationDate, bundling all required attestation records for regulatory submission.';
    displayName: 'Submit Homologation Application';
    modifiedEntities: {
      HomologationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: submitHomologationApplication.ParamsDefinition;
    rid: 'ri.action.submit-homologation-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-homologation-application';

    signatures: submitHomologationApplication.Signatures;
  };
  apiName: 'submitHomologationApplication';
  type: 'action';
  unsanitizedApiName: 'submit-homologation-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitHomologationApplication: submitHomologationApplication = {
  apiName: 'submitHomologationApplication',
  type: 'action',
  unsanitizedApiName: 'submit-homologation-application',
  osdkMetadata: $osdkMetadata,
};
