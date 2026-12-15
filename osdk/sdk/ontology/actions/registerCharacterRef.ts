import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCharacterRef {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arcSummary: {
      displayName: 'ArcSummary';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    characterName: {
      displayName: 'CharacterName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    characterRole: {
      displayName: 'CharacterRole';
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
    designSpecPath: {
      displayName: 'DesignSpecPath';
      multiplicity: false;
      nullable: false;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hasReferenceArt: {
      displayName: 'HasReferenceArt';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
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
   * Attach a new reference artwork file to an existing character record and mark it as annexed if binary.
   */
  export interface Params {
    readonly arcSummary?: ActionParam.PrimitiveType<'string'> | null;

    readonly characterName: ActionParam.PrimitiveType<'string'>;

    readonly characterRole: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly designSpecPath: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasReferenceArt?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Attach a new reference artwork file to an existing character record and mark it as annexed if binary.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCharacterRef.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCharacterRef.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Attach a new reference artwork file to an existing character record and mark it as annexed if binary.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [arcSummary]
 * @param {ActionParam.PrimitiveType<"string">} characterName
 * @param {ActionParam.PrimitiveType<"string">} characterRole
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} designSpecPath
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasReferenceArt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCharacterRef extends ActionDefinition<registerCharacterRef.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCharacterRef';
    description: 'Attach a new reference artwork file to an existing character record and mark it as annexed if binary.';
    displayName: 'Register Character Reference';
    modifiedEntities: {
      MangakaCharacter: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCharacterRef.ParamsDefinition;
    rid: 'ri.action.register-character-ref';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-character-ref';

    signatures: registerCharacterRef.Signatures;
  };
  apiName: 'registerCharacterRef';
  type: 'action';
  unsanitizedApiName: 'register-character-ref';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCharacterRef: registerCharacterRef = {
  apiName: 'registerCharacterRef',
  type: 'action',
  unsanitizedApiName: 'register-character-ref',
  osdkMetadata: $osdkMetadata,
};
