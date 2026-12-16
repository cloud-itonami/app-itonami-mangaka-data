import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeShotlistVersion {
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
    formatType: {
      displayName: 'FormatType';
      multiplicity: false;
      nullable: true;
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
    languageCode: {
      displayName: 'LanguageCode';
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
    shotDescription: {
      displayName: 'ShotDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shotlistVersion: {
      displayName: 'ShotlistVersion';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    shotNumber: {
      displayName: 'ShotNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Mark a shotlist entry version as finalized, locking it from further edits in the current production cycle.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly formatType?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly languageCode: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly shotDescription: ActionParam.PrimitiveType<'string'>;

    readonly shotlistVersion?: ActionParam.PrimitiveType<'integer'> | null;

    readonly shotNumber: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a shotlist entry version as finalized, locking it from further edits in the current production cycle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeShotlistVersion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeShotlistVersion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a shotlist entry version as finalized, locking it from further edits in the current production cycle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [formatType]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"string">} languageCode
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} shotDescription
 * @param {ActionParam.PrimitiveType<"integer">} [shotlistVersion]
 * @param {ActionParam.PrimitiveType<"integer">} shotNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeShotlistVersion extends ActionDefinition<finalizeShotlistVersion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeShotlistVersion';
    description: 'Mark a shotlist entry version as finalized, locking it from further edits in the current production cycle.';
    displayName: 'Finalize Shotlist Version';
    modifiedEntities: {
      ShotlistEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeShotlistVersion.ParamsDefinition;
    rid: 'ri.action.finalize-shotlist-version';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-shotlist-version';

    signatures: finalizeShotlistVersion.Signatures;
  };
  apiName: 'finalizeShotlistVersion';
  type: 'action';
  unsanitizedApiName: 'finalize-shotlist-version';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeShotlistVersion: finalizeShotlistVersion = {
  apiName: 'finalizeShotlistVersion',
  type: 'action',
  unsanitizedApiName: 'finalize-shotlist-version',
  osdkMetadata: $osdkMetadata,
};
