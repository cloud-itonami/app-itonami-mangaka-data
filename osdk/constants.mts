export const REPO_FULL_NAME = "cloud-itonami/app-itonami-mangaka-data" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-mangaka-data-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mangakadataontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMangakaData" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mangaka Data Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the GhostHacker manga production pipeline, covering characters, episodes, shotlists, multilingual translations, and style profiles managed via DataLad and git-annex." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mangaka-data-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MangakaCharacter": "entityId",
  "MangakaEpisode": "entityId",
  "MangakaShotlist": "entityId",
  "MangakaStyleProfile": "entityId",
  "MangakaTranslation": "entityId",
  "MangakaRecipeLedger": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-character-ref": {
    "objectType": "MangakaCharacter",
    "primaryKey": "entityId"
  },
  "promote-episode-draft": {
    "objectType": "MangakaEpisode",
    "primaryKey": "entityId"
  },
  "approve-translation": {
    "objectType": "MangakaTranslation",
    "primaryKey": "entityId"
  },
  "activate-style-profile": {
    "objectType": "MangakaStyleProfile",
    "primaryKey": "entityId"
  },
  "log-recipe-execution": {
    "objectType": "MangakaRecipeLedger",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
