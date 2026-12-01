# Versioning policy

DesignDocument `1.5.0` adds `benefit-proof` and a bounded `benefit-list` layer
with one to three title/description items. Schemas `1.0.0`–`1.4.0` retain their
original accepted shapes. `benefit-proof@1.0.0` owns the new composition;
authoring metadata `1.6.0` publishes its collection fields. Existing template,
renderer, procedural and manifest versions remain unchanged. New factory/App
drafts now default to `1.6.0`; persisted documents retain their pinned versions.
See [the template contract and proofs](benefit-proof-template.md).

The npm package follows semantic versioning. Before package `1.0.0`, minor
versions may contain public-API changes, but changesets and release notes must
state them explicitly.

Independent embedded versions protect reproducibility:

- design schema: bump major/minor/patch according to contract compatibility
- scene schema: bump when accepted `SceneDocument` data or its meaning changes
- template: bump whenever required rules or pixels change
- procedural algorithm: bump whenever pixels change for identical inputs
- renderer: bump for SVG serialization, geometry, typography, or rasterizer
  behavior changes
- manifest: bump when provenance fields or meanings change
- scene manifest: bump when Scene Kernel provenance fields or meanings change

Old document/template combinations must fail explicitly when unsupported; never
silently migrate during render. Migration belongs in an explicit pure utility
that produces a new reviewed document.

Public exports from the package root and the documented `./schema`, `./browser`,
and `./scene` subpaths are intentional. Internal file paths are not public API.
The `./schema` subpath is for applications that need the semantic-design runtime
schema and JSON Schema export. The `./scene` subpath is the expert Scene Kernel;
it does not make renderer internals public.

Core `0.8.0` adds that expert subpath as a new public capability. Scene document,
Scene Kernel, and scene manifest versions start at `1.0.0`; the subpath exposes
one deep `renderScene` lifecycle over a strict closed scene: nested groups,
closed transforms and clips, explicit-route connectors with validated semantic
endpoints, semantic reading order, and Core-laid-out `outline` or
`outline-with-selectable-text`. SVG and PNG results carry a scene manifest and
fingerprint. Adding the entry point is a package minor release.

The shared renderer advances from `0.4.0` to `0.5.0` for the new geometry and
serialization surface. Existing `DesignDocument` validation, template choices,
SVG bytes, and PNG bytes remain unchanged. Their fingerprints and manifest bytes
intentionally change because renderer identity is part of both contracts;
manifest schema `1.2.0` does not change. Glyphkiln App does not accept Scene
documents. A later semantic `@glyphkiln/book` compiler is a separate package and
release decision.

After the initial Scene Kernel release, accepted scene shape or field meaning is
owned by the scene schema version. Changes to geometry, text layout,
serialization, or raster output require renderer-version review and deliberate
pixel baselines. Changes to recorded Scene provenance require a scene-manifest
version review. A package bump never substitutes for those embedded versions.

Core `0.9.0` adds the independent `SCENE_EVIDENCE_VERSION = "1.0.0"`
measurement contract, opt-in reading-order coverage warnings, offline Scene
CLI commands, and isolated Scene rendering. No accepted SceneDocument `1.0.0`
pixel path, Scene Kernel version, renderer identity, or Scene manifest schema
changes. Existing default SVG/PNG bytes and fingerprints stay exact. Opting in
can add warnings to the manifest's existing quality-issues field without
changing the pixel fingerprint.

Core `0.9.1` adds default `SCENE_TEXT_OCCLUDED` Scene warnings for
later opaque images and solid rectangles over measured text. The diagnostic
changes the existing `qualityIssues` array in results and scene manifests;
SVG/PNG bytes, render fingerprints, SceneDocument `1.0.0`, Scene Kernel `1.0.0`,
renderer `0.5.0`, and Scene manifest `1.0.0` remain unchanged. An explicit
`intentionalTextOverlayIds` render option suppresses deliberate overlays.

Text-layout acceptance has the independent
`TEXT_LAYOUT_DIAGNOSTICS_VERSION`. Package `0.3.0` adds
`unicode-17.0.0/ltr-horizontal-v1` without changing design schema `1.0.0`,
manifest `1.1.0`, template or procedural versions, or renderer `0.2.0`.
Accepted documents retain identical output bytes and fingerprints; rejected
documents produce no output or manifest.

Typography algorithm `2.0.0` is the first explicit shared wrapping-policy
version. It introduces pinned Thai segmentation and balanced Thai lines.
Renderer `0.3.0` owns the pixel change, design schema `1.2.0` owns the optional
`keepTogether` text-layer field, and manifest `1.2.0` records the full policy.
The policy is also included in fingerprint renderer configuration. Legacy
schemas remain readable and keep their original field surface.

Typography algorithm `2.0.1`, first released in Core `0.5.0`, measures tracking
from shaped glyphs; the rest of the `2.0.0` policy is unchanged.

Design schema `1.3.0` adds the `tiktok-photo-carousel` format without changing
the renderer or manifest contracts. Template `tiktok-carousel-slide@1.0.3`
owns the first 3:4 organic-photo composition. Versions `1.0.1` and `1.0.2` retain
their exact 9:16 `tiktok-carousel` pixels and remain available for saved ad
documents.

Template `tiktok-carousel-slide@1.0.4` raises organic headline leading to `1.08`,
uses content-responsive type-field heights, makes eyebrow/footer chrome truly
optional, and adds deterministic Core-owned pattern rails when a procedural
layer is present. The template version owns the deliberate pixel changes;
schema `1.4.0`, renderer `0.4.0`, manifest `1.2.0`, and existing procedural
algorithm versions remain unchanged. Version `1.0.3` stays exactly renderable.
Authoring metadata `1.2.0` publishes the new rules and campaign-family metadata
`1.2.0` selects `1.0.4` for new organic carousel work.

Design schema `1.4.0` adds bounded brand typography roles plus focal-point and
closed treatment fields for image layers. `image-led-campaign@1.0.0` owns the
first adaptive image-led composition. Renderer `0.4.0` owns scaled role
tracking, focal clipping, and pinned focal/treatment/contrast configuration.
Legacy SVG and PNG bytes remain exact; their renderer identity and fingerprints
deliberately change. Manifest `1.2.0` remains unchanged.

Template `image-led-campaign@1.0.1` corrects the compact logo geometry by sizing
the contained box from the admitted raster aspect ratio and anchoring it to the
safe-area column. The change is template-owned: renderer `0.4.0`, schema
`1.4.0`, and manifest `1.2.0` remain unchanged. Version `1.0.0` stays available
with its exact fixed-slot pixels. Authoring metadata `1.0.1` publishes both
versions, while campaign-family metadata `1.1.1` selects `1.0.1`.

Campaign-family metadata `1.0.0` identifies exact template members, compatible
formats, semantic roles, closed composition variants, and safe-area behavior.
Campaign seed derivation `sha256/canonical-scope-v1` separates a shared
art-direction stream from exact canvas streams. These App-coordination
contracts do not change documents, pixels, fingerprints, renderer identity,
templates, or manifests.

Campaign-family metadata `1.1.0` adds the existing
`tiktok-carousel-slide@1.0.3` template and `tiktok-photo-carousel` format to the
image-led family. Family members carry their own semantic roles, safe-area
guidance, and closed composition variant, so the carousel retains its
authoritative typography-first `organic-photo-editorial` contract rather than
inheriting image and logo requirements. Repeated carousel canvas keys remain
separate seed streams. No template, renderer, manifest, fingerprint, SVG, or
PNG behavior changes.

Authoring metadata `1.0.0` describes every supported exact template version as
browser-safe static data. Actionable issue metadata `1.0.0` supplies a bounded
designer-action vocabulary, candidate validation `1.0.0` preserves supplied
order while returning normalized documents and canonical JSON only for strict
schema/template/document-quality successes, and quality-to-action mapping
`1.0.0` converts bounded proof issues to fixed guidance without copying runtime
messages or details. These contracts do not change the design schema,
templates, renderer, procedural algorithms, manifest, fingerprints, SVG, or
PNG output.

Authoring metadata `1.1.0` adds explicitly advisory character ranges without
changing schema bounds or candidate validity. Delivery-profile metadata `1.0.0`
separates Instagram native/API and TikTok native/API/ad publishing paths with
portable dated sources and evidence levels. Carousel sequence review `1.0.0`
and delivery sidecars `1.0.0` add non-pixel coordination, accessibility, and
claim-source records. Render evidence `1.1.0` adds the exact fitted `fontSize`
for delivered-size proofing. None of these contracts changes template geometry,
renderer identity, manifests, fingerprints, SVG, or PNG bytes.

Authoring metadata `1.2.0` publishes the exact `tiktok-carousel-slide@1.0.4`
contract and its leading, optional-chrome, and purposeful-pattern guidance.
Campaign-family metadata `1.2.0` selects that template for new organic carousel
canvases. These metadata bumps identify the template-owned pixel change; they do
not alter saved documents or renderer behavior.

The App BriefInterpreter response contract and validator start at `1.0.0`.
They define a strict three-or-four-proposal envelope, bounded suggestion
rationales, stable response issues, Core candidate evaluation, and
proposal-only authority. They do not configure or call a model and do not
authorize workspace resources, persistence, rendering, export, or publication.

The App authoring lock contract and validator start at `1.0.0`. Six closed lock
IDs compare fixed projections of two Core-normalized documents and return only
bounded actionable issues. This App coordination contract has no effect on the
design schema, templates, renderer, procedural algorithms, manifest,
fingerprints, SVG, PNG, or legacy validation/render behavior.

Color-normalization policy `canonical-srgb-png-v1` pins the accepted byte,
profile, orientation, color-runtime, and canonical PNG encoding behavior. It is
an explicit pre-document utility, not part of rendering. Its source and output
hashes identify different immutable resources. Adding the utility does not
change the design schema, templates, renderer, procedural algorithms, manifest,
fingerprints, SVG, PNG render output, or legacy validation behavior. The first
implementation pins `@kittl/little-cms@1.0.3`, Glyphkiln raw-WASM adapter `v1`,
pngjs `7.0.0`, and jpeg-js `0.4.4`; it supports embedded RGB and grayscale ICC
profiles and rejects CMYK/other spaces with a stable error.

## Reference-led editorial templates

`image-led-campaign@1.1.0` adds separated image and copy regions, with columns
for landscape/square and a stacked portrait. `tiktok-carousel-slide@1.1.0`
adds optional focal imagery and separate captions/actions. Its image-free path
preserves the exact `1.0.4` pixels. Both versions retain older exact versions.
No renderer, schema, manifest, or procedural version changes are needed.

Authoring and campaign-family metadata `1.3.0` select these versions for new
manual work and retain historical family members for exact seed derivation.
Carousel sequence review `1.3.0` recognizes image/type alternation from visible
content and distinguishes the new split campaign from historical overlays.
Delivery sidecars remain `1.2.0`. See [the research mapping](reference-led-refinement.md).

Template versions `image-led-campaign@1.1.1` and
`tiktok-carousel-slide@1.1.1` refine the reviewed image proportions and
landscape/portrait type scale. The image-free carousel now shares the image
slide's header and action geometry. Exact `1.1.0` behavior remains registered.
Authoring, campaign-family metadata, and carousel sequence review advance to
`1.4.0`; new drafts select `1.1.1`. No shared renderer, schema, procedural,
manifest, sidecar, or database version changes accompany these compositions.

`product-announcement@1.2.0` owns the product-and-offer static-ad composition:
contained imagery, optional logo and offer terms, simultaneous eyebrow/badge,
filled CTA, landscape columns and stacked square/portrait geometry. Exact
`1.1.1` remains registered. Authoring metadata advances to `1.5.0` and new
manual product drafts select `1.2.0`. Shared renderer, design schema, manifest,
procedural algorithms, campaign-family metadata, and database stay unchanged.

The completed [static-ad starter set](static-ad-starter-set.md) introduces four new templates at 1.0.0, DesignDocument 1.6.0 and authoring metadata 1.7.0. Existing template pixels and shared renderer/manifest versions remain unchanged.

## Editorial fill templates and advisory craft review

[`quote-card@1.2.0` and `statistic-card@1.2.0`](editorial-fill-templates.md)
are opt-in exact versions that fit copy to its field. Exact `1.1.0` remains
registered and stays the App default, and saved `1.1.0` documents render
byte-identically. Authoring metadata advances to `1.8.0` to publish both
contracts. Shared renderer, design schema, manifest, procedural algorithms and
database stay unchanged.

Advisory craft review starts at policy `craft-review 1.1.0`. Its findings and
thresholds are versioned by that policy alone: they never block rendering and
never enter manifests, fingerprints, render evidence, SVG or PNG bytes, so a
policy change needs no renderer or template version change.

## Type and color craft controls

DesignDocument `1.7.0` adds the B2 craft controls (emphasis, OpenType settings,
decoration jobs, subject regions, local scrims, brand color roles with an
accent budget). Schemas `1.0.0`–`1.6.0` keep their accepted shapes, and
`DESIGN_DOCUMENT_VERSION` is now `1.7.0`. The new pixels are owned by three new
template versions: `quote-card@1.3.0`, `statistic-card@1.3.0` and
`image-led-campaign@1.2.0`. Each pins `emphasis-runs@1.0.0`,
`opentype-settings@1.0.0`, `size-setting@1.0.0`, `color-roles@1.0.0`,
`accent-coverage-grid@1.0.0` and (campaign only) `local-copy-scrim-v1`, so
changing one of these policies needs a new template version. Renderer `0.5.0`,
the procedural algorithms, `image-treatment-v1`, the typography algorithm and
manifest `1.2.0` are unchanged. Every existing SVG, PNG and fingerprint stays
exact. The optional `glyphRun` provenance on path elements does not serialize.
Authoring metadata `1.8.0` publishes the three versions and lists `1.7.0` as
compatible with existing templates. App template defaults are unchanged. See
[Type and color craft controls](type-and-color-craft.md).

## Typography M1 (renderer 0.6.0)

DesignDocument `1.8.0` adds the M1 font model: text layers gain `axes`,
`namedInstance`, `opticalSizing` and `opsz`; brand typography roles gain the
same fields plus an ordered `fallback` stack and per-script `scriptFaces`.
SceneDocument `1.1.0` adds the same model to scene text. The new pixels are
owned by renderer `0.6.0` and three new template versions,
`quote-card@1.4.0`, `statistic-card@1.4.0` and `image-led-campaign@1.3.0`.
Each pins the HarfBuzz shaper (`harfbuzzjs@1.6.4/harfbuzz@15.0.0`) plus
`script-runs@1.0.0`, `cluster-tracking@1.0.0`, `font-variation@1.0.0`,
`optical-size-auto@1.0.0` and `script-matching@1.0.0`.

Manifest `1.3.0` and Scene manifest `1.1.0` record font identity v2 and the
shaper. Scene `1.1.0` sets all its text on the M1 typography.

This milestone departs from the renderer `0.5.0` precedent. The renderer
identity is now chosen by the render path. Renders on legacy typography
(every older template version and Scene `1.0.0`) are byte-identical to
renderer `0.5.0`, so they keep recording renderer `0.5.0`, manifest `1.2.0`
and Scene manifest `1.0.0`. Their SVG, PNG, manifest and fingerprint bytes
stay exact, and no reproduction record changes. The exported
`RENDERER_VERSION` and `MANIFEST_VERSION` name the newest identities, and
`LEGACY_RENDERER_VERSION` and `LEGACY_MANIFEST_VERSION` name the retained
ones. Authoring metadata `1.9.0` publishes the three versions and lists
`1.8.0` as compatible with existing templates. App template choices are unchanged; new App drafts follow `DESIGN_DOCUMENT_VERSION` and are created as `1.8.0`, as they moved to `1.7.0` with B2, on the same legacy template versions and pixels.
See [Typography M1](typography-m1.md).
