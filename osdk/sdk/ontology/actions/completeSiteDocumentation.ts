import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeSiteDocumentation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentationFormat: {
      displayName: 'DocumentationFormat';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    documentedAt: {
      displayName: 'DocumentedAt';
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
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    photoCount: {
      displayName: 'PhotoCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Marks site documentation as complete after all required fields and photos are captured.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentationFormat?: ActionParam.PrimitiveType<'string'> | null;

    readonly documentedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly photoCount: ActionParam.PrimitiveType<'integer'>;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks site documentation as complete after all required fields and photos are captured.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeSiteDocumentation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeSiteDocumentation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks site documentation as complete after all required fields and photos are captured.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [documentationFormat]
 * @param {ActionParam.PrimitiveType<"timestamp">} documentedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"integer">} photoCount
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeSiteDocumentation extends ActionDefinition<completeSiteDocumentation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeSiteDocumentation';
    description: 'Marks site documentation as complete after all required fields and photos are captured.';
    displayName: 'Complete Site Documentation';
    modifiedEntities: {
      SiteDocumentation: {
        created: true;
        modified: false;
      };
    };
    parameters: completeSiteDocumentation.ParamsDefinition;
    rid: 'ri.action.complete-site-documentation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-site-documentation';

    signatures: completeSiteDocumentation.Signatures;
  };
  apiName: 'completeSiteDocumentation';
  type: 'action';
  unsanitizedApiName: 'complete-site-documentation';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeSiteDocumentation: completeSiteDocumentation = {
  apiName: 'completeSiteDocumentation',
  type: 'action',
  unsanitizedApiName: 'complete-site-documentation',
  osdkMetadata: $osdkMetadata,
};
