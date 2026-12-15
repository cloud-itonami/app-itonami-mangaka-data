import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteEpisodeDraft {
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
    episodeNumber: {
      displayName: 'EpisodeNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    episodeTitle: {
      displayName: 'EpisodeTitle';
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
    isDraft: {
      displayName: 'IsDraft';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scriptPath: {
      displayName: 'ScriptPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shotlistPath: {
      displayName: 'ShotlistPath';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shotlistV2Path: {
      displayName: 'ShotlistV2Path';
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
   * Transition an episode from draft status to finalized, triggering shotlist validation checks.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly episodeNumber: ActionParam.PrimitiveType<'integer'>;

    readonly episodeTitle: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDraft?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scriptPath: ActionParam.PrimitiveType<'string'>;

    readonly shotlistPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly shotlistV2Path?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition an episode from draft status to finalized, triggering shotlist validation checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteEpisodeDraft.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteEpisodeDraft.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition an episode from draft status to finalized, triggering shotlist validation checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} episodeNumber
 * @param {ActionParam.PrimitiveType<"string">} episodeTitle
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDraft]
 * @param {ActionParam.PrimitiveType<"string">} scriptPath
 * @param {ActionParam.PrimitiveType<"string">} [shotlistPath]
 * @param {ActionParam.PrimitiveType<"string">} [shotlistV2Path]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteEpisodeDraft extends ActionDefinition<promoteEpisodeDraft.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteEpisodeDraft';
    description: 'Transition an episode from draft status to finalized, triggering shotlist validation checks.';
    displayName: 'Promote Episode Draft';
    modifiedEntities: {
      MangakaEpisode: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteEpisodeDraft.ParamsDefinition;
    rid: 'ri.action.promote-episode-draft';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-episode-draft';

    signatures: promoteEpisodeDraft.Signatures;
  };
  apiName: 'promoteEpisodeDraft';
  type: 'action';
  unsanitizedApiName: 'promote-episode-draft';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteEpisodeDraft: promoteEpisodeDraft = {
  apiName: 'promoteEpisodeDraft',
  type: 'action',
  unsanitizedApiName: 'promote-episode-draft',
  osdkMetadata: $osdkMetadata,
};
