import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MangakaEpisode } from './MangakaEpisode.js';
import type { MangakaTranslation } from './MangakaTranslation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MangakaShotlist {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'filePath'
    | 'formatType'
    | 'governanceStatus'
    | 'isAnnexed'
    | 'languageCode'
    | 'panelCount'
    | 'updatedAt'
    | 'validationDigest'
    | 'versionTag';

  export interface Links {
    readonly parentEpisode: $SingleLinkAccessor<MangakaEpisode>;
    readonly translations: MangakaTranslation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilePath'
     */
    readonly filePath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FormatType'
     */
    readonly formatType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAnnexed'
     */
    readonly isAnnexed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LanguageCode'
     */
    readonly languageCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PanelCount'
     */
    readonly panelCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VersionTag'
     */
    readonly versionTag: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MangakaShotlist, MangakaShotlist.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MangakaShotlist.Props = keyof MangakaShotlist.Props,
  > = $Osdk.Instance<MangakaShotlist, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MangakaShotlist.Props = keyof MangakaShotlist.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MangakaShotlist extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MangakaShotlist';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MangakaShotlist.ObjectSet;
    props: MangakaShotlist.Props;
    linksType: MangakaShotlist.Links;
    strictProps: MangakaShotlist.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MangakaShotlist';
    description: 'A shotlist document for an episode, available in multiple language versions and formats (JSON or EDN).';
    displayName: 'Shotlist';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      parentEpisode: $ObjectMetadata.Link<MangakaEpisode, false>;
      translations: $ObjectMetadata.Link<MangakaTranslation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilePath'
       */
      filePath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FormatType'
       */
      formatType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAnnexed'
       */
      isAnnexed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LanguageCode'
       */
      languageCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PanelCount'
       */
      panelCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VersionTag'
       */
      versionTag: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MangakaShotlist';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MangakaShotlist = {
  type: 'object',
  apiName: 'MangakaShotlist',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MangakaShotlist',
  },
} satisfies MangakaShotlist & { internalDoNotUseMetadata: { rid: string } } as MangakaShotlist;
