import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveSiteOwner {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contactEmail: {
      displayName: 'ContactEmail';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    corporateNumber: {
      displayName: 'CorporateNumber';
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
    lastResolvedTimestamp: {
      displayName: 'LastResolvedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ownerName: {
      displayName: 'OwnerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resolvedByRegistry: {
      displayName: 'ResolvedByRegistry';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Trigger owner resolution via legal registry lookup for a given site.
   */
  export interface Params {
    readonly contactEmail?: ActionParam.PrimitiveType<'string'> | null;

    readonly corporateNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastResolvedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ownerName: ActionParam.PrimitiveType<'string'>;

    readonly resolvedByRegistry: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger owner resolution via legal registry lookup for a given site.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveSiteOwner.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveSiteOwner.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger owner resolution via legal registry lookup for a given site.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [contactEmail]
 * @param {ActionParam.PrimitiveType<"string">} corporateNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastResolvedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} ownerName
 * @param {ActionParam.PrimitiveType<"boolean">} resolvedByRegistry
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resolveSiteOwner extends ActionDefinition<resolveSiteOwner.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveSiteOwner';
    description: 'Trigger owner resolution via legal registry lookup for a given site.';
    displayName: 'Resolve Site Owner';
    modifiedEntities: {
      SiteOwner: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveSiteOwner.ParamsDefinition;
    rid: 'ri.action.resolve-site-owner';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-site-owner';

    signatures: resolveSiteOwner.Signatures;
  };
  apiName: 'resolveSiteOwner';
  type: 'action';
  unsanitizedApiName: 'resolve-site-owner';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveSiteOwner: resolveSiteOwner = {
  apiName: 'resolveSiteOwner',
  type: 'action',
  unsanitizedApiName: 'resolve-site-owner',
  osdkMetadata: $osdkMetadata,
};
