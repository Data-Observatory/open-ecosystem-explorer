# Known issues

Each item below is a GitHub issue (the number is next to the heading); the issues are the place to discuss and close them, and this file keeps the text and the context. Status checks marked "observed" were made on 2026-11-13 with a plain `curl` and a browser-like user agent, from one network; a 403 or 429 there does not by itself prove a page is gone.

Labels: `sources`, `content`, `unverified`, `modelling`, `i18n`, `deferred`.

Contents

1. Dead or blocked sources to re-verify
2. Unverified wording
3. Modelling debts
4. Deferred work
5. Further known items from `CHANGELOG.md` and `specs.md`

---

## 1. Dead or blocked sources to re-verify

### 1.1 Replace the dead COAR roadmap URL in `opendoar.yaml`

Issue: #6

Labels: `sources`, `content`

`src/content/entities/opendoar.yaml` cites, as its second source and as the basis of the `member-of` COAR edge note ("COAR and Jisc released a joint roadmap for OpenDOAR's transition..."):

`https://coar-repositories.org/news-updates/new-roadmap-lays-out-path-for-opendoar-as-an-international-community-driven-repository-directory/`

Observed: HTTP 404 on 2026-11-13. The COAR site has since reorganised (current top-level pages are `/news-updates/`, `/what-we-do/`, `/tools-and-resources/`, `/about-coar/`; OpenDOAR now appears as the "COAR International Repository Directory" under `/tools-and-resources/coar-international-repository-directory/`).

To do:
- Find the current URL of the roadmap announcement (or an archived copy, citing the original as well) and re-check that it supports "joint COAR and Jisc roadmap" and "international, community-governed".
- Check whether OpenDOAR's `operated-by: jisc` edge and the entity `note` ("being separated out of the merged Sherpa services as of 2026") are still accurate now that the directory is presented under COAR.
- Update `accessed` dates and `lastReviewed`.

### 1.2 `v2.sherpa.ac.uk/opendoar` returns 403 to bots

Issue: #7

Status (2026-12-31): resolved. OpenDOAR has its own site, `opendoar.ac.uk`, which answers scripts; the entity url and sources point there. The COAR relation was removed: the roadmap page is gone and COAR now runs its own directory.

Labels: `sources`

`opendoar.yaml` uses `https://v2.sherpa.ac.uk/opendoar/` as both its entity `url` and a source. Observed: HTTP 403 to automated requests on 2026-11-13. The claims it supports were checked by hand on 2026-09-04 only.

To do: re-verify in a browser and record which claim each page supports; consider whether the canonical URL should move to the COAR directory page if the Sherpa host is retired.

### 1.3 ror.org returned 429 to the fetcher

Issue: #8

Status (2026-12-31): resolved. `ror.org` still refuses scripts, so the claims were read in the public repository of ROR's website (`ror-community/ror-site`), which the entry now cites.

Labels: `sources`, `unverified`

`https://ror.org/about/` and `https://ror.org/about/faqs/` are cited by `ror.yaml` (three `operated-by` edges with `verified.url: https://ror.org/about/`, and a FAQ source). Observed: HTTP 429 on 2026-11-13, so the pages could not be re-read in the last pass. In practice the ROR claims currently rest on the `ror-community/ror-schema` repository and the DataCite metadata schema documentation (used for the `related-to: metadata` edge).

To do: re-read `ror.org/about` in a browser or after rate limits lift and confirm: DataCite, Crossref and California Digital Library as operating partners; Crossref handling financial administration; SCOSS funding; CC0 data. Update `verified.date` on those edges.

### 1.4 `web.archive.org` snapshot used as the `sherpa-romeo` entity URL

Issue: #9

Status (2026-12-31): resolved. The url is Jisc's own statement of the merge; the launch date comes from Jisc's announcement as carried by UKSG.

Labels: `sources`, `content`

`src/content/entities/sherpa-romeo.yaml` has `url: https://web.archive.org/web/20241101000000*/v2.sherpa.ac.uk/romeo/`. That is a wildcard Wayback calendar URL, not a snapshot of the page, and it points at an archive rather than the entity. The only source cited is `https://openpolicyfinder.jisc.ac.uk/` (observed 200).

To do: replace with a dated Wayback snapshot of the last live Sherpa Romeo page (or a Jisc statement of the 4 Nov 2024 merge) and keep the Open Policy Finder source for the merge date.

### 1.5 Figshare `operated-by` cites a Digital Science portfolio page that no longer works

Issue: #10

Labels: `sources`, `content`

`src/content/entities/figshare.yaml`: the `operated-by: digital-science` edge ("Operated directly by Digital Science as one of its portfolio brands") has `verified.url: https://www.digital-science.com/portfolio/`. The page was reported dead; today a plain `curl` got HTTP 403 (may be bot blocking or a removed page, not distinguished). The only entity source is `https://knowledge.figshare.com/` (also 403 to `curl`).

To do: find a first-party statement that Figshare is operated by Digital Science (for example the Digital Science brand pages or a Figshare "about" page) and update `verified.url`. specs.md Appendix A.4 records the ownership as confirmed using a Digital Science press release (`https://www.digital-science.com/press-releases/digital-science-appoints-stephen-leicht-as-ceo/`, already cited by `dimensions.yaml`); check whether it names Figshare, or find a page that does.

### 1.6 Dimensions `operated-by` now rests on Wikipedia only

Issue: #11

Status (2026-12-31): resolved. The edge cites the Digital Science product page.

Labels: `sources`, `content`

`src/content/entities/dimensions.yaml`: `operated-by: digital-science` has `verified.url: https://en.wikipedia.org/wiki/Dimensions_(database)` and the note records that the former Digital Science portfolio page was unreachable. A governance edge (I32) should cite a primary source.

To do: cite a first-party source (for example dimensions.ai, which presents Dimensions as a Digital Science solution and is already in the entity sources, or a Digital Science page) as `verified.url`.

### 1.7 Membership edges to check by hand (Jisc, Oxford, Lyrasis, CDL)

Issue: #12

Status (2026-12-31): resolved. All five listings were read (CoARA, COAR, W3C and the DataCite API) and carry a `verified` record.

Labels: `sources`, `unverified`

The sites behind these memberships block scripted requests, so they could not be re-read automatically and need a manual check in a browser:
- `jisc.yaml`: `member-of` CoARA (`https://www.coara.org/coalition/membership/`) and COAR (`https://coar-repositories.org/members/`).
- `university-of-oxford.yaml`: `member-of` W3C (`https://www.w3.org/membership/list/`).
- `lyrasis.yaml` and `california-digital-library.yaml`: `member-of` DataCite, which rest on DataCite's provider API and a Wikidata statement and have no `verified` record.

To do: confirm each listing, then set or refresh `verified.date` and `verified.url`.

---

## 2. Unverified wording

### 2.1 LA Referencia: "eleven countries plus Spain" and "more than five million records"

Issue: #13

Labels: `unverified`, `content`, `i18n`

Resolved on 2026-12-31. `lareferencia.info` names nine active members (Argentina, Brazil, Chile, Costa Rica, Ecuador, Spain, Panama, Peru, Uruguay); the facts, the prose and the Latin America story now say so. The record count is the one its own catalogue shows, with its date.

### 2.2 Digital Commons "sits alongside Pure and Interfolio under the same parent"

Issue: #14

Labels: `unverified`, `content`

Resolved on 2026-12-31. Elsevier's own product pages for Pure and Interfolio are cited, and the sentence says only that both are Elsevier products.

### 2.3 Zenodo CoreTrustSeal status

Issue: #15

Labels: `unverified`, `content`

Resolved on 2026-12-31. Zenodo is neither in the register of current certificates (`amt.coretrustseal.org/certificates`) nor in the archive of past ones (`dataverse.nl/dataverse/coretrustseal`, 353 datasets). The graph makes no claim, and the entity `note` records the check. The register's page needs JavaScript: read it in a browser.

### 2.4 arXiv as an early OAI-PMH implementer

Issue: #16

Labels: `unverified`

Resolved on 2026-12-31. The edge cites arXiv's OAI-PMH page and Warner (2001), `arXiv:cs/0101027`: arXiv took part in the Open Archives Initiative from 1999 and complied with the Santa Fe Convention in February 2000. The claim that the protocol grew out of arXiv's harvesting needs has no source and is dropped.

### 2.5 RedCLARA and LA Referencia arrangement

Issue: #17

Labels: `unverified`, `content`

Resolved on 2026-12-31. LA Referencia's page of alliances describes the Cooperation and Management Agreement signed on 4 December 2018 (administrative, financial and technological support, and legal representation). `operated-by` stays, with that source.

### 2.6 IS4OA / DOAJ transition status

Issue: #18

Labels: `unverified`

`doaj.yaml` has an `operated-by: is4oa` edge with `until: "2026"`. The end of the transition is still not announced.

Checked on 2026-12-31: `https://doaj.org/about/` still says IS4OA "will continue to operate until mid-2026"; neither the DOAJ blog nor `is4oa.org` has a completion notice; the UK company register (no. 08307499) shows the company as active, with a confirmation statement of 26 November 2026; its accounts to 30 November 2025 still describe it as operating DOAJ. Read in a browser the same day, `is4oa.org` still calls itself the parent holding company for DOAJ.

To do: when DOAJ or the register gives an end date, set `until` to it (`YYYY-MM`) and update the status of `is4oa.yaml`.

---

## 3. Modelling debts

### 3.2 Crossref and DataCite as CoARA members

Issue: #20

Labels: `modelling`, `unverified`

Resolved on 2026-12-31. Neither is listed among the 998 signatories of the Agreement published on `coara.org`, nor on the coalition's membership page (both read in full; OpenAIRE is in both). No edge is added.

### 3.5 ORCID-CRIS and ROR-CRIS edges are unsourced

Issue: #23

Status (2026-12-31): partly resolved. All five have a sourced `depends-on: orcid`; Pure, Esploro and Symplectic Elements also have `depends-on: ror`. No first-party page on ROR support was found for Converis or Interfolio; a second search on the same day, including Interfolio's help site and ROR's posts on Clarivate, found none either.

Labels: `modelling`, `sources`

None of the five CRIS entities (`pure`, `converis`, `esploro`, `symplectic-elements`, `interfolio`) has a relation to `orcid` or `ror`, although CRIS products are widely documented to support both. The edges are left out only because no source has been checked.

To do: find first-party documentation for each product (for example ORCID member listings or vendor pages), then add `interoperates-with` or `depends-on` edges with `sources`.

### 3.6 ILDA dropped from the scope expansion

Issue: #24

Labels: `modelling`, `unverified`

Resolved on 2026-12-31. ILDA is now an entity. Its own page gives the legal form (international civil association registered in Uruguay) and `globaldatabarometer.org` names it as a host of the Global Data Barometer. The founding year is still not stated clearly, so `since` is left out. The Carpentries stays out (training, not infrastructure).

---

## 4. Deferred work

### 4.1 Fault-line analyses ("Líneas de falla")

Issue: #26

Labels: `deferred`

Decided 2026-11-12 (`specs.md` section 12, Q12, partly open): the critical views `vertical-integration`, `cost-of-exit`, `open-content-closed-governance` and `index-coverage` stay out of the newcomer path: they are not linked from the home page or the map, only from the Preguntas page (`/{loc}/views/`), under the guided stories. To be revisited once the concept layer and glossary have been in use, as an expert-mode section of the map.

Queries re-checked against the graph on 2026-12-31: all four resolve. `open-content-closed-governance` returns one entry (Figshare), `index-coverage` seven indexes, `vertical-integration` twelve `owned-by` relations, `cost-of-exit` its six curated entries. `vertical-integration` says Elsevier, Clarivate and Digital Science each own an index, an institutional system and a repository. For Clarivate the repository is part of Esploro, which stays typed `cris`: its product page says "Esploro includes an institutional repository" (read 2026-12-31). The view now says so and cites that page.

To do: decide whether the views also get an expert-mode link on the map.

---

## 5. Further known items from `CHANGELOG.md` and `specs.md`

### 5.1 Open smaller items

Issues: re3data licence #27, CERIF #28, Converis #29. The other bullets are notes, not tasks.

Labels: `unverified`, `content`, `deferred`

- **re3data licence.** Resolved 2026-12-31: no public code or licence was found on re3data.org, so the claim that the codebase is open source was removed.
- **CERIF status.** Resolved 2026-12-31: CERIF-Core is still not approved as the official standard, and euroCRIS says the classic model is not being further developed (README of `EuroCRIS/CERIF-DataModel`).
- **Converis end of life.** specs.md A.4: no announcement was found, so none is recorded; commentary on a Converis/Esploro merger is not modelled. Searched again on 2026-12-31 with the same result. Read in a browser that day, Clarivate's English address for Converis redirects to a general page that does not name the product, while the Korean product page still presents it. That is not an announcement, so the entry stays `active`; the owner can ask Clarivate.
- **OpenDOAR operator.** Resolved 2026-12-31: `opendoar.ac.uk` is a Jisc site. It says the service is under review, with an update due in January 2027.
- **Deployment.** specs.md Q7: live at `oee.dataobservatory.net` (AWS, 2026-11-14), the deploy workflow deploys every green change on `main`, with no manual approval (`infra/README.md`). Per-PR previews and the weekly link check are not built (see the issue tracker).
- **`REQUIRE_FULL_I18N`.** Off by default (`src/lib/invariants/config.ts`); a missing locale prose file is one aggregated warning rather than an error.
- **Layout generation.** The committed `src/generated/graph-layout.json` must be regenerated (`npm run layout:generate`) after any edge or entity change; `npm run layout:check` fails when it is stale. As of the "label separation always converges" fix the overlap guarantee no longer depends on the particular edge set.
