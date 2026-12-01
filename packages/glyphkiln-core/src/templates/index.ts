import {
  testimonialEvidenceTemplate,
  comparisonTemplate,
  problemSolutionTemplate,
  offerUrgencyTemplate,
} from "./static-ad-families.js";
import {
  GlyphkilnError,
  SUPPORTED_DESIGN_DOCUMENT_VERSIONS,
  type QualityIssue,
} from "../domain/types.js";
import { preferBreakAfterOf } from "../schema/design-document.js";
import type { DesignDocument, TemplateId } from "../schema/index.js";
import {
  balancedEditorialCampaignTemplate,
  balancedImageCarouselTemplate,
  imageCarouselTemplate,
  splitEditorialCampaignTemplate,
} from "./image-editorial.js";
import { articleCoverTemplate } from "./article-cover.js";
import {
  quoteCardRolesTemplate,
  statisticCardRolesTemplate,
} from "./editorial-roles.js";
import {
  quoteCardTypographicTemplate,
  statisticCardHeroTemplate,
} from "./editorial-fill.js";
import {
  imageLedCampaignTemplate,
  imageLedCampaignV1_0_0Template,
} from "./image-led-campaign.js";
import { imageLedCampaignLocalTemplate } from "./image-led-campaign-local.js";
import { benefitProofTemplate } from "./benefit-proof.js";
import { productOfferTemplate } from "./product-offer.js";
import { productAnnouncementTemplate } from "./product-announcement.js";
import { quoteCardTemplate } from "./quote-card.js";
import { statisticCardTemplate } from "./statistic-card.js";
import { tiktokCarouselSlideTemplate } from "./tiktok-carousel-slide.js";
import { tiktokCarouselSlideV1_0_1Template } from "./tiktok-carousel-slide-v1-0-1.js";
import { tiktokCarouselSlideV1_0_3Template } from "./tiktok-carousel-slide-v1-0-3.js";
import { tiktokCarouselSlideV1_0_4Template } from "./tiktok-carousel-slide-v1-0-4.js";
import {
  imageLedCampaignM1Template,
  quoteCardM1Template,
  statisticCardM1Template,
} from "./typography-m1.js";
import {
  imageLedCampaignM3Template,
  quoteCardM3Template,
  statisticCardM3Template,
} from "./typography-m3.js";
import { usesM1Engine, type TemplateDefinition } from "./types.js";

export const TEMPLATE_REGISTRY: Readonly<Record<TemplateId, TemplateDefinition>> =
  Object.freeze({
    "testimonial-evidence": testimonialEvidenceTemplate,
    comparison: comparisonTemplate,
    "problem-solution": problemSolutionTemplate,
    "offer-urgency": offerUrgencyTemplate,
    "benefit-proof": benefitProofTemplate,
    "product-announcement": productOfferTemplate,
    "statistic-card": statisticCardTemplate,
    "quote-card": quoteCardTemplate,
    "article-cover": articleCoverTemplate,
    "tiktok-carousel-slide": balancedImageCarouselTemplate,
    "image-led-campaign": balancedEditorialCampaignTemplate,
  });

const TEMPLATE_VERSION_REGISTRY: Readonly<
  Record<TemplateId, readonly TemplateDefinition[]>
> = Object.freeze({
  "testimonial-evidence": Object.freeze([testimonialEvidenceTemplate]),
  comparison: Object.freeze([comparisonTemplate]),
  "problem-solution": Object.freeze([problemSolutionTemplate]),
  "offer-urgency": Object.freeze([offerUrgencyTemplate]),
  "benefit-proof": Object.freeze([benefitProofTemplate]),
  "product-announcement": Object.freeze([
    productAnnouncementTemplate,
    productOfferTemplate,
  ]),
  "statistic-card": Object.freeze([
    statisticCardTemplate,
    statisticCardHeroTemplate,
    statisticCardRolesTemplate,
    statisticCardM1Template,
    statisticCardM3Template,
  ]),
  "quote-card": Object.freeze([
    quoteCardTemplate,
    quoteCardTypographicTemplate,
    quoteCardRolesTemplate,
    quoteCardM1Template,
    quoteCardM3Template,
  ]),
  "article-cover": Object.freeze([articleCoverTemplate]),
  "tiktok-carousel-slide": Object.freeze([
    tiktokCarouselSlideV1_0_1Template,
    tiktokCarouselSlideTemplate,
    tiktokCarouselSlideV1_0_3Template,
    tiktokCarouselSlideV1_0_4Template,
    imageCarouselTemplate,
    balancedImageCarouselTemplate,
  ]),
  "image-led-campaign": Object.freeze([
    imageLedCampaignV1_0_0Template,
    imageLedCampaignTemplate,
    splitEditorialCampaignTemplate,
    balancedEditorialCampaignTemplate,
    imageLedCampaignLocalTemplate,
    imageLedCampaignM1Template,
    imageLedCampaignM3Template,
  ]),
});

export function getTemplate(document: DesignDocument): TemplateDefinition {
  const template = TEMPLATE_VERSION_REGISTRY[document.template.id].find(
    (candidate) => candidate.version === document.template.version,
  );
  if (template === undefined) {
    const currentTemplate = TEMPLATE_REGISTRY[document.template.id];
    throw new GlyphkilnError(
      `Unsupported template version ${document.template.id}@${document.template.version}.`,
      "UNSUPPORTED_TEMPLATE_VERSION",
      { supportedVersion: currentTemplate.version },
    );
  }
  if (
    template.minimumSchemaVersion !== undefined &&
    SUPPORTED_DESIGN_DOCUMENT_VERSIONS.indexOf(document.schemaVersion) <
      SUPPORTED_DESIGN_DOCUMENT_VERSIONS.indexOf(template.minimumSchemaVersion)
  ) {
    throw new GlyphkilnError(
      `Template "${template.id}@${template.version}" requires DesignDocument ${template.minimumSchemaVersion} or later; the document is ${document.schemaVersion}.`,
      "TEMPLATE_SCHEMA_VERSION_UNSUPPORTED",
      {
        templateId: template.id,
        templateVersion: template.version,
        schemaVersion: document.schemaVersion,
        minimumSchemaVersion: template.minimumSchemaVersion,
      },
    );
  }
  if (!template.supportedFormats.includes(document.format)) {
    throw new GlyphkilnError(
      `Template "${template.id}" does not support format "${document.format}".`,
      "UNSUPPORTED_TEMPLATE_FORMAT",
    );
  }
  return template;
}

export function checkTemplateRequirements(
  document: DesignDocument,
  template: TemplateDefinition,
): QualityIssue[] {
  const visibleLayers = document.layers.filter((layer) => layer.visible);
  const visibleTypes = new Set(visibleLayers.map((layer) => layer.type));
  const issues: QualityIssue[] = template.requiredLayers
    .filter((type) => !visibleTypes.has(type))
    .map((type) => ({
      code: "REQUIRED_LAYER_MISSING",
      severity: "error",
      message: `Template "${template.id}" requires a visible "${type}" layer.`,
      details: { templateId: template.id, layerType: type },
    }));
  const supportedTypes = new Set(template.supportedLayers);
  for (const layer of visibleLayers) {
    if (!supportedTypes.has(layer.type)) {
      issues.push({
        code: "UNSUPPORTED_VISIBLE_LAYER",
        severity: "error",
        message: `Template "${template.id}" does not implement visible "${layer.type}" layers.`,
        layerId: layer.id,
        details: { templateId: template.id, layerType: layer.type },
      });
    }
  }
  const firstLayerByType = new Map<DesignDocument["layers"][number]["type"], string>();
  for (const layer of visibleLayers) {
    const firstLayerId = firstLayerByType.get(layer.type);
    if (firstLayerId === undefined) {
      firstLayerByType.set(layer.type, layer.id);
      continue;
    }
    issues.push({
      code: "DUPLICATE_VISIBLE_LAYER",
      severity: "error",
      message: `Template "${template.id}" accepts only one visible "${layer.type}" layer.`,
      layerId: layer.id,
      details: { templateId: template.id, layerType: layer.type, firstLayerId },
    });
  }
  for (const group of template.mutuallyExclusiveLayers ?? []) {
    const present = visibleLayers.filter((layer) => group.includes(layer.type));
    for (const layer of present.slice(1)) {
      issues.push({
        code: "CONFLICTING_VISIBLE_LAYERS",
        severity: "error",
        message: `Template "${template.id}" does not accept "${layer.type}" with "${present[0]!.type}".`,
        layerId: layer.id,
        details: {
          templateId: template.id,
          layerTypes: present.map((item) => item.type),
        },
      });
    }
  }
  issues.push(...checkTemplateCapabilities(document, visibleLayers, template));
  issues.push(...checkRoleFontModel(document, template));
  for (const requirement of template.requiredAssetFits ?? []) {
    const layer = visibleLayers.find(
      (candidate) => candidate.type === requirement.layerType,
    );
    if (layer === undefined || !("fit" in layer) || layer.fit === requirement.fit) {
      continue;
    }
    issues.push({
      code: "ASSET_FIT_REQUIRED",
      severity: "error",
      message: `Template "${template.id}" requires "${requirement.layerType}" layers to use ${requirement.fit} fitting.`,
      layerId: layer.id,
      details: {
        templateId: template.id,
        layerType: requirement.layerType,
        expected: requirement.fit,
        actual: layer.fit,
      },
    });
  }
  return issues;
}

const ROLE_FONT_MODEL_FIELDS = [
  "axes",
  "namedInstance",
  "opticalSizing",
  "opsz",
  "fallback",
  "scriptFaces",
] as const;

/**
 * Brand typography roles may carry the 1.8.0 font model, but only templates
 * on the M1 typography read it. On any other version the fields would have
 * no effect, so they fail explicitly, like the layer fields.
 */
function checkRoleFontModel(
  document: DesignDocument,
  template: TemplateDefinition,
): QualityIssue[] {
  if (usesM1Engine(template.typography)) return [];
  const typography = document.brand.typography;
  if (!("roles" in typography) || typography.roles === undefined) return [];
  const issues: QualityIssue[] = [];
  for (const [role, definition] of Object.entries(typography.roles)) {
    const values = definition as Readonly<Record<string, unknown>>;
    const fields = ROLE_FONT_MODEL_FIELDS.filter(
      (field) => values[field] !== undefined,
    );
    if (fields.length === 0) continue;
    issues.push({
      code: "TEMPLATE_FEATURE_UNSUPPORTED",
      severity: "error",
      message: `Template "${template.id}@${template.version}" does not implement the font model (${fields.join(", ")}) on the "${role}" typography role.`,
      details: {
        templateId: template.id,
        templateVersion: template.version,
        role,
        fields,
        feature: "fontModel",
      },
    });
  }
  return issues;
}

function checkTemplateCapabilities(
  document: DesignDocument,
  visibleLayers: readonly DesignDocument["layers"][number][],
  template: TemplateDefinition,
): QualityIssue[] {
  const capabilities = template.capabilities ?? {};
  const issues: QualityIssue[] = [];
  const unsupported = (layerId: string, layerType: string, feature: string): void => {
    issues.push({
      code: "TEMPLATE_FEATURE_UNSUPPORTED",
      severity: "error",
      message: `Template "${template.id}@${template.version}" does not implement "${feature}" on "${layerType}" layers.`,
      layerId,
      details: {
        templateId: template.id,
        templateVersion: template.version,
        layerType,
        feature,
      },
    });
  };
  if (
    "colorRoles" in document.brand &&
    document.brand.colorRoles !== undefined &&
    capabilities.colorRoles !== true
  ) {
    issues.push({
      code: "TEMPLATE_FEATURE_UNSUPPORTED",
      severity: "error",
      message: `Template "${template.id}@${template.version}" does not implement brand "colorRoles".`,
      details: {
        templateId: template.id,
        templateVersion: template.version,
        feature: "colorRoles",
      },
    });
  }
  for (const layer of visibleLayers) {
    if (
      layer.type === "procedural-decoration" &&
      "job" in layer &&
      layer.job !== undefined &&
      capabilities.decorationJob !== true
    ) {
      unsupported(layer.id, layer.type, "job");
    }
    if ("emphasis" in layer && layer.emphasis !== undefined) {
      if (!(capabilities.textEmphasis ?? []).some((type) => type === layer.type)) {
        unsupported(layer.id, layer.type, "emphasis");
      }
    }
    if (
      ("axes" in layer && layer.axes !== undefined) ||
      ("namedInstance" in layer && layer.namedInstance !== undefined) ||
      ("opticalSizing" in layer && layer.opticalSizing !== undefined) ||
      ("opsz" in layer && layer.opsz !== undefined)
    ) {
      if (!(capabilities.fontModel ?? []).some((type) => type === layer.type)) {
        unsupported(layer.id, layer.type, "fontModel");
      }
    }
    if (
      preferBreakAfterOf("keepTogether" in layer ? layer.keepTogether : undefined)
        .length > 0
    ) {
      if (!(capabilities.preferredBreaks ?? []).some((type) => type === layer.type)) {
        unsupported(layer.id, layer.type, "preferBreakAfter");
      }
    }
    if ("openType" in layer && layer.openType !== undefined) {
      if (!(capabilities.openTypeFeatures ?? []).some((type) => type === layer.type)) {
        unsupported(layer.id, layer.type, "openType");
      }
    }
    if (layer.type !== "image") continue;
    if (
      "treatment" in layer &&
      (layer.treatment === "local-dark-scrim" ||
        layer.treatment === "local-light-scrim") &&
      capabilities.localImageTreatments !== true
    ) {
      unsupported(layer.id, layer.type, `treatment:${layer.treatment}`);
    }
    if (
      "subjectRegion" in layer &&
      layer.subjectRegion !== undefined &&
      capabilities.subjectRegion !== true
    ) {
      unsupported(layer.id, layer.type, "subjectRegion");
    }
  }
  return issues;
}

export type {
  TemplateDefinition,
  TemplateRenderContext,
  TemplateRenderResult,
} from "./types.js";
