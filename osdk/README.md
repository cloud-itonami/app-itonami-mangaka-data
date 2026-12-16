<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-mangaka-data — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-mangaka-data-v1`
- **Display Name**: Mangaka Data Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `mangakaDataOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `mangakaDataOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 65 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MangaCharacter` (PK: `entityId`) — A character entity within the ghosthacker manga series, with design specs, reference art, and narrative arc data.
- `MangaEpisode` (PK: `entityId`) — A single episode of the ghosthacker manga series, containing script, shotlist, and multilingual edition metadata.
- `ShotlistEntry` (PK: `entityId`) — An individual panel or shot specification within an episode shotlist, supporting multiple language versions.
- `CharacterRelation` (PK: `entityId`) — A directed relationship between two manga characters, capturing narrative dynamics and interaction patterns.
- `StyleProfile` (PK: `entityId`) — A registered art style profile used for genre classification and visual consistency validation across episodes.
- `TranslationEdition` (PK: `entityId`) — A localized edition of manga content, tracking language versions and their translation status.
