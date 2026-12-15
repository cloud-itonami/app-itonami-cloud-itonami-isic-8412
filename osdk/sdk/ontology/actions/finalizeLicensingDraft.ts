import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeLicensingDraft {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicationType: {
      displayName: 'ApplicationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdDate: {
      displayName: 'CreatedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftVersion: {
      displayName: 'DraftVersion';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    requiredDocuments: {
      displayName: 'RequiredDocuments';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    status: {
      displayName: 'Status';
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
  };

  /**
   * Marks a licensing application draft as finalized for submission, validating all required documents and triggering governor review.
   */
  export interface Params {
    readonly applicationType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftVersion: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requiredDocuments?: ActionParam.PrimitiveType<'integer'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a licensing application draft as finalized for submission, validating all required documents and triggering governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeLicensingDraft.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeLicensingDraft.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a licensing application draft as finalized for submission, validating all required documents and triggering governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicationType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdDate
 * @param {ActionParam.PrimitiveType<"integer">} draftVersion
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"integer">} [requiredDocuments]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeLicensingDraft extends ActionDefinition<finalizeLicensingDraft.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeLicensingDraft';
    description: 'Marks a licensing application draft as finalized for submission, validating all required documents and triggering governor review.';
    displayName: 'Finalize Licensing Application Draft';
    modifiedEntities: {
      LicensingApplicationDraft: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeLicensingDraft.ParamsDefinition;
    rid: 'ri.action.finalize-licensing-draft';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-licensing-draft';

    signatures: finalizeLicensingDraft.Signatures;
  };
  apiName: 'finalizeLicensingDraft';
  type: 'action';
  unsanitizedApiName: 'finalize-licensing-draft';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeLicensingDraft: finalizeLicensingDraft = {
  apiName: 'finalizeLicensingDraft',
  type: 'action',
  unsanitizedApiName: 'finalize-licensing-draft',
  osdkMetadata: $osdkMetadata,
};
