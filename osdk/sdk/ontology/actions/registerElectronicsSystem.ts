import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerElectronicsSystem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commissionedAt: {
      displayName: 'CommissionedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isFieldDeployed: {
      displayName: 'IsFieldDeployed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maintenanceIntervalDays: {
      displayName: 'MaintenanceIntervalDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    operationalStatus: {
      displayName: 'OperationalStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    systemName: {
      displayName: 'SystemName';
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
   * Registers a new electronics system into the central asset registry.
   */
  export interface Params {
    readonly commissionedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFieldDeployed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maintenanceIntervalDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly operationalStatus: ActionParam.PrimitiveType<'string'>;

    readonly systemName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new electronics system into the central asset registry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerElectronicsSystem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerElectronicsSystem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new electronics system into the central asset registry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} commissionedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFieldDeployed]
 * @param {ActionParam.PrimitiveType<"integer">} [maintenanceIntervalDays]
 * @param {ActionParam.PrimitiveType<"string">} operationalStatus
 * @param {ActionParam.PrimitiveType<"string">} systemName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerElectronicsSystem extends ActionDefinition<registerElectronicsSystem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerElectronicsSystem';
    description: 'Registers a new electronics system into the central asset registry.';
    displayName: 'Register Electronics System';
    modifiedEntities: {
      ElectronicsSystemRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerElectronicsSystem.ParamsDefinition;
    rid: 'ri.action.register-electronics-system';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-electronics-system';

    signatures: registerElectronicsSystem.Signatures;
  };
  apiName: 'registerElectronicsSystem';
  type: 'action';
  unsanitizedApiName: 'register-electronics-system';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerElectronicsSystem: registerElectronicsSystem = {
  apiName: 'registerElectronicsSystem',
  type: 'action',
  unsanitizedApiName: 'register-electronics-system',
  osdkMetadata: $osdkMetadata,
};
