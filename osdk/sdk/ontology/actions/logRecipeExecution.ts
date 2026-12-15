import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logRecipeExecution {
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
    executionCount: {
      displayName: 'ExecutionCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    lastExecuted: {
      displayName: 'LastExecuted';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ledgerPath: {
      displayName: 'LedgerPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recipeName: {
      displayName: 'RecipeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recipeType: {
      displayName: 'RecipeType';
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
   * Append a new execution record to the recipe ledger with timestamp and target episode reference.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastExecuted?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ledgerPath: ActionParam.PrimitiveType<'string'>;

    readonly recipeName: ActionParam.PrimitiveType<'string'>;

    readonly recipeType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append a new execution record to the recipe ledger with timestamp and target episode reference.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logRecipeExecution.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logRecipeExecution.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Append a new execution record to the recipe ledger with timestamp and target episode reference.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [executionCount]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastExecuted]
 * @param {ActionParam.PrimitiveType<"string">} ledgerPath
 * @param {ActionParam.PrimitiveType<"string">} recipeName
 * @param {ActionParam.PrimitiveType<"string">} recipeType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logRecipeExecution extends ActionDefinition<logRecipeExecution.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logRecipeExecution';
    description: 'Append a new execution record to the recipe ledger with timestamp and target episode reference.';
    displayName: 'Log Recipe Execution';
    modifiedEntities: {
      MangakaRecipeLedger: {
        created: true;
        modified: false;
      };
    };
    parameters: logRecipeExecution.ParamsDefinition;
    rid: 'ri.action.log-recipe-execution';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-recipe-execution';

    signatures: logRecipeExecution.Signatures;
  };
  apiName: 'logRecipeExecution';
  type: 'action';
  unsanitizedApiName: 'log-recipe-execution';
  osdkMetadata: typeof $osdkMetadata;
}

export const logRecipeExecution: logRecipeExecution = {
  apiName: 'logRecipeExecution',
  type: 'action',
  unsanitizedApiName: 'log-recipe-execution',
  osdkMetadata: $osdkMetadata,
};
