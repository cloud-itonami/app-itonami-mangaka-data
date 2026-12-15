import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-mangaka-data under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMangakaCharacter = defineObject({
  apiName: "MangakaCharacter",
  displayName: "Manga Character",
  pluralDisplayName: "Manga Characters",
  description: "A character entity within the GhostHacker series, with design specs, reference art, and narrative arc data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    characterName: str(),
    characterRole: str(),
    designSpecPath: str(),
    arcSummary: str(),
    hasReferenceArt: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMangakaEpisode = defineObject({
  apiName: "MangakaEpisode",
  displayName: "Manga Episode",
  pluralDisplayName: "Manga Episodes",
  description: "A single episode of the GhostHacker series, containing script, shotlist, and multilingual edition metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    episodeNumber: int(),
    episodeTitle: str(),
    scriptPath: str(),
    shotlistPath: str(),
    shotlistV2Path: str(),
    isDraft: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMangakaShotlist = defineObject({
  apiName: "MangakaShotlist",
  displayName: "Shotlist",
  pluralDisplayName: "Shotlists",
  description: "A shotlist document for an episode, available in multiple language versions and formats (JSON or EDN).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    languageCode: str(),
    formatType: str(),
    versionTag: str(),
    filePath: str(),
    panelCount: int(),
    isAnnexed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMangakaStyleProfile = defineObject({
  apiName: "MangakaStyleProfile",
  displayName: "Style Profile",
  pluralDisplayName: "Style Profiles",
  description: "A registered visual or narrative style profile used to govern rendering and consistency across episodes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    styleName: str(),
    styleCategory: str(),
    registryPath: str(),
    isActive: bool(),
    appliedEpisodeCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMangakaTranslation = defineObject({
  apiName: "MangakaTranslation",
  displayName: "Translation Edition",
  pluralDisplayName: "Translation Editions",
  description: "A localized translation edition of an episode, tracked as a language-specific variant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetLanguage: str(),
    translationPath: str(),
    translatorName: str(),
    isMachineTranslated: bool(),
    reviewStatus: str(),
    lastReviewed: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMangakaRecipeLedger = defineObject({
  apiName: "MangakaRecipeLedger",
  displayName: "Recipe Ledger",
  pluralDisplayName: "Recipe Ledgers",
  description: "An append-only ledger of production recipes and generation steps used in the manga pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recipeName: str(),
    recipeType: str(),
    ledgerPath: str(),
    executionCount: int(),
    lastExecuted: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEpisodeContainsCharacter = defineLink({
  apiName: "episodeContainsCharacter",
  one: {
    object: objMangakaEpisode,
    metadata: {
      apiName: "featuredCharacters",
      displayName: "featuredCharacters",
      pluralDisplayName: "featuredCharacters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMangakaCharacter,
    metadata: {
      apiName: "appearsInEpisodes",
      displayName: "appearsInEpisodes",
      pluralDisplayName: "appearsInEpisodes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEpisodeHasShotlist = defineLink({
  apiName: "episodeHasShotlist",
  one: {
    object: objMangakaEpisode,
    metadata: {
      apiName: "shotlists",
      displayName: "shotlists",
      pluralDisplayName: "shotlists",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMangakaShotlist,
    metadata: {
      apiName: "parentEpisode",
      displayName: "parentEpisode",
      pluralDisplayName: "parentEpisode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShotlistHasTranslation = defineLink({
  apiName: "shotlistHasTranslation",
  one: {
    object: objMangakaShotlist,
    metadata: {
      apiName: "translations",
      displayName: "translations",
      pluralDisplayName: "translations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMangakaTranslation,
    metadata: {
      apiName: "sourceShotlist",
      displayName: "sourceShotlist",
      pluralDisplayName: "sourceShotlist",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCharacterUsesStyle = defineLink({
  apiName: "characterUsesStyle",
  one: {
    object: objMangakaCharacter,
    metadata: {
      apiName: "appliedStyles",
      displayName: "appliedStyles",
      pluralDisplayName: "appliedStyles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMangakaStyleProfile,
    metadata: {
      apiName: "usedByCharacters",
      displayName: "usedByCharacters",
      pluralDisplayName: "usedByCharacters",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecipeLedgerCoversEpisode = defineLink({
  apiName: "recipeLedgerCoversEpisode",
  one: {
    object: objMangakaRecipeLedger,
    metadata: {
      apiName: "coveredEpisodes",
      displayName: "coveredEpisodes",
      pluralDisplayName: "coveredEpisodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMangakaEpisode,
    metadata: {
      apiName: "sourceRecipes",
      displayName: "sourceRecipes",
      pluralDisplayName: "sourceRecipes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCharacterRef = defineCreateObjectAction({
  objectType: objMangakaCharacter,
  apiName: "register-character-ref",
  displayName: "Register Character Reference",
  description: "Attach a new reference artwork file to an existing character record and mark it as annexed if binary.",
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

export const actionPromoteEpisodeDraft = defineCreateObjectAction({
  objectType: objMangakaEpisode,
  apiName: "promote-episode-draft",
  displayName: "Promote Episode Draft",
  description: "Transition an episode from draft status to finalized, triggering shotlist validation checks.",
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

export const actionApproveTranslation = defineCreateObjectAction({
  objectType: objMangakaTranslation,
  apiName: "approve-translation",
  displayName: "Approve Translation",
  description: "Mark a translation edition as human-reviewed and approved for publication.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetLanguage: reqStr(),
    translationPath: reqStr(),
    translatorName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateStyleProfile = defineCreateObjectAction({
  objectType: objMangakaStyleProfile,
  apiName: "activate-style-profile",
  displayName: "Activate Style Profile",
  description: "Set a style profile as active for new episode production, deactivating the previous active profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    styleName: reqStr(),
    styleCategory: reqStr(),
    registryPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogRecipeExecution = defineCreateObjectAction({
  objectType: objMangakaRecipeLedger,
  apiName: "log-recipe-execution",
  displayName: "Log Recipe Execution",
  description: "Append a new execution record to the recipe ledger with timestamp and target episode reference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recipeName: reqStr(),
    recipeType: reqStr(),
    ledgerPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
