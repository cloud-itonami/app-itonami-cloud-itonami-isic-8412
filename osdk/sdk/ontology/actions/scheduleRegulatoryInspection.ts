import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleRegulatoryInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completionStatus: {
      displayName: 'CompletionStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    findingsCount: {
      displayName: 'FindingsCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionScope: {
      displayName: 'InspectionScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectorId: {
      displayName: 'InspectorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isUrgent: {
      displayName: 'IsUrgent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Creates a new inspection schedule entry for a provider, assigning an inspector and setting the scheduled date within governor-approved parameters.
   */
  export interface Params {
    readonly completionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingsCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionScope: ActionParam.PrimitiveType<'string'>;

    readonly inspectorId: ActionParam.PrimitiveType<'string'>;

    readonly isUrgent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new inspection schedule entry for a provider, assigning an inspector and setting the scheduled date within governor-approved parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleRegulatoryInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleRegulatoryInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new inspection schedule entry for a provider, assigning an inspector and setting the scheduled date within governor-approved parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [completionStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [findingsCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inspectionScope
 * @param {ActionParam.PrimitiveType<"string">} inspectorId
 * @param {ActionParam.PrimitiveType<"boolean">} [isUrgent]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleRegulatoryInspection extends ActionDefinition<scheduleRegulatoryInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleRegulatoryInspection';
    description: 'Creates a new inspection schedule entry for a provider, assigning an inspector and setting the scheduled date within governor-approved parameters.';
    displayName: 'Schedule Regulatory Inspection';
    modifiedEntities: {
      InspectionSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleRegulatoryInspection.ParamsDefinition;
    rid: 'ri.action.schedule-regulatory-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-regulatory-inspection';

    signatures: scheduleRegulatoryInspection.Signatures;
  };
  apiName: 'scheduleRegulatoryInspection';
  type: 'action';
  unsanitizedApiName: 'schedule-regulatory-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleRegulatoryInspection: scheduleRegulatoryInspection = {
  apiName: 'scheduleRegulatoryInspection',
  type: 'action',
  unsanitizedApiName: 'schedule-regulatory-inspection',
  osdkMetadata: $osdkMetadata,
};
