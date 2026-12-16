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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    dispatched: {
      displayName: 'Dispatched';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    dispatchTimestamp: {
      displayName: 'DispatchTimestamp';
      multiplicity: false;
      nullable: true;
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
    llmGenerated: {
      displayName: 'LlmGenerated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    messageBody: {
      displayName: 'MessageBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    messageSubject: {
      displayName: 'MessageSubject';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Creates and dispatches an outreach email to a site owner via the outbound_emailer actor.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatched: ActionParam.PrimitiveType<'boolean'>;

    readonly dispatchTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly llmGenerated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly messageBody: ActionParam.PrimitiveType<'string'>;

    readonly messageSubject: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates and dispatches an outreach email to a site owner via the outbound_emailer actor.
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
 * Creates and dispatches an outreach email to a site owner via the outbound_emailer actor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} dispatched
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [llmGenerated]
 * @param {ActionParam.PrimitiveType<"string">} messageBody
 * @param {ActionParam.PrimitiveType<"string">} messageSubject
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchOutreachMessage extends ActionDefinition<dispatchOutreachMessage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchOutreachMessage';
    description: 'Creates and dispatches an outreach email to a site owner via the outbound_emailer actor.';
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
