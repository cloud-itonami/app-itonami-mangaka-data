import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveTranslation {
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
    isMachineTranslated: {
      displayName: 'IsMachineTranslated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastReviewed: {
      displayName: 'LastReviewed';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reviewStatus: {
      displayName: 'ReviewStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetLanguage: {
      displayName: 'TargetLanguage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    translationPath: {
      displayName: 'TranslationPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    translatorName: {
      displayName: 'TranslatorName';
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
   * Mark a translation edition as human-reviewed and approved for publication.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMachineTranslated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastReviewed?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reviewStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetLanguage: ActionParam.PrimitiveType<'string'>;

    readonly translationPath: ActionParam.PrimitiveType<'string'>;

    readonly translatorName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a translation edition as human-reviewed and approved for publication.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveTranslation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveTranslation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a translation edition as human-reviewed and approved for publication.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMachineTranslated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewed]
 * @param {ActionParam.PrimitiveType<"string">} [reviewStatus]
 * @param {ActionParam.PrimitiveType<"string">} targetLanguage
 * @param {ActionParam.PrimitiveType<"string">} translationPath
 * @param {ActionParam.PrimitiveType<"string">} translatorName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveTranslation extends ActionDefinition<approveTranslation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveTranslation';
    description: 'Mark a translation edition as human-reviewed and approved for publication.';
    displayName: 'Approve Translation';
    modifiedEntities: {
      MangakaTranslation: {
        created: true;
        modified: false;
      };
    };
    parameters: approveTranslation.ParamsDefinition;
    rid: 'ri.action.approve-translation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-translation';

    signatures: approveTranslation.Signatures;
  };
  apiName: 'approveTranslation';
  type: 'action';
  unsanitizedApiName: 'approve-translation';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveTranslation: approveTranslation = {
  apiName: 'approveTranslation',
  type: 'action',
  unsanitizedApiName: 'approve-translation',
  osdkMetadata: $osdkMetadata,
};
