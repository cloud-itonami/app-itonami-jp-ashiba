import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSatelliteDetection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedBySatellite: {
      displayName: 'DetectedBySatellite';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    detectionTimestamp: {
      displayName: 'DetectionTimestamp';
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
    estimatedAreaSquareMeters: {
      displayName: 'EstimatedAreaSquareMeters';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    prefectureCode: {
      displayName: 'PrefectureCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteName: {
      displayName: 'SiteName';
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
   * Record a new satellite-detected scaffolding need as a site entry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedBySatellite: ActionParam.PrimitiveType<'boolean'>;

    readonly detectionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedAreaSquareMeters?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly prefectureCode: ActionParam.PrimitiveType<'string'>;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new satellite-detected scaffolding need as a site entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSatelliteDetection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSatelliteDetection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new satellite-detected scaffolding need as a site entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} detectedBySatellite
 * @param {ActionParam.PrimitiveType<"timestamp">} [detectionTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [estimatedAreaSquareMeters]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} prefectureCode
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSatelliteDetection extends ActionDefinition<registerSatelliteDetection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSatelliteDetection';
    description: 'Record a new satellite-detected scaffolding need as a site entry.';
    displayName: 'Register Satellite Detection';
    modifiedEntities: {
      ScaffoldingSite: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSatelliteDetection.ParamsDefinition;
    rid: 'ri.action.register-satellite-detection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-satellite-detection';

    signatures: registerSatelliteDetection.Signatures;
  };
  apiName: 'registerSatelliteDetection';
  type: 'action';
  unsanitizedApiName: 'register-satellite-detection';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSatelliteDetection: registerSatelliteDetection = {
  apiName: 'registerSatelliteDetection',
  type: 'action',
  unsanitizedApiName: 'register-satellite-detection',
  osdkMetadata: $osdkMetadata,
};
