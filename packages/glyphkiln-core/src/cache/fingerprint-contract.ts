import type { OutputFormat } from "../domain/types.js";
import {
  GlyphkilnError,
  LEGACY_RENDERER_VERSION,
  RENDERER_NAME,
  RENDERER_VERSION,
  type RendererVersion,
} from "../domain/types.js";
import type { DesignDocument } from "../schema/index.js";
import { getFormatDimensions } from "../formats/index.js";
import { TYPOGRAPHY_POLICY } from "../typography/policy.js";
import { FOCAL_CROP_POLICY_VERSION } from "../assets/focal-crop.js";
import {
  IMAGE_CONTRAST_POLICY_VERSION,
  IMAGE_TREATMENT_POLICY_VERSION,
} from "../assets/image-policy.js";
import { canonicalJson } from "./canonical-json.js";
import { templatePolicyVersions } from "./template-policies.js";

export const RENDER_CONFIGURATION = Object.freeze({
  svgNumericPrecision: 3,
  rasterizer: "@resvg/resvg-js@2.6.2",
  loadSystemFonts: false,
  textRendering: "geometricPrecision",
  imageRendering: "optimizeQuality",
  typographyPolicy: TYPOGRAPHY_POLICY,
  focalCropPolicy: FOCAL_CROP_POLICY_VERSION,
  imageTreatmentPolicy: IMAGE_TREATMENT_POLICY_VERSION,
  imageContrastPolicy: IMAGE_CONTRAST_POLICY_VERSION,
});

export type RenderFingerprintFont = {
  family: string;
  weight: number;
  style: string;
  sha256: string;
  /** Font identity v2 (renderer 0.6.0): variation coordinates and matching. */
  coordinates?: Readonly<Record<string, number>>;
  namedInstance?: string;
  role?: string;
  scale?: number;
  baselineShift?: number;
};

type RenderFingerprintBaseInput = {
  document: DesignDocument;
  outputFormat: OutputFormat;
  assetHashes: readonly string[];
  proceduralAlgorithmVersions: Readonly<Record<string, string>>;
  rendererConfiguration?: Readonly<Record<string, unknown>>;
  /**
   * Derived from `rendererConfiguration`: renderer 0.6.0 when it carries the
   * M1 typography policy (`typographyPolicy.m1`), else the legacy renderer.
   * An explicit value must agree with that, so a payload cannot record one
   * renderer and the other's configuration.
   */
  rendererVersion?: RendererVersion;
};

export type RenderFingerprintInput = RenderFingerprintBaseInput &
  (
    | {
        fonts: readonly RenderFingerprintFont[];
        fontHashes?: never;
      }
    | {
        fontHashes: readonly string[];
        fonts?: never;
      }
  );

export function createRenderFingerprintPayload(input: RenderFingerprintInput) {
  const pixelDocument = Object.fromEntries(
    Object.entries(input.document).filter(
      ([key]) => key !== "id" && key !== "metadata",
    ),
  );
  const templatePolicies = templatePolicyVersions(input.document.template);
  return {
    designDocument: pixelDocument,
    dimensions: getFormatDimensions(input.document.format),
    template: input.document.template,
    renderer: {
      name: RENDERER_NAME,
      version: fingerprintRendererVersion(input),
    },
    proceduralAlgorithmVersions: input.proceduralAlgorithmVersions,
    // Present only for template versions that pin extra policies, so every
    // other fingerprint keeps its exact payload.
    ...(templatePolicies === undefined ? {} : { templatePolicies }),
    assetHashes: [...input.assetHashes].sort(),
    fonts:
      input.fonts === undefined
        ? [...input.fontHashes].sort()
        : [...input.fonts].sort(compareCanonical),
    outputFormat: input.outputFormat,
    rendererConfiguration: input.rendererConfiguration ?? RENDER_CONFIGURATION,
  };
}

function fingerprintRendererVersion(
  input: RenderFingerprintBaseInput,
): RendererVersion {
  const typographyPolicy = input.rendererConfiguration?.["typographyPolicy"];
  const m1 =
    typeof typographyPolicy === "object" &&
    typographyPolicy !== null &&
    "m1" in typographyPolicy &&
    typographyPolicy.m1 !== undefined;
  const derived = m1 ? RENDERER_VERSION : LEGACY_RENDERER_VERSION;
  if (input.rendererVersion !== undefined && input.rendererVersion !== derived) {
    throw new GlyphkilnError(
      `Renderer ${input.rendererVersion} does not match a renderer configuration ${m1 ? "with" : "without"} the M1 typography policy.`,
      "FINGERPRINT_RENDERER_MISMATCH",
      { rendererVersion: input.rendererVersion, expected: derived },
    );
  }
  return derived;
}

function compareCanonical(
  left: RenderFingerprintFont,
  right: RenderFingerprintFont,
): number {
  const leftJson = canonicalJson(left);
  const rightJson = canonicalJson(right);
  return leftJson < rightJson ? -1 : leftJson > rightJson ? 1 : 0;
}
