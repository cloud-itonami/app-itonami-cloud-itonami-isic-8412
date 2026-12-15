import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logComplianceViolation {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    escalationLevel: {
      displayName: 'EscalationLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isEscalated: {
      displayName: 'IsEscalated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loggedDate: {
      displayName: 'LoggedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    resolutionStatus: {
      displayName: 'ResolutionStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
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
    violationCode: {
      displayName: 'ViolationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a new violation against a provider with severity classification and initiates the escalation workflow if severity exceeds threshold.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEscalated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loggedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly resolutionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationCode: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new violation against a provider with severity classification and initiates the escalation workflow if severity exceeds threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logComplianceViolation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logComplianceViolation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new violation against a provider with severity classification and initiates the escalation workflow if severity exceeds threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [escalationLevel]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEscalated]
 * @param {ActionParam.PrimitiveType<"timestamp">} loggedDate
 * @param {ActionParam.PrimitiveType<"string">} [resolutionStatus]
 * @param {ActionParam.PrimitiveType<"string">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} violationCode
 */
export interface logComplianceViolation extends ActionDefinition<logComplianceViolation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logComplianceViolation';
    description: 'Records a new violation against a provider with severity classification and initiates the escalation workflow if severity exceeds threshold.';
    displayName: 'Log Compliance Violation';
    modifiedEntities: {
      ViolationLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logComplianceViolation.ParamsDefinition;
    rid: 'ri.action.log-compliance-violation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-compliance-violation';

    signatures: logComplianceViolation.Signatures;
  };
  apiName: 'logComplianceViolation';
  type: 'action';
  unsanitizedApiName: 'log-compliance-violation';
  osdkMetadata: typeof $osdkMetadata;
}

export const logComplianceViolation: logComplianceViolation = {
  apiName: 'logComplianceViolation',
  type: 'action',
  unsanitizedApiName: 'log-compliance-violation',
  osdkMetadata: $osdkMetadata,
};
