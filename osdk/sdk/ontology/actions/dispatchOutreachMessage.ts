import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchOutreachMessage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bodyPreview: {
      displayName: 'BodyPreview';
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
    deliveryStatus: {
      displayName: 'DeliveryStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    generatedTimestamp: {
      displayName: 'GeneratedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sentViaResend: {
      displayName: 'SentViaResend';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    subjectLine: {
      displayName: 'SubjectLine';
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
   * Generate and queue an outbound email to a site owner based on detection and safety data.
   */
  export interface Params {
    readonly bodyPreview: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sentViaResend: ActionParam.PrimitiveType<'boolean'>;

    readonly subjectLine: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate and queue an outbound email to a site owner based on detection and safety data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchOutreachMessage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchOutreachMessage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate and queue an outbound email to a site owner based on detection and safety data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bodyPreview
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [deliveryStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} sentViaResend
 * @param {ActionParam.PrimitiveType<"string">} subjectLine
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchOutreachMessage extends ActionDefinition<dispatchOutreachMessage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchOutreachMessage';
    description: 'Generate and queue an outbound email to a site owner based on detection and safety data.';
    displayName: 'Dispatch Outreach Message';
    modifiedEntities: {
      OutreachMessage: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchOutreachMessage.ParamsDefinition;
    rid: 'ri.action.dispatch-outreach-message';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-outreach-message';

    signatures: dispatchOutreachMessage.Signatures;
  };
  apiName: 'dispatchOutreachMessage';
  type: 'action';
  unsanitizedApiName: 'dispatch-outreach-message';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchOutreachMessage: dispatchOutreachMessage = {
  apiName: 'dispatchOutreachMessage',
  type: 'action',
  unsanitizedApiName: 'dispatch-outreach-message',
  osdkMetadata: $osdkMetadata,
};
