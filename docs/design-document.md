# Design-document specification

`DesignDocument` is strict, JSON-compatible, and currently versioned at
`1.7.0`. Schemas `1.0.0`–`1.6.0` remain readable. The
[`benefit-list` layer](benefit-proof-template.md) contains one to three ordered
title/description items for `benefit-proof@1.0.0`. The organic
TikTok photo-carousel format requires `1.3.0`; preserved 9:16 carousel documents
remain valid in `1.1.0` and newer. Unknown properties are rejected at
every structural object. The Zod schema provides TypeScript
inference, discriminated unions, actionable paths, and draft 2020-12 JSON Schema
through `getDesignDocumentJsonSchema()`.

Top-level fields:

- `schemaVersion`, `id`, `seed`, and `mode`
- exact `template.id` and semantic `template.version`
- a format registry ID
- immutable `brand` snapshot
- asset and font declarations
- semantic `layers`
- optional JSON `metadata` that cannot affect rendering

Brand snapshots contain a stable ID/version, core palette, light and dark
themes, explicit font families, spacing, radii, visual density, procedural
preferences, normalized safe-area insets, and prohibited colors/styles. The
snapshot is embedded so an old document does not change when a mutable brand kit
in an application is edited.

All declared controls have explicit versioned behavior: the theme surface owns
procedural quiet regions, spacing controls decorative radii, visual density
scales procedural density, monospace typography is used for compact CTA/trend
copy, badge labels render inside their supporting shape, non-preferred
procedural styles warn, and prohibited colors and template/procedural styles
block rendering.

Schema `1.2.0` text layers may declare a bounded `keepTogether` phrase list.
Matched phrases lose internal line-break opportunities without introducing
markup or layout code. Earlier schema versions reject the field. See
[Typography wrapping](typography-wrapping.md).

Schema `1.4.0` adds optional `display`, `body`, and `label` typography roles.
Each role has an exact family and weight plus bounded line height and tracking;
the selected template decides which semantic layer consumes a role. It also
adds normalized image `focalPoint` and the closed `none`, `dark-scrim`, and
`light-scrim` treatment IDs. Earlier schemas reject these fields.

Schema `1.8.0` adds the M1 font model: text layers may set `axes`,
`namedInstance`, `opticalSizing` and `opsz`, and roles may also set an ordered
`fallback` stack and `scriptFaces` (`latn`, `thai`), each with a `scale` and
`baselineShift`. Only template versions with the `fontModel` capability
implement the layer fields, and only template versions on the M1 typography
read the role fields; elsewhere both fail with `TEMPLATE_FEATURE_UNSUPPORTED`
rather than being ignored. The runtime refinement `FONT_AXES_LIMIT` caps
`axes` at eight tags, which JSON Schema alone does not enforce. See
[Typography M1](typography-m1.md).

Schema `1.8.0` also carries the M3 line-breaking fields. A document `lexicon`
and a brand `typography.lexicon` each hold up to 100 Thai words (Thai letters,
vowels and marks only, NFC, at most 40 code units, unique) that the hybrid Thai
segmenter never splits. A text layer's `keepTogether` may be the phrase list or
an object `{ "phrases": [...], "preferBreakAfter": [...] }`; a line break is
preferred right after each `preferBreakAfter` phrase. Only template versions on
the M3 typography read `lexicon` and `preferBreakAfter`; other versions keep the
`phrases` and ignore the rest. 1.8.0 was not yet released when these fields
were added, so no new schema version was needed (owner decision, 5 November
2026).

## Layer union

| Type                                     | Role                                                   |
| ---------------------------------------- | ------------------------------------------------------ |
| `background`                             | Optional solid canvas override                         |
| `procedural-decoration`                  | Versioned procedural style and normalized quiet region |
| `headline`, `subtitle`, `eyebrow`, `cta` | Primary composition copy                               |
| `logo`, `product-screenshot`, `image`    | Reference a declared resolved raster asset             |
| `icon`                                   | One of a bounded built-in icon ID set                  |
| `badge`, `shape`                         | Constrained supporting visual                          |
| `statistic`, `chart`                     | Structured business data                               |
| `footer`, `attribution`                  | Supporting source or author copy                       |

Templates explicitly declare which semantic layers they implement:

| Template                | Accepted visible layers                                                                                                                  |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `product-announcement`  | `background`, `procedural-decoration`, `eyebrow`, `badge`, `headline`, `subtitle`, `cta`, `product-screenshot`, `logo`, `footer` (1.2.0) |
| `statistic-card`        | `background`, `procedural-decoration`, `headline`, `statistic`                                                                           |
| `quote-card`            | `background`, `procedural-decoration`, `headline`, `attribution`                                                                         |
| `article-cover`         | `background`, `procedural-decoration`, `eyebrow`, `headline`, `attribution`                                                              |
| `tiktok-carousel-slide` | `background`, `procedural-decoration`, `badge`, `eyebrow`, `headline`, `subtitle` or `statistic`, `cta`, `footer`                        |
| `image-led-campaign`    | `background`, `image`, `logo`, `eyebrow`, `headline`, `subtitle`, `cta`                                                                  |

A template accepts at most one visible layer of each type. Unsupported,
duplicate, or mutually exclusive visible layers are error-level quality issues
and block rendering; they are never silently ignored. The larger schema union
allows future versioned templates to adopt additional semantics without adding
freeform code or layout instructions.

All supported versions deliberately do not expose arbitrary
coordinates, CSS, markup, expressions, or scripts. That constraint keeps composition quality
predictable and prevents a document from becoming a programming language.

String lengths, collection sizes, normalized values, dimensions, colors,
hashes, identifiers, semantic versions, metadata depth, and encoded input size
are bounded. Layer and asset IDs must be unique. A schema-valid document can
still fail template or quality rules, such as a missing required semantic layer
or insufficient contrast. See [Resource limits](resource-limits.md).

Text remains data. `inspectDesignDocument` reports pinned Unicode text-layout
diagnostics for every rendered semantic text field, including hidden layers.
Unsupported visible bidi or vertical-primary copy blocks rendering before
resource resolution; `validateDesignDocument` remains structural. See
[Text-layout diagnostics](text-layout-diagnostics.md).

Standard JSON Schema cannot express uniqueness by an object property portably.
`DESIGN_DOCUMENT_RUNTIME_REFINEMENTS` publishes the exact uniqueness and quiet
region sum rules that `validateDesignDocument` applies after draft 2020-12
validation.

Product announcement 1.2.0 permits eyebrow and badge together and requires contain
fitting for product images and logos. Version 1.1.1 retains its original mutually
exclusive eyebrow/badge contract and does not support logo or footer. See the
[product-and-offer guide](product-offer-template.md).

Schema 1.6.0 adds the four remaining static-ad IDs and strict `comparison-table` and `problem-solution` layers. See [field contracts](static-ad-starter-set.md). The 1.5.0 branch remains closed and unchanged.

Schema 1.7.0 adds closed craft controls: text-layer `emphasis` and `openType`,
a procedural-decoration `job`, an image `subjectRegion`, the
`local-dark-scrim` and `local-light-scrim` treatments, and brand `colorRoles`
with an `accentAreaBudget`. Earlier schemas reject every one of these fields.
Template versions that do not implement a field fail with
`TEMPLATE_FEATURE_UNSUPPORTED`. `quote-card@1.3.0`, `statistic-card@1.3.0` and
`image-led-campaign@1.2.0` implement them. Runtime refinements add
`EMPHASIS_PHRASE_IN_TEXT`, `UNIQUE_EMPHASIS_PHRASES` and the subject-region
bounds. See [Type and color craft controls](type-and-color-craft.md).
