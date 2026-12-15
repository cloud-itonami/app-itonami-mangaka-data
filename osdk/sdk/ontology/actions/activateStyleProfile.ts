import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateStyleProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appliedEpisodeCount: {
      displayName: 'AppliedEpisodeCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registryPath: {
      displayName: 'RegistryPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    styleCategory: {
      displayName: 'StyleCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    styleName: {
      displayName: 'StyleName';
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
   * Set a style profile as active for new episode production, deactivating the previous active profile.
   */
  export interface Params {
    readonly appliedEpisodeCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registryPath: ActionParam.PrimitiveType<'string'>;

    readonly styleCategory: ActionParam.PrimitiveType<'string'>;

    readonly styleName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set a style profile as active for new episode production, deactivating the previous active profile.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateStyleProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateStyleProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set a style profile as active for new episode production, deactivating the previous active profile.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [appliedEpisodeCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} registryPath
 * @param {ActionParam.PrimitiveType<"string">} styleCategory
 * @param {ActionParam.PrimitiveType<"string">} styleName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateStyleProfile extends ActionDefinition<activateStyleProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateStyleProfile';
    description: 'Set a style profile as active for new episode production, deactivating the previous active profile.';
    displayName: 'Activate Style Profile';
    modifiedEntities: {
      MangakaStyleProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: activateStyleProfile.ParamsDefinition;
    rid: 'ri.action.activate-style-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-style-profile';

    signatures: activateStyleProfile.Signatures;
  };
  apiName: 'activateStyleProfile';
  type: 'action';
  unsanitizedApiName: 'activate-style-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateStyleProfile: activateStyleProfile = {
  apiName: 'activateStyleProfile',
  type: 'action',
  unsanitizedApiName: 'activate-style-profile',
  osdkMetadata: $osdkMetadata,
};
