import type { FormatId } from "../formats/index.js";
import type { DesignLayer, ImageTreatmentId, TemplateId } from "../schema/index.js";
import type { TemplateDefinition } from "../templates/types.js";

import {
  CAROUSEL_COPY_ADVISORY,
  type CarouselCopyAdvisoryRange,
} from "./carousel-copy-policy.js";

export const AUTHORING_CONTRACT_VERSION = "1.9.0" as const;
export const AUTHORING_ISSUE_METADATA_VERSION = "1.0.0" as const;

export const AUTHORING_TEMPLATE_KEYS = Object.freeze([
  "testimonial-evidence@1.0.0",
  "comparison@1.0.0",
  "problem-solution@1.0.0",
  "offer-urgency@1.0.0",

  "benefit-proof@1.0.0",
  "product-announcement@1.1.1",
  "product-announcement@1.2.0",
  "statistic-card@1.1.0",
  "quote-card@1.1.0",
  "statistic-card@1.2.0",
  "quote-card@1.2.0",
  "article-cover@1.1.0",
  "tiktok-carousel-slide@1.0.1",
  "tiktok-carousel-slide@1.0.2",
  "tiktok-carousel-slide@1.0.3",
  "tiktok-carousel-slide@1.0.4",
  "image-led-campaign@1.0.0",
  "image-led-campaign@1.0.1",
  "image-led-campaign@1.1.0",
  "tiktok-carousel-slide@1.1.0",
  "image-led-campaign@1.1.1",
  "tiktok-carousel-slide@1.1.1",
  "quote-card@1.3.0",
  "statistic-card@1.3.0",
  "image-led-campaign@1.2.0",
  "quote-card@1.4.0",
  "statistic-card@1.4.0",
  "image-led-campaign@1.3.0",
  "quote-card@1.5.0",
  "statistic-card@1.5.0",
  "image-led-campaign@1.4.0",
] as const);
export type AuthoringTemplateKey = (typeof AUTHORING_TEMPLATE_KEYS)[number];

type DesignSchemaVersion =
  | "1.0.0"
  | "1.1.0"
  | "1.2.0"
  | "1.3.0"
  | "1.4.0"
  | "1.5.0"
  | "1.6.0"
  | "1.7.0"
  | "1.8.0";
type ContentLayerType = Extract<
  DesignLayer["type"],
  | "eyebrow"
  | "badge"
  | "headline"
  | "subtitle"
  | "statistic"
  | "comparison-table"
  | "problem-solution"
  | "benefit-list"
  | "cta"
  | "footer"
  | "attribution"
>;
type AssetLayerType = Extract<
  DesignLayer["type"],
  "image" | "logo" | "product-screenshot"
>;
type ContentFieldName =
  | "text"
  | "value"
  | "label"
  | "trend"
  | "leftLabel"
  | "rightLabel"
  | "problemLabel"
  | "problemTitle"
  | "problem"
  | "solutionLabel"
  | "solutionTitle"
  | "solution";

export type AuthoringContentField = {
  readonly name: ContentFieldName;
  readonly required: boolean;
  readonly minimumCharacters: number;
  readonly maximumCharacters: number;
  readonly recommendedCharacters?: {
    readonly minimum: number;
    readonly maximum: number;
    readonly evidence: "glyphkiln-advisory";
  };
};

export type AuthoringContentRole = {
  readonly layerType: ContentLayerType;
  readonly required: boolean;
  readonly fields: readonly AuthoringContentField[];
  readonly guidance: string;
  readonly collection?: {
    readonly name: "items" | "rows";
    readonly minimumItems: 1;
    readonly maximumItems: 3;
    readonly fields: readonly {
      readonly name: "title" | "description" | "label" | "left" | "right";
      readonly required: boolean;
      readonly minimumCharacters: number;
      readonly maximumCharacters: number;
    }[];
  };
};

export type AuthoringAssetRole = {
  readonly layerType: AssetLayerType;
  readonly required: boolean;
  readonly acceptedMimeTypes: readonly ("image/png" | "image/jpeg")[];
  readonly supportedFits: readonly ("contain" | "cover")[];
  readonly supportsFocalPoint: boolean;
  readonly supportedTreatments: readonly ImageTreatmentId[];
  readonly guidance: string;
};

export type AuthoringCompositionVariant = {
  readonly id: string;
  readonly label: string;
  readonly selection: "fixed-by-template-version";
  readonly guidance: string;
};

export type AuthoringTemplateContract = {
  readonly key: AuthoringTemplateKey;
  readonly template: {
    readonly id: TemplateId;
    readonly version: TemplateDefinition["version"];
  };
  readonly compatibleSchemaVersions: readonly DesignSchemaVersion[];
  readonly compatibleFormats: readonly FormatId[];
  readonly compositionVariant: AuthoringCompositionVariant;
  readonly contentRoles: readonly AuthoringContentRole[];
  readonly assetRoles: readonly AuthoringAssetRole[];
  readonly optionalDecorativeLayers: readonly DesignLayer["type"][];
  readonly hardBounds: {
    readonly maximumDocumentLayers: 100;
    readonly maximumDocumentAssets: 100;
    readonly maximumDocumentFonts: 32;
    readonly maximumVisibleLayersPerRole: 1;
    readonly headlineMaximumLines: number;
    readonly mutuallyExclusiveRoles: readonly (readonly ContentLayerType[])[];
  };
  readonly safeAreaGuidance: string;
  readonly authoringGuidance: readonly string[];
};

export type AuthoringIssueCategory =
  | "document"
  | "copy"
  | "template"
  | "role"
  | "asset"
  | "crop"
  | "contrast"
  | "safe-area"
  | "text-layout"
  | "brand";

export type AuthoringIssueAction =
  | "repair-document-structure"
  | "add-required-copy"
  | "shorten-copy"
  | "choose-compatible-template"
  | "add-required-role"
  | "remove-unsupported-role"
  | "remove-duplicate-role"
  | "choose-one-role"
  | "choose-supported-asset-fit"
  | "replace-unsuitable-asset"
  | "adjust-focal-point"
  | "improve-contrast"
  | "move-content-inside-safe-area"
  | "resolve-text-overflow"
  | "review-copy-rhythm"
  | "replace-unsupported-text"
  | "supply-font-coverage"
  | "choose-brand-compliant-value"
  | "review-brand-preference"
  | "move-decoration-outside-quiet-region"
  | "review-quality-evidence";

export const AUTHORING_ISSUE_CODES = Object.freeze([
  "DOCUMENT_SET_INVALID",
  "DOCUMENT_STRUCTURE_INVALID",
  "COPY_REQUIRED",
  "COPY_TOO_LONG",
  "TEMPLATE_INCOMPATIBLE",
  "REQUIRED_ROLE_MISSING",
  "UNSUPPORTED_ROLE",
  "DUPLICATE_ROLE",
  "CONFLICTING_ROLES",
  "ASSET_FIT_UNSUPPORTED",
  "ASSET_SUITABILITY_RISK",
  "CROP_CONFIGURATION_INVALID",
  "CONTRAST_INSUFFICIENT",
  "SAFE_AREA_RISK",
  "TEXT_OVERFLOW",
  "COPY_RHYTHM_REVIEW",
  "TEXT_LAYOUT_UNSUPPORTED",
  "MISSING_GLYPH",
  "BRAND_POLICY_CONFLICT",
  "BRAND_PREFERENCE_REVIEW",
  "QUIET_REGION_RISK",
  "QUALITY_REVIEW_REQUIRED",
] as const);
export type AuthoringIssueCode = (typeof AUTHORING_ISSUE_CODES)[number];

export type AuthoringIssueMetadata = {
  readonly code: AuthoringIssueCode;
  readonly category: AuthoringIssueCategory;
  readonly action: AuthoringIssueAction;
  readonly guidance: string;
};

const textField = Object.freeze([
  { name: "text", required: true, minimumCharacters: 1, maximumCharacters: 2_000 },
] as const);
const badgeField = Object.freeze([
  { name: "text", required: true, minimumCharacters: 1, maximumCharacters: 80 },
] as const);
const statisticFields = Object.freeze([
  { name: "value", required: true, minimumCharacters: 1, maximumCharacters: 80 },
  { name: "label", required: true, minimumCharacters: 1, maximumCharacters: 240 },
  { name: "trend", required: false, minimumCharacters: 1, maximumCharacters: 80 },
] as const);
const advisoryTextField = (advisory: CarouselCopyAdvisoryRange) =>
  Object.freeze([
    {
      name: "text",
      required: true,
      minimumCharacters: 1,
      maximumCharacters: 2_000,
      recommendedCharacters: advisory,
    },
  ] as const);
const tiktokStatisticFields = Object.freeze([
  {
    name: "value",
    required: true,
    minimumCharacters: 1,
    maximumCharacters: 80,
    recommendedCharacters: CAROUSEL_COPY_ADVISORY.statistic.value,
  },
  {
    name: "label",
    required: true,
    minimumCharacters: 1,
    maximumCharacters: 240,
    recommendedCharacters: CAROUSEL_COPY_ADVISORY.statistic.label,
  },
  {
    name: "trend",
    required: false,
    minimumCharacters: 1,
    maximumCharacters: 80,
    recommendedCharacters: CAROUSEL_COPY_ADVISORY.statistic.trend,
  },
] as const);
const commonFormats = Object.freeze([
  "linkedin-landscape",
  "instagram-square",
  "instagram-portrait",
  "instagram-story",
  "x-landscape",
  "youtube-thumbnail",
] as const satisfies readonly FormatId[]);
const allSchemaVersions = Object.freeze([
  "1.0.0",
  "1.1.0",
  "1.2.0",
  "1.3.0",
  "1.4.0",
  "1.5.0",
  "1.6.0",
  "1.7.0",
  "1.8.0",
] as const satisfies readonly DesignSchemaVersion[]);
const tiktokSchemaVersions = Object.freeze([
  "1.1.0",
  "1.2.0",
  "1.3.0",
  "1.4.0",
  "1.5.0",
  "1.6.0",
  "1.7.0",
  "1.8.0",
] as const satisfies readonly DesignSchemaVersion[]);
const currentSchemaVersions = Object.freeze([
  "1.4.0",
  "1.5.0",
  "1.6.0",
  "1.7.0",
  "1.8.0",
] as const satisfies readonly DesignSchemaVersion[]);
const b2SchemaVersions = Object.freeze([
  "1.7.0",
  "1.8.0",
] as const satisfies readonly DesignSchemaVersion[]);
const m1SchemaVersions = Object.freeze([
  "1.8.0",
] as const satisfies readonly DesignSchemaVersion[]);
const m1AuthoringGuidance = [
  "Text is set on the M1 typography (renderer 0.6.0): HarfBuzz 15.0.0 per script run, tracking between character units, and every variable axis with automatic optical size (opsz = 0.75 x px at the 1080 px reference).",
  "Brand typography roles (schema 1.8.0) may add axes, namedInstance, opticalSizing, opsz, an ordered fallback stack and per-script faces (latn, thai) with scale and baselineShift; declare every face the stack names.",
  "Layers may set axes, namedInstance, opticalSizing and opsz; out-of-range axes and unknown named instances are blocking errors.",
] as const;
const m3AuthoringGuidance = [
  "Lines break at UAX #14 opportunities (Unicode 17) with line-break-tailoring@1.1.0: no line starts with ๆ, ฯ, an em dash or an en dash; an amount stays with its unit; a numeric range never breaks; NBSP and NNBSP never break.",
  "Thai breaks at thai-segmentation-hybrid@1.0.0 word boundaries (ICU 78.3 thaidict, BudouX 0.7.0, a Thai character cluster guard). Add brand or product names to the document lexicon or the brand typography lexicon (schema 1.8.0, at most 100 Thai words each) so they are never split.",
  "keepTogether may be { phrases, preferBreakAfter }; a line break is preferred right after each preferBreakAfter phrase.",
] as const;
const b2AuthoringGuidance = [
  "Emphasis phrases (schema 1.7.0) must occur in the text; they are kept on one line and set in a closed style: strong, accent, strong-accent, italic (needs a declared italic face), or muted.",
  "Strong emphasis uses the base weight plus 200 (at least 700, at most 900); declare that face.",
  "Tracking and leading follow the size-setting@1.0.0 curve; brand typography roles supply family and weight only.",
  "Procedural decoration is drawn only when the layer declares a job (atmosphere or identity).",
  "The accent is used once and within the brand accent area budget (default 8% of the canvas).",
] as const;
const acceptedRasterMimeTypes = Object.freeze(["image/png", "image/jpeg"] as const);
const supportedAssetFits = Object.freeze(["contain", "cover"] as const);

function contentRole(
  layerType: ContentLayerType,
  required: boolean,
  guidance: string,
  fields: readonly AuthoringContentField[] = textField,
): AuthoringContentRole {
  return { layerType, required, fields, guidance };
}

function assetRole(
  layerType: AssetLayerType,
  required: boolean,
  guidance: string,
  options: {
    supportedFits?: readonly ("contain" | "cover")[];
    supportsFocalPoint?: boolean;
    supportedTreatments?: readonly ImageTreatmentId[];
  } = {},
): AuthoringAssetRole {
  return {
    layerType,
    required,
    acceptedMimeTypes: acceptedRasterMimeTypes,
    supportedFits: options.supportedFits ?? supportedAssetFits,
    supportsFocalPoint: options.supportsFocalPoint ?? false,
    supportedTreatments: options.supportedTreatments ?? [],
    guidance,
  };
}

function templateContract(
  input: Omit<AuthoringTemplateContract, "hardBounds"> & {
    headlineMaximumLines: number;
    mutuallyExclusiveRoles?: readonly (readonly ContentLayerType[])[];
  },
): AuthoringTemplateContract {
  const { headlineMaximumLines, mutuallyExclusiveRoles = [], ...contract } = input;
  return {
    ...contract,
    hardBounds: {
      maximumDocumentLayers: 100,
      maximumDocumentAssets: 100,
      maximumDocumentFonts: 32,
      maximumVisibleLayersPerRole: 1,
      headlineMaximumLines,
      mutuallyExclusiveRoles,
    },
  };
}

const tiktokContentRoles = Object.freeze([
  contentRole(
    "badge",
    true,
    "Use a short slide number or sequence label.",
    advisoryTextField(CAROUSEL_COPY_ADVISORY.badge),
  ),
  contentRole(
    "eyebrow",
    false,
    "Use only for a compact series or category cue.",
    advisoryTextField(CAROUSEL_COPY_ADVISORY.eyebrow),
  ),
  contentRole(
    "headline",
    true,
    "Write one clear hook that can fit in four lines.",
    advisoryTextField(CAROUSEL_COPY_ADVISORY.headline),
  ),
  contentRole(
    "subtitle",
    false,
    "Use one supporting benefit; do not pair with a statistic.",
    advisoryTextField(CAROUSEL_COPY_ADVISORY.subtitle),
  ),
  contentRole(
    "statistic",
    false,
    "Use one structured metric; do not pair with a subtitle.",
    tiktokStatisticFields,
  ),
  contentRole(
    "cta",
    false,
    "Reserve for a short action or swipe cue.",
    advisoryTextField(CAROUSEL_COPY_ADVISORY.cta),
  ),
  contentRole(
    "footer",
    false,
    "Use for restrained supporting context.",
    advisoryTextField(CAROUSEL_COPY_ADVISORY.footer),
  ),
]);

function imageLedCampaignContract(
  key:
    | "image-led-campaign@1.0.0"
    | "image-led-campaign@1.0.1"
    | "image-led-campaign@1.1.0"
    | "image-led-campaign@1.1.1",
  version: "1.0.0" | "1.0.1" | "1.1.0" | "1.1.1",
): AuthoringTemplateContract {
  return templateContract({
    key,
    template: { id: "image-led-campaign", version },
    compatibleSchemaVersions: currentSchemaVersions,
    compatibleFormats: ["linkedin-landscape", "instagram-square", "instagram-portrait"],
    compositionVariant: {
      id: "focal-editorial",
      label:
        version === "1.1.0" || version === "1.1.1"
          ? "Split editorial"
          : "Focal editorial",
      selection: "fixed-by-template-version",
      guidance:
        version === "1.1.0" || version === "1.1.1"
          ? "Separate image and copy regions; side-by-side in landscape or square and stacked in portrait."
          : "Full-bleed focal imagery with safe-area editorial copy and a compact brand mark.",
    },
    contentRoles: [
      contentRole("eyebrow", false, "Use a compact category or campaign cue."),
      contentRole("headline", true, "Write the primary message to fit in four lines."),
      contentRole("subtitle", false, "Add one concise supporting statement."),
      contentRole("cta", false, "Use a short action phrase."),
    ],
    assetRoles: [
      assetRole(
        "image",
        true,
        "Use an admitted raster with an explicit focal point; inspect the exact image window.",
        {
          supportedFits: ["cover"],
          supportsFocalPoint: true,
          supportedTreatments: ["none", "dark-scrim", "light-scrim"],
        },
      ),
      assetRole(
        "logo",
        true,
        "Use an admitted raster brand mark with sufficient quiet space.",
        {
          supportedFits: ["contain"],
        },
      ),
    ],
    optionalDecorativeLayers: ["background"],
    headlineMaximumLines: 4,
    safeAreaGuidance:
      version === "1.1.0" || version === "1.1.1"
        ? "Keep image, logo, and copy inside the safe area in separate regions."
        : "Keep logo and copy inside the safe area; only the focal image is full bleed.",
    authoringGuidance: [
      "Choose crop intent explicitly and review the returned crop evidence.",
      "Choose a closed treatment and review composited contrast evidence.",
      "Treat asset declarations as server-resolved references, never URLs or paths.",
    ],
  });
}

function imageCarouselContract(
  key: "tiktok-carousel-slide@1.1.0" | "tiktok-carousel-slide@1.1.1",
  version: "1.1.0" | "1.1.1",
): AuthoringTemplateContract {
  return templateContract({
    key,
    template: { id: "tiktok-carousel-slide", version },
    compatibleSchemaVersions: currentSchemaVersions,
    compatibleFormats: ["tiktok-photo-carousel"],
    compositionVariant: {
      id: "organic-photo-editorial",
      label: "Image and type editorial",
      selection: "fixed-by-template-version",
      guidance:
        "Alternate subject-led image windows with typography slides; keep captions and actions separate from the photograph.",
    },
    contentRoles: tiktokContentRoles,
    assetRoles: [
      assetRole(
        "image",
        false,
        "Use a product, detail, or contextual photograph with specific alt text. Omit for a typography slide.",
        {
          supportedFits: ["cover"],
          supportsFocalPoint: true,
          supportedTreatments: ["none", "dark-scrim", "light-scrim"],
        },
      ),
    ],
    optionalDecorativeLayers: ["background", "procedural-decoration"],
    headlineMaximumLines: 4,
    mutuallyExclusiveRoles: [["subtitle", "statistic"]],
    safeAreaGuidance:
      "Honor compact top, action-side, and bottom interface insets for both image and copy.",
    authoringGuidance: [
      "Use imagery that adds information to the story; review focal crops at delivery size.",
      "Keep one supporting idea per slide and alternate image and typography compositions.",
      version === "1.1.1"
        ? "Image and typography slides share the editorial header and action line; imagery is optional."
        : "Image slides use an opaque editorial field; procedural decoration remains outside that field.",
    ],
  });
}

const baseAuthoringTemplateRegistry = {
  "testimonial-evidence@1.0.0": templateContract({
    key: "testimonial-evidence@1.0.0",
    template: { id: "testimonial-evidence", version: "1.0.0" },
    compatibleSchemaVersions: ["1.6.0", "1.7.0"],
    compatibleFormats: [
      "instagram-square",
      "instagram-portrait",
      "instagram-story",
      "linkedin-landscape",
    ],
    compositionVariant: {
      id: "testimonial-evidence",
      label: "Testimonial / Evidence",
      selection: "fixed-by-template-version",
      guidance: "Quote with attributed speaker, optional portrait, rating and product.",
    },
    contentRoles: [
      contentRole("eyebrow", false, "Product or campaign context."),
      contentRole(
        "headline",
        true,
        "Use an authentic supplied quote; label fictional samples.",
      ),
      contentRole("attribution", true, "Name the speaker."),
      contentRole("subtitle", false, "Speaker role or context."),
      contentRole(
        "badge",
        false,
        "Supplied rating with its scale; never infer a rating.",
      ),
      contentRole("cta", false, "Short action phrase."),
      contentRole(
        "footer",
        true,
        "Keep the supplied source, qualification or offer terms visible.",
      ),
    ],
    assetRoles: [
      assetRole("logo", false, "Use an admitted brand mark.", {
        supportedFits: ["contain"],
      }),
      assetRole("product-screenshot", false, "Preserve the full product image.", {
        supportedFits: ["contain"],
      }),
      assetRole(
        "image",
        false,
        "Optional admitted speaker portrait; do not substitute an invented customer.",
        { supportedFits: ["contain"], supportedTreatments: ["none"] },
      ),
    ],
    optionalDecorativeLayers: ["background"],
    headlineMaximumLines: 4,
    safeAreaGuidance:
      "Keep claims, sources, action and attribution inside the brand safe area.",
    authoringGuidance: [
      "Quote with attributed speaker, optional portrait, rating and product.",
      "Supply evidence and terms; never invent performance, testimonials or scarcity.",
    ],
  }),
  "comparison@1.0.0": templateContract({
    key: "comparison@1.0.0",
    template: { id: "comparison", version: "1.0.0" },
    compatibleSchemaVersions: ["1.6.0", "1.7.0"],
    compatibleFormats: [
      "instagram-square",
      "instagram-portrait",
      "instagram-story",
      "linkedin-landscape",
    ],
    compositionVariant: {
      id: "comparison",
      label: "Comparison",
      selection: "fixed-by-template-version",
      guidance: "One to three matched criteria and two named options.",
    },
    contentRoles: [
      contentRole("eyebrow", false, "Product or campaign context."),
      contentRole("headline", true, "Frame a fair comparison."),
      {
        layerType: "comparison-table",
        required: true,
        guidance: "Compare matching criteria using supplied evidence.",
        fields: [
          {
            name: "leftLabel",
            required: true,
            minimumCharacters: 1,
            maximumCharacters: 60,
          },
          {
            name: "rightLabel",
            required: true,
            minimumCharacters: 1,
            maximumCharacters: 60,
          },
        ],
        collection: {
          name: "rows",
          minimumItems: 1,
          maximumItems: 3,
          fields: [
            {
              name: "label",
              required: true,
              minimumCharacters: 1,
              maximumCharacters: 60,
            },
            {
              name: "left",
              required: true,
              minimumCharacters: 1,
              maximumCharacters: 100,
            },
            {
              name: "right",
              required: true,
              minimumCharacters: 1,
              maximumCharacters: 100,
            },
          ],
        },
      },
      contentRole("cta", false, "Short action phrase."),
      contentRole(
        "footer",
        true,
        "Keep the supplied source, qualification or offer terms visible.",
      ),
    ],
    assetRoles: [
      assetRole("logo", false, "Use an admitted brand mark.", {
        supportedFits: ["contain"],
      }),
    ],
    optionalDecorativeLayers: ["background"],
    headlineMaximumLines: 2,
    safeAreaGuidance:
      "Keep claims, sources, action and attribution inside the brand safe area.",
    authoringGuidance: [
      "One to three matched criteria and two named options.",
      "Supply evidence and terms; never invent performance, testimonials or scarcity.",
    ],
  }),
  "problem-solution@1.0.0": templateContract({
    key: "problem-solution@1.0.0",
    template: { id: "problem-solution", version: "1.0.0" },
    compatibleSchemaVersions: ["1.6.0", "1.7.0"],
    compatibleFormats: [
      "instagram-square",
      "instagram-portrait",
      "instagram-story",
      "linkedin-landscape",
    ],
    compositionVariant: {
      id: "problem-solution",
      label: "Problem / Solution",
      selection: "fixed-by-template-version",
      guidance: "Labeled problem and solution panels, stacked on tall canvases.",
    },
    contentRoles: [
      contentRole("eyebrow", false, "Product or campaign context."),
      contentRole("headline", true, "Introduce a concrete problem."),
      {
        layerType: "problem-solution",
        required: true,
        guidance:
          "Use a concrete problem and a supported solution without invented outcomes.",
        fields: [
          {
            name: "problemLabel",
            required: false,
            minimumCharacters: 1,
            maximumCharacters: 40,
          },
          {
            name: "problemTitle",
            required: true,
            minimumCharacters: 1,
            maximumCharacters: 80,
          },
          {
            name: "problem",
            required: true,
            minimumCharacters: 1,
            maximumCharacters: 180,
          },
          {
            name: "solutionLabel",
            required: false,
            minimumCharacters: 1,
            maximumCharacters: 40,
          },
          {
            name: "solutionTitle",
            required: true,
            minimumCharacters: 1,
            maximumCharacters: 80,
          },
          {
            name: "solution",
            required: true,
            minimumCharacters: 1,
            maximumCharacters: 180,
          },
        ],
      },
      contentRole("cta", false, "Short action phrase."),
      contentRole(
        "footer",
        false,
        "Keep the supplied source, qualification or offer terms visible.",
      ),
    ],
    assetRoles: [
      assetRole("logo", false, "Use an admitted brand mark.", {
        supportedFits: ["contain"],
      }),
    ],
    optionalDecorativeLayers: ["background"],
    headlineMaximumLines: 2,
    safeAreaGuidance:
      "Keep claims, sources, action and attribution inside the brand safe area.",
    authoringGuidance: [
      "Labeled problem and solution panels, stacked on tall canvases.",
      "Supply evidence and terms; never invent performance, testimonials or scarcity.",
    ],
  }),
  "offer-urgency@1.0.0": templateContract({
    key: "offer-urgency@1.0.0",
    template: { id: "offer-urgency", version: "1.0.0" },
    compatibleSchemaVersions: ["1.6.0", "1.7.0"],
    compatibleFormats: [
      "instagram-square",
      "instagram-portrait",
      "instagram-story",
      "linkedin-landscape",
    ],
    compositionVariant: {
      id: "offer-urgency",
      label: "Offer / Urgency",
      selection: "fixed-by-template-version",
      guidance: "A dominant offer with supplied deadline, scope and terms.",
    },
    contentRoles: [
      contentRole("eyebrow", false, "Product or campaign context."),
      contentRole("headline", true, "Name the product or offer context."),
      contentRole("badge", true, "Use the supplied price or discount."),
      contentRole(
        "subtitle",
        false,
        "State the supplied deadline or offer scope, never a fabricated countdown.",
      ),
      contentRole("cta", false, "Short action phrase."),
      contentRole(
        "footer",
        true,
        "Keep the supplied source, qualification or offer terms visible.",
      ),
    ],
    assetRoles: [
      assetRole("logo", false, "Use an admitted brand mark.", {
        supportedFits: ["contain"],
      }),
      assetRole("product-screenshot", false, "Preserve the full product image.", {
        supportedFits: ["contain"],
      }),
    ],
    optionalDecorativeLayers: ["background"],
    headlineMaximumLines: 2,
    safeAreaGuidance:
      "Keep claims, sources, action and attribution inside the brand safe area.",
    authoringGuidance: [
      "A dominant offer with supplied deadline, scope and terms.",
      "Supply evidence and terms; never invent performance, testimonials or scarcity.",
    ],
  }),

  "benefit-proof@1.0.0": templateContract({
    key: "benefit-proof@1.0.0",
    template: { id: "benefit-proof", version: "1.0.0" },
    compatibleSchemaVersions: ["1.5.0", "1.6.0", "1.7.0"],
    compatibleFormats: [
      "instagram-square",
      "instagram-portrait",
      "instagram-story",
      "linkedin-landscape",
    ],
    compositionVariant: {
      id: "benefit-proof",
      label: "Benefit / feature proof",
      selection: "fixed-by-template-version",
      guidance:
        "One benefit headline, an optional contained product, and one to three supporting facts.",
    },
    contentRoles: [
      contentRole("eyebrow", false, "Name the product or range."),
      contentRole(
        "headline",
        true,
        "Lead with one useful benefit in up to three lines.",
      ),
      {
        layerType: "benefit-list",
        required: true,
        fields: [],
        guidance: "Supply one to three substantiated features; no invented proof.",
        collection: {
          name: "items",
          minimumItems: 1,
          maximumItems: 3,
          fields: [
            {
              name: "title",
              required: true,
              minimumCharacters: 1,
              maximumCharacters: 80,
            },
            {
              name: "description",
              required: false,
              minimumCharacters: 1,
              maximumCharacters: 180,
            },
          ],
        },
      },
      contentRole("cta", false, "Use a short action phrase."),
      contentRole(
        "footer",
        false,
        "Keep the supplied source or qualification legible.",
      ),
    ],
    assetRoles: [
      assetRole(
        "product-screenshot",
        false,
        "Use an admitted, tightly framed product image; its full bounds remain visible.",
        { supportedFits: ["contain"] },
      ),
      assetRole("logo", false, "Use an admitted brand mark.", {
        supportedFits: ["contain"],
      }),
    ],
    optionalDecorativeLayers: ["background"],
    headlineMaximumLines: 3,
    safeAreaGuidance:
      "Keep headline, product, facts, action and source inside the safe area.",
    authoringGuidance: [
      "Supply claims and sources as inert data.",
      "Review at feed size; shorten overflowing copy instead of removing its qualification.",
    ],
  }),
  "product-announcement@1.1.1": templateContract({
    key: "product-announcement@1.1.1",
    template: { id: "product-announcement", version: "1.1.1" },
    compatibleSchemaVersions: allSchemaVersions,
    compatibleFormats: commonFormats,
    compositionVariant: {
      id: "split-announcement",
      label: "Split announcement",
      selection: "fixed-by-template-version",
      guidance: "Left-weighted announcement copy with optional product imagery.",
    },
    contentRoles: [
      contentRole(
        "eyebrow",
        false,
        "Use a compact category cue; do not pair with a badge.",
      ),
      contentRole(
        "badge",
        false,
        "Use a short emphasis label; do not pair with an eyebrow.",
        badgeField,
      ),
      contentRole(
        "headline",
        true,
        "State the announcement in no more than three lines.",
      ),
      contentRole("subtitle", false, "Add one concise supporting explanation."),
      contentRole("cta", false, "Use a short action phrase."),
    ],
    assetRoles: [
      assetRole(
        "product-screenshot",
        false,
        "Use an admitted raster product view when it supports the announcement.",
      ),
    ],
    optionalDecorativeLayers: ["background", "procedural-decoration"],
    headlineMaximumLines: 3,
    mutuallyExclusiveRoles: [["eyebrow", "badge"]],
    safeAreaGuidance: "Keep all semantic copy inside the brand safe area.",
    authoringGuidance: [
      "Lead with the product change, not a generic campaign slogan.",
      "Treat asset declarations as server-resolved references, never URLs or paths.",
    ],
  }),
  "product-announcement@1.2.0": templateContract({
    key: "product-announcement@1.2.0",
    template: { id: "product-announcement", version: "1.2.0" },
    compatibleSchemaVersions: allSchemaVersions,
    compatibleFormats: commonFormats,
    compositionVariant: {
      id: "product-offer",
      label: "Product and offer",
      selection: "fixed-by-template-version",
      guidance:
        "Separate benefit, contained product, offer, action, and terms. Columns in landscape; stacked in square and portrait.",
    },
    contentRoles: [
      contentRole("eyebrow", false, "Name the brand or product range."),
      contentRole(
        "badge",
        false,
        "Use a short supplied offer or price; may accompany an eyebrow.",
        badgeField,
      ),
      contentRole("headline", true, "Lead with one benefit in up to three lines."),
      contentRole("subtitle", false, "Support the benefit in up to two short lines."),
      contentRole("cta", false, "Use a short action in the filled CTA."),
      contentRole(
        "footer",
        false,
        "Supply concise offer terms or a source; review legibility at delivery size.",
      ),
    ],
    assetRoles: [
      assetRole(
        "product-screenshot",
        false,
        "Use a product cutout or screenshot; the complete image stays visible.",
        { supportedFits: ["contain"] },
      ),
      assetRole("logo", false, "Use a compact admitted brand mark.", {
        supportedFits: ["contain"],
      }),
    ],
    optionalDecorativeLayers: ["background", "procedural-decoration"],
    headlineMaximumLines: 3,
    safeAreaGuidance:
      "Keep product, logo, offer, action, and terms inside the brand safe area.",
    authoringGuidance: [
      "Use only supplied offers and claims.",
      "Prefer tightly framed product assets; source padding remains visible.",
      "Shorten overflowing copy instead of omitting offer terms.",
    ],
  }),
  "statistic-card@1.1.0": templateContract({
    key: "statistic-card@1.1.0",
    template: { id: "statistic-card", version: "1.1.0" },
    compatibleSchemaVersions: allSchemaVersions,
    compatibleFormats: commonFormats,
    compositionVariant: {
      id: "hero-statistic",
      label: "Hero statistic",
      selection: "fixed-by-template-version",
      guidance: "One oversized metric with a compact label and optional headline.",
    },
    contentRoles: [
      contentRole(
        "headline",
        false,
        "Use a short framing statement of at most two lines.",
      ),
      contentRole(
        "statistic",
        true,
        "Supply one value and its exact supporting label.",
        statisticFields,
      ),
    ],
    assetRoles: [],
    optionalDecorativeLayers: ["background", "procedural-decoration"],
    headlineMaximumLines: 2,
    safeAreaGuidance: "Keep the complete statistic block inside all safe-area edges.",
    authoringGuidance: [
      "Preserve the meaning and units of the supplied metric.",
      "Do not invent chart data or additional metrics.",
    ],
  }),
  "quote-card@1.1.0": templateContract({
    key: "quote-card@1.1.0",
    template: { id: "quote-card", version: "1.1.0" },
    compatibleSchemaVersions: allSchemaVersions,
    compatibleFormats: commonFormats,
    compositionVariant: {
      id: "centered-quote",
      label: "Centered quote",
      selection: "fixed-by-template-version",
      guidance: "A large quotation with restrained attribution and an accent mark.",
    },
    contentRoles: [
      contentRole(
        "headline",
        true,
        "Keep the quotation focused enough to fit in five lines.",
      ),
      contentRole(
        "attribution",
        true,
        "Name the supplied source accurately and concisely.",
      ),
    ],
    assetRoles: [],
    optionalDecorativeLayers: ["background", "procedural-decoration"],
    headlineMaximumLines: 5,
    safeAreaGuidance:
      "Keep the quote and attribution in the centered safe-area column.",
    authoringGuidance: [
      "Do not fabricate or paraphrase a quotation without explicit brief authority.",
      "Keep attribution as content data, not provenance evidence.",
    ],
  }),
  "statistic-card@1.2.0": templateContract({
    key: "statistic-card@1.2.0",
    template: { id: "statistic-card", version: "1.2.0" },
    compatibleSchemaVersions: allSchemaVersions,
    compatibleFormats: commonFormats,
    compositionVariant: {
      id: "hero-statistic-fill",
      label: "Hero statistic, fitted to its field",
      selection: "fixed-by-template-version",
      guidance:
        "The value grows to fill the copy field between an optional headline and its label; only the value carries the accent.",
    },
    contentRoles: [
      contentRole(
        "headline",
        false,
        "Use a short framing statement of at most two lines that does not repeat the label.",
      ),
      contentRole(
        "statistic",
        true,
        "Supply one value and its exact supporting label; omit the trend unless it adds new information.",
        statisticFields,
      ),
    ],
    assetRoles: [],
    optionalDecorativeLayers: ["background", "procedural-decoration"],
    headlineMaximumLines: 2,
    safeAreaGuidance:
      "The statistic block fills the procedural quiet region when one is declared, otherwise the safe area.",
    authoringGuidance: [
      "Preserve the meaning and units of the supplied metric.",
      "Do not invent chart data or additional metrics.",
      "Avoid restating the value in the headline, label, and trend.",
    ],
  }),
  "quote-card@1.2.0": templateContract({
    key: "quote-card@1.2.0",
    template: { id: "quote-card", version: "1.2.0" },
    compatibleSchemaVersions: allSchemaVersions,
    compatibleFormats: commonFormats,
    compositionVariant: {
      id: "typographic-quote",
      label: "Typographic quote",
      selection: "fixed-by-template-version",
      guidance:
        "The quotation is fitted to fill its field under a hanging accent quotation mark, with a tracked attribution.",
    },
    contentRoles: [
      contentRole(
        "headline",
        true,
        "Keep the quotation focused enough to fit in six lines; omit surrounding quotation marks.",
      ),
      contentRole(
        "attribution",
        true,
        "Name the supplied source accurately and concisely.",
      ),
    ],
    assetRoles: [],
    optionalDecorativeLayers: ["background", "procedural-decoration"],
    headlineMaximumLines: 6,
    safeAreaGuidance:
      "The quote block fills the procedural quiet region when one is declared, otherwise the safe area.",
    authoringGuidance: [
      "Do not fabricate or paraphrase a quotation without explicit brief authority.",
      "Keep attribution as content data, not provenance evidence.",
      "The template draws the opening quotation mark; do not include one in the text.",
    ],
  }),
  "article-cover@1.1.0": templateContract({
    key: "article-cover@1.1.0",
    template: { id: "article-cover", version: "1.1.0" },
    compatibleSchemaVersions: allSchemaVersions,
    compatibleFormats: commonFormats,
    compositionVariant: {
      id: "lower-third-editorial",
      label: "Lower-third editorial",
      selection: "fixed-by-template-version",
      guidance:
        "Editorial eyebrow, title, and optional byline in a lower-third column.",
    },
    contentRoles: [
      contentRole("eyebrow", false, "Use for a compact topic or publication cue."),
      contentRole(
        "headline",
        true,
        "Write a strong editorial title of at most three lines.",
      ),
      contentRole("attribution", false, "Use for an accurate author or source byline."),
    ],
    assetRoles: [],
    optionalDecorativeLayers: ["background", "procedural-decoration"],
    headlineMaximumLines: 3,
    safeAreaGuidance: "Anchor all editorial copy to the lower safe-area grid.",
    authoringGuidance: [
      "Prefer a specific editorial promise over generic promotional copy.",
      "Keep byline and source claims human-verifiable.",
    ],
  }),
  "tiktok-carousel-slide@1.0.1": templateContract({
    key: "tiktok-carousel-slide@1.0.1",
    template: { id: "tiktok-carousel-slide", version: "1.0.1" },
    compatibleSchemaVersions: tiktokSchemaVersions,
    compatibleFormats: ["tiktok-carousel"],
    compositionVariant: {
      id: "proof-sheet",
      label: "Proof sheet",
      selection: "fixed-by-template-version",
      guidance: "A 9:16 numbered proof-sheet slide with an oversized hook.",
    },
    contentRoles: tiktokContentRoles,
    assetRoles: [],
    optionalDecorativeLayers: ["background", "procedural-decoration"],
    headlineMaximumLines: 4,
    mutuallyExclusiveRoles: [["subtitle", "statistic"]],
    safeAreaGuidance: "Keep narrative copy above the interface-heavy lower edge.",
    authoringGuidance: [
      "Make each slide understandable as one step in a sequence.",
      "Use either one benefit or one metric, never both.",
    ],
  }),
  "tiktok-carousel-slide@1.0.2": templateContract({
    key: "tiktok-carousel-slide@1.0.2",
    template: { id: "tiktok-carousel-slide", version: "1.0.2" },
    compatibleSchemaVersions: tiktokSchemaVersions,
    compatibleFormats: ["tiktok-carousel"],
    compositionVariant: {
      id: "safe-editorial",
      label: "Safe editorial",
      selection: "fixed-by-template-version",
      guidance: "A 9:16 typography-first slide with conservative interface insets.",
    },
    contentRoles: tiktokContentRoles,
    assetRoles: [],
    optionalDecorativeLayers: ["background", "procedural-decoration"],
    headlineMaximumLines: 4,
    mutuallyExclusiveRoles: [["subtitle", "statistic"]],
    safeAreaGuidance: "Honor the conservative top, right, caption, and bottom insets.",
    authoringGuidance: [
      "Write one hook and one supporting idea per slide.",
      "Use either one benefit or one metric, never both.",
    ],
  }),
  "tiktok-carousel-slide@1.0.3": templateContract({
    key: "tiktok-carousel-slide@1.0.3",
    template: { id: "tiktok-carousel-slide", version: "1.0.3" },
    compatibleSchemaVersions: ["1.3.0", "1.4.0", "1.5.0", "1.6.0", "1.7.0"],
    compatibleFormats: ["tiktok-photo-carousel"],
    compositionVariant: {
      id: "organic-photo-editorial",
      label: "Organic photo editorial",
      selection: "fixed-by-template-version",
      guidance: "A compact 3:4 typography-first organic photo-carousel slide.",
    },
    contentRoles: tiktokContentRoles,
    assetRoles: [],
    optionalDecorativeLayers: ["background", "procedural-decoration"],
    headlineMaximumLines: 4,
    mutuallyExclusiveRoles: [["subtitle", "statistic"]],
    safeAreaGuidance: "Honor compact top, action-side, and bottom interface insets.",
    authoringGuidance: [
      "Write one hook and one supporting idea per slide.",
      "Use either one benefit or one metric, never both.",
    ],
  }),
  "tiktok-carousel-slide@1.0.4": templateContract({
    key: "tiktok-carousel-slide@1.0.4",
    template: { id: "tiktok-carousel-slide", version: "1.0.4" },
    compatibleSchemaVersions: ["1.3.0", "1.4.0", "1.5.0", "1.6.0", "1.7.0"],
    compatibleFormats: ["tiktok-photo-carousel"],
    compositionVariant: {
      id: "organic-photo-editorial",
      label: "Organic photo editorial",
      selection: "fixed-by-template-version",
      guidance:
        "A compact 3:4 organic composition with content-responsive spacing and optional deterministic pattern rails.",
    },
    contentRoles: tiktokContentRoles,
    assetRoles: [],
    optionalDecorativeLayers: ["background", "procedural-decoration"],
    headlineMaximumLines: 4,
    mutuallyExclusiveRoles: [["subtitle", "statistic"]],
    safeAreaGuidance: "Honor compact top, action-side, and bottom interface insets.",
    authoringGuidance: [
      "Use the 1.08 headline-leading floor; never repair collisions by hiding descenders.",
      "Keep slide numbering visible, but reserve eyebrow and footer chrome for moments that need it.",
      "Use procedural layers as purposeful sequence interrupts, not decoration on every slide.",
    ],
  }),
  "image-led-campaign@1.0.0": imageLedCampaignContract(
    "image-led-campaign@1.0.0",
    "1.0.0",
  ),
  "image-led-campaign@1.0.1": imageLedCampaignContract(
    "image-led-campaign@1.0.1",
    "1.0.1",
  ),
  "image-led-campaign@1.1.0": imageLedCampaignContract(
    "image-led-campaign@1.1.0",
    "1.1.0",
  ),
  "tiktok-carousel-slide@1.1.0": imageCarouselContract(
    "tiktok-carousel-slide@1.1.0",
    "1.1.0",
  ),
  "image-led-campaign@1.1.1": imageLedCampaignContract(
    "image-led-campaign@1.1.1",
    "1.1.1",
  ),
  "tiktok-carousel-slide@1.1.1": imageCarouselContract(
    "tiktok-carousel-slide@1.1.1",
    "1.1.1",
  ),
  "quote-card@1.3.0": templateContract({
    key: "quote-card@1.3.0",
    template: { id: "quote-card", version: "1.3.0" },
    compatibleSchemaVersions: b2SchemaVersions,
    compatibleFormats: commonFormats,
    compositionVariant: {
      id: "typographic-quote-roles",
      label: "Typographic quote with color roles",
      selection: "fixed-by-template-version",
      guidance:
        "The figure-colored quotation fills its field under a hanging mark; emphasis phrases give it internal hierarchy; the accent is used once.",
    },
    contentRoles: [
      contentRole(
        "headline",
        true,
        "Keep the quotation focused enough to fit in six lines; omit surrounding quotation marks. Optionally emphasize one phrase.",
      ),
      contentRole(
        "attribution",
        true,
        "Name the supplied source accurately and concisely.",
      ),
    ],
    assetRoles: [],
    optionalDecorativeLayers: ["background", "procedural-decoration"],
    headlineMaximumLines: 6,
    safeAreaGuidance:
      "The quote block fills the quiet region of decoration that declares a job, otherwise the safe area.",
    authoringGuidance: [
      "Do not fabricate or paraphrase a quotation without explicit brief authority.",
      "Keep attribution as content data, not provenance evidence.",
      "The template draws the opening quotation mark; do not include one in the text.",
      "An accent emphasis phrase takes the accent from the quotation mark.",
      ...b2AuthoringGuidance,
    ],
  }),
  "statistic-card@1.3.0": templateContract({
    key: "statistic-card@1.3.0",
    template: { id: "statistic-card", version: "1.3.0" },
    compatibleSchemaVersions: b2SchemaVersions,
    compatibleFormats: commonFormats,
    compositionVariant: {
      id: "hero-statistic-roles",
      label: "Hero statistic with color roles",
      selection: "fixed-by-template-version",
      guidance:
        "The value fills the field; it carries the accent only if its ink fits the accent budget, otherwise an accent rule sits above it.",
    },
    contentRoles: [
      contentRole(
        "headline",
        false,
        "Use a short framing statement of at most two lines that does not repeat the label.",
      ),
      contentRole(
        "statistic",
        true,
        "Supply one value and its exact supporting label; omit the trend unless it adds new information.",
        statisticFields,
      ),
    ],
    assetRoles: [],
    optionalDecorativeLayers: ["background", "procedural-decoration"],
    headlineMaximumLines: 2,
    safeAreaGuidance:
      "The statistic block fills the quiet region of decoration that declares a job, otherwise the safe area.",
    authoringGuidance: [
      "Preserve the meaning and units of the supplied metric.",
      "Do not invent chart data or additional metrics.",
      "Avoid restating the value in the headline, label, and trend.",
      "The trend uses the signal role and tabular lining numerals.",
      ...b2AuthoringGuidance,
    ],
  }),
  "image-led-campaign@1.2.0": templateContract({
    key: "image-led-campaign@1.2.0",
    template: { id: "image-led-campaign", version: "1.2.0" },
    compatibleSchemaVersions: b2SchemaVersions,
    compatibleFormats: ["linkedin-landscape", "instagram-square", "instagram-portrait"],
    compositionVariant: {
      id: "subject-aware-overlay",
      label: "Copy beside the subject",
      selection: "fixed-by-template-version",
      guidance:
        "Full-bleed photograph; the copy column takes the largest free side of the safe area outside the declared subject region, over a local scrim.",
    },
    contentRoles: [
      contentRole("eyebrow", false, "Use a compact category or campaign cue."),
      contentRole("headline", true, "Write the primary message to fit in four lines."),
      contentRole("subtitle", false, "Add one concise supporting statement."),
      contentRole("cta", false, "Use a short action phrase."),
    ],
    assetRoles: [
      assetRole(
        "image",
        true,
        "Use an admitted raster with an explicit focal point and a subjectRegion around the product; inspect the exact image window.",
        {
          supportedFits: ["cover"],
          supportsFocalPoint: true,
          supportedTreatments: [
            "none",
            "dark-scrim",
            "light-scrim",
            "local-dark-scrim",
            "local-light-scrim",
          ],
        },
      ),
      assetRole(
        "logo",
        true,
        "Use an admitted raster brand mark with sufficient quiet space.",
        {
          supportedFits: ["contain"],
        },
      ),
    ],
    optionalDecorativeLayers: ["background"],
    headlineMaximumLines: 4,
    safeAreaGuidance:
      "Keep logo and copy inside the safe area and outside the subject region; only the photograph is full bleed.",
    authoringGuidance: [
      "Declare subjectRegion in source-image coordinates so the copy and the scrim avoid the product.",
      "Prefer a local scrim over a global one: it darkens only behind copy and never inside the subject.",
      "COPY_OVER_SUBJECT means no side had room; move the focal point or shorten the copy.",
      "Choose crop intent explicitly and review the returned crop evidence.",
      "Treat asset declarations as server-resolved references, never URLs or paths.",
      ...b2AuthoringGuidance,
    ],
  }),
} as const satisfies Record<
  Exclude<AuthoringTemplateKey, M1TemplateKey>,
  AuthoringTemplateContract
>;

type M1TemplateKey =
  | "quote-card@1.4.0"
  | "statistic-card@1.4.0"
  | "image-led-campaign@1.3.0"
  | "quote-card@1.5.0"
  | "statistic-card@1.5.0"
  | "image-led-campaign@1.4.0";

const authoringTemplateRegistryWithM1 = {
  ...baseAuthoringTemplateRegistry,
  "quote-card@1.4.0": m1Contract("quote-card@1.3.0", "quote-card@1.4.0", "1.4.0"),
  "statistic-card@1.4.0": m1Contract(
    "statistic-card@1.3.0",
    "statistic-card@1.4.0",
    "1.4.0",
  ),
  "image-led-campaign@1.3.0": m1Contract(
    "image-led-campaign@1.2.0",
    "image-led-campaign@1.3.0",
    "1.3.0",
  ),
  "quote-card@1.5.0": m1Contract("quote-card@1.3.0", "quote-card@1.5.0", "1.5.0", true),
  "statistic-card@1.5.0": m1Contract(
    "statistic-card@1.3.0",
    "statistic-card@1.5.0",
    "1.5.0",
    true,
  ),
  "image-led-campaign@1.4.0": m1Contract(
    "image-led-campaign@1.2.0",
    "image-led-campaign@1.4.0",
    "1.4.0",
    true,
  ),
} as const satisfies Record<AuthoringTemplateKey, AuthoringTemplateContract>;

/**
 * An M1 version: its B2 base's contract on schema 1.8.0 and the M1 type. An
 * M3 version (`m3`) adds the M3 line-breaking guidance.
 */
function m1Contract(
  baseKey: "quote-card@1.3.0" | "statistic-card@1.3.0" | "image-led-campaign@1.2.0",
  key: AuthoringTemplateKey,
  version: "1.3.0" | "1.4.0" | "1.5.0",
  m3 = false,
): AuthoringTemplateContract {
  const base = baseAuthoringTemplateRegistry[baseKey];
  return {
    ...base,
    key,
    template: { id: base.template.id, version },
    compatibleSchemaVersions: m1SchemaVersions,
    authoringGuidance: [
      ...base.authoringGuidance,
      ...m1AuthoringGuidance,
      ...(m3 ? m3AuthoringGuidance : []),
    ],
  };
}

export const AUTHORING_TEMPLATE_REGISTRY = deepFreeze(authoringTemplateRegistryWithM1);

function issue(
  code: AuthoringIssueCode,
  category: AuthoringIssueCategory,
  action: AuthoringIssueAction,
  guidance: string,
): AuthoringIssueMetadata {
  return { code, category, action, guidance };
}

export const AUTHORING_ISSUE_REGISTRY = deepFreeze({
  DOCUMENT_SET_INVALID: issue(
    "DOCUMENT_SET_INVALID",
    "document",
    "repair-document-structure",
    "Supply between one and eight candidate design documents.",
  ),
  DOCUMENT_STRUCTURE_INVALID: issue(
    "DOCUMENT_STRUCTURE_INVALID",
    "document",
    "repair-document-structure",
    "Repair the candidate to match the strict DesignDocument schema.",
  ),
  COPY_REQUIRED: issue(
    "COPY_REQUIRED",
    "copy",
    "add-required-copy",
    "Supply non-empty copy for the referenced content field.",
  ),
  COPY_TOO_LONG: issue(
    "COPY_TOO_LONG",
    "copy",
    "shorten-copy",
    "Shorten the referenced copy to its published hard bound.",
  ),
  TEMPLATE_INCOMPATIBLE: issue(
    "TEMPLATE_INCOMPATIBLE",
    "template",
    "choose-compatible-template",
    "Choose an exact template version and format published by the authoring contract.",
  ),
  REQUIRED_ROLE_MISSING: issue(
    "REQUIRED_ROLE_MISSING",
    "role",
    "add-required-role",
    "Add the required visible semantic role.",
  ),
  UNSUPPORTED_ROLE: issue(
    "UNSUPPORTED_ROLE",
    "role",
    "remove-unsupported-role",
    "Remove the visible role or choose a template version that supports it.",
  ),
  DUPLICATE_ROLE: issue(
    "DUPLICATE_ROLE",
    "role",
    "remove-duplicate-role",
    "Keep at most one visible layer for this semantic role.",
  ),
  CONFLICTING_ROLES: issue(
    "CONFLICTING_ROLES",
    "role",
    "choose-one-role",
    "Keep only one of the mutually exclusive semantic roles.",
  ),
  ASSET_FIT_UNSUPPORTED: issue(
    "ASSET_FIT_UNSUPPORTED",
    "asset",
    "choose-supported-asset-fit",
    "Use the asset fit required by the selected template version.",
  ),
  ASSET_SUITABILITY_RISK: issue(
    "ASSET_SUITABILITY_RISK",
    "asset",
    "replace-unsuitable-asset",
    "Review or replace the asset using the renderer's suitability evidence.",
  ),
  CROP_CONFIGURATION_INVALID: issue(
    "CROP_CONFIGURATION_INVALID",
    "crop",
    "adjust-focal-point",
    "Use a normalized focal point and review the deterministic crop evidence.",
  ),
  CONTRAST_INSUFFICIENT: issue(
    "CONTRAST_INSUFFICIENT",
    "contrast",
    "improve-contrast",
    "Adjust brand colors, imagery, or the closed treatment and review contrast evidence.",
  ),
  SAFE_AREA_RISK: issue(
    "SAFE_AREA_RISK",
    "safe-area",
    "move-content-inside-safe-area",
    "Revise the content or safe-area-compatible composition until all semantic content fits.",
  ),
  TEXT_OVERFLOW: issue(
    "TEXT_OVERFLOW",
    "copy",
    "resolve-text-overflow",
    "Shorten the copy or choose a compatible template without silently deleting text.",
  ),
  COPY_RHYTHM_REVIEW: issue(
    "COPY_RHYTHM_REVIEW",
    "copy",
    "review-copy-rhythm",
    "Review the final line and revise the copy rhythm if the orphan is distracting.",
  ),
  TEXT_LAYOUT_UNSUPPORTED: issue(
    "TEXT_LAYOUT_UNSUPPORTED",
    "text-layout",
    "replace-unsupported-text",
    "Use text supported by the pinned layout policy for this release.",
  ),
  MISSING_GLYPH: issue(
    "MISSING_GLYPH",
    "text-layout",
    "supply-font-coverage",
    "Select an admitted font that covers every required glyph.",
  ),
  BRAND_POLICY_CONFLICT: issue(
    "BRAND_POLICY_CONFLICT",
    "brand",
    "choose-brand-compliant-value",
    "Choose a value allowed by the immutable brand snapshot.",
  ),
  BRAND_PREFERENCE_REVIEW: issue(
    "BRAND_PREFERENCE_REVIEW",
    "brand",
    "review-brand-preference",
    "Review the non-preferred style before accepting the direction.",
  ),
  QUIET_REGION_RISK: issue(
    "QUIET_REGION_RISK",
    "safe-area",
    "move-decoration-outside-quiet-region",
    "Move procedural detail away from the semantic quiet region.",
  ),
  QUALITY_REVIEW_REQUIRED: issue(
    "QUALITY_REVIEW_REQUIRED",
    "document",
    "review-quality-evidence",
    "Review the bounded Core quality evidence before accepting the candidate.",
  ),
} as const satisfies Record<AuthoringIssueCode, AuthoringIssueMetadata>);

function deepFreeze<Value>(value: Value): Value {
  if (typeof value !== "object" || value === null) {
    return value;
  }
  for (const child of Object.values(value)) {
    deepFreeze(child);
  }
  return Object.isFrozen(value) ? value : Object.freeze(value);
}
