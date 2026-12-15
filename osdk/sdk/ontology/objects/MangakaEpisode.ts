import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MangakaCharacter } from './MangakaCharacter.js';
import type { MangakaShotlist } from './MangakaShotlist.js';
import type { MangakaRecipeLedger } from './MangakaRecipeLedger.js';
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

export namespace MangakaEpisode {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'episodeNumber'
    | 'episodeTitle'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDraft'
    | 'scriptPath'
    | 'shotlistPath'
    | 'shotlistV2Path'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly featuredCharacters: MangakaCharacter.ObjectSet;
    readonly shotlists: MangakaShotlist.ObjectSet;
    readonly sourceRecipes: $SingleLinkAccessor<MangakaRecipeLedger>;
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
     *   display name: 'EpisodeNumber'
     */
    readonly episodeNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EpisodeTitle'
     */
    readonly episodeTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDraft'
     */
    readonly isDraft: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScriptPath'
     */
    readonly scriptPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShotlistPath'
     */
    readonly shotlistPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShotlistV2Path'
     */
    readonly shotlistV2Path: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MangakaEpisode, MangakaEpisode.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MangakaEpisode.Props = keyof MangakaEpisode.Props,
  > = $Osdk.Instance<MangakaEpisode, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MangakaEpisode.Props = keyof MangakaEpisode.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MangakaEpisode extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MangakaEpisode';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MangakaEpisode.ObjectSet;
    props: MangakaEpisode.Props;
    linksType: MangakaEpisode.Links;
    strictProps: MangakaEpisode.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MangakaEpisode';
    description: 'A single episode of the GhostHacker series, containing script, shotlist, and multilingual edition metadata.';
    displayName: 'Manga Episode';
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
      featuredCharacters: $ObjectMetadata.Link<MangakaCharacter, true>;
      shotlists: $ObjectMetadata.Link<MangakaShotlist, true>;
      sourceRecipes: $ObjectMetadata.Link<MangakaRecipeLedger, false>;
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
       *   display name: 'EpisodeNumber'
       */
      episodeNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EpisodeTitle'
       */
      episodeTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDraft'
       */
      isDraft: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScriptPath'
       */
      scriptPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShotlistPath'
       */
      shotlistPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShotlistV2Path'
       */
      shotlistV2Path: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.MangakaEpisode';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MangakaEpisode = {
  type: 'object',
  apiName: 'MangakaEpisode',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MangakaEpisode',
  },
} satisfies MangakaEpisode & { internalDoNotUseMetadata: { rid: string } } as MangakaEpisode;
