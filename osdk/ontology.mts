import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMangaCharacter = defineObject({
  apiName: "MangaCharacter",
  displayName: "Manga Character",
  pluralDisplayName: "Manga Characters",
  description: "A character entity within the ghosthacker manga series, with design specs, reference art, and narrative arc data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    characterName: str(),
    characterRole: str(),
    designSpecPath: str(),
    referenceArtCount: int(),
    arcActive: bool(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMangaEpisode = defineObject({
  apiName: "MangaEpisode",
  displayName: "Manga Episode",
  pluralDisplayName: "Manga Episodes",
  description: "A single episode of the ghosthacker manga series, containing script, shotlist, and multilingual edition metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    episodeNumber: int(),
    episodeTitle: str(),
    scriptPath: str(),
    shotlistCount: int(),
    isPublished: bool(),
    publicationDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShotlistEntry = defineObject({
  apiName: "ShotlistEntry",
  displayName: "Shotlist Entry",
  pluralDisplayName: "Shotlist Entrys",
  description: "An individual panel or shot specification within an episode shotlist, supporting multiple language versions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shotNumber: int(),
    shotDescription: str(),
    languageCode: str(),
    shotlistVersion: int(),
    formatType: str(),
    isFinalized: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharacterRelation = defineObject({
  apiName: "CharacterRelation",
  displayName: "Character Relation",
  pluralDisplayName: "Character Relations",
  description: "A directed relationship between two manga characters, capturing narrative dynamics and interaction patterns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    relationType: str(),
    relationStrength: dbl(),
    relationDescription: str(),
    isRecurring: bool(),
    lastModified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStyleProfile = defineObject({
  apiName: "StyleProfile",
  displayName: "Style Profile",
  pluralDisplayName: "Style Profiles",
  description: "A registered art style profile used for genre classification and visual consistency validation across episodes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    styleName: str(),
    genreTag: str(),
    paletteComplexity: int(),
    lineWeightRange: dbl(),
    isArchived: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTranslationEdition = defineObject({
  apiName: "TranslationEdition",
  displayName: "Translation Edition",
  pluralDisplayName: "Translation Editions",
  description: "A localized edition of manga content, tracking language versions and their translation status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    languageCode: str(),
    languageName: str(),
    translationStatus: str(),
    translatorNotes: str(),
    editionDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEpisodeContainsShotlist = defineLink({
  apiName: "episodeContainsShotlist",
  one: {
    object: objMangaEpisode,
    metadata: {
      apiName: "shotlistEntries",
      displayName: "shotlistEntries",
      pluralDisplayName: "shotlistEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShotlistEntry,
    metadata: {
      apiName: "parentEpisode",
      displayName: "parentEpisode",
      pluralDisplayName: "parentEpisode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCharacterAppearsInEpisode = defineLink({
  apiName: "characterAppearsInEpisode",
  one: {
    object: objMangaCharacter,
    metadata: {
      apiName: "episodeAppearances",
      displayName: "episodeAppearances",
      pluralDisplayName: "episodeAppearances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMangaEpisode,
    metadata: {
      apiName: "character",
      displayName: "character",
      pluralDisplayName: "character",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCharacterRelatesToCharacter = defineLink({
  apiName: "characterRelatesToCharacter",
  one: {
    object: objMangaCharacter,
    metadata: {
      apiName: "outgoingRelations",
      displayName: "outgoingRelations",
      pluralDisplayName: "outgoingRelations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCharacterRelation,
    metadata: {
      apiName: "sourceCharacter",
      displayName: "sourceCharacter",
      pluralDisplayName: "sourceCharacter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEpisodeUsesStyleProfile = defineLink({
  apiName: "episodeUsesStyleProfile",
  one: {
    object: objMangaEpisode,
    metadata: {
      apiName: "styleProfiles",
      displayName: "styleProfiles",
      pluralDisplayName: "styleProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStyleProfile,
    metadata: {
      apiName: "parentEpisode",
      displayName: "parentEpisode",
      pluralDisplayName: "parentEpisode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEpisodeHasTranslation = defineLink({
  apiName: "episodeHasTranslation",
  one: {
    object: objMangaEpisode,
    metadata: {
      apiName: "translationEditions",
      displayName: "translationEditions",
      pluralDisplayName: "translationEditions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTranslationEdition,
    metadata: {
      apiName: "parentEpisode",
      displayName: "parentEpisode",
      pluralDisplayName: "parentEpisode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "mangakaDataOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "mangakaDataOntologyGovernedRecords",
      displayName: "mangakaDataOntologyGovernedRecords",
      pluralDisplayName: "mangakaDataOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMangaCharacter,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "mangakaDataOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "mangakaDataOntologyDomainItems",
      displayName: "mangakaDataOntologyDomainItems",
      pluralDisplayName: "mangakaDataOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMangaCharacter,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterMangaCharacter = defineCreateObjectAction({
  objectType: objMangaCharacter,
  apiName: "register-manga-character",
  displayName: "Register Manga Character",
  description: "Create a new manga character record with design spec linkage and initial reference art count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    characterName: reqStr(),
    characterRole: reqStr(),
    designSpecPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishEpisode = defineCreateObjectAction({
  objectType: objMangaEpisode,
  apiName: "publish-episode",
  displayName: "Publish Episode",
  description: "Mark an episode as published and set the publication date, triggering downstream translation edition review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    episodeNumber: reqInt(),
    episodeTitle: reqStr(),
    scriptPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeShotlistVersion = defineCreateObjectAction({
  objectType: objShotlistEntry,
  apiName: "finalize-shotlist-version",
  displayName: "Finalize Shotlist Version",
  description: "Mark a shotlist entry version as finalized, locking it from further edits in the current production cycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shotNumber: reqInt(),
    shotDescription: reqStr(),
    languageCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveStyleProfile = defineCreateObjectAction({
  objectType: objStyleProfile,
  apiName: "archive-style-profile",
  displayName: "Archive Style Profile",
  description: "Set a style profile to archived status, preventing its use in new episode production while preserving historical references.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    styleName: reqStr(),
    genreTag: reqStr(),
    paletteComplexity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveTranslationEdition = defineCreateObjectAction({
  objectType: objTranslationEdition,
  apiName: "approve-translation-edition",
  displayName: "Approve Translation Edition",
  description: "Advance a translation edition from review status to approved, enabling publication in the target language.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    languageCode: reqStr(),
    languageName: reqStr(),
    translationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
