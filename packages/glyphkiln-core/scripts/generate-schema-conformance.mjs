import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import prettier from "prettier";

const root = new URL("../", import.meta.url);
const outputDirectory = new URL("fixtures/schema-conformance/", root);
const mode = parseMode(process.argv.slice(2));
const base = JSON.parse(
  await readFile(new URL("examples/product-announcement.json", root), "utf8"),
);
const imageLed = JSON.parse(
  await readFile(new URL("examples/image-led-campaign.json", root), "utf8"),
);
const benefitProof = JSON.parse(
  await readFile(new URL("examples/benefit-proof.json", root), "utf8"),
);
const comparison = JSON.parse(
  await readFile(new URL("examples/comparison.json", root), "utf8"),
);
const panels = JSON.parse(
  await readFile(new URL("examples/problem-solution.json", root), "utf8"),
);
const b2Campaign = JSON.parse(
  await readFile(
    new URL("tests/visual/baselines/image-led-campaign-local-square.design.json", root),
    "utf8",
  ),
);
const b2Statistic = JSON.parse(
  await readFile(
    new URL("tests/visual/baselines/statistic-card-roles.design.json", root),
    "utf8",
  ),
);
const m1Quote = withM1Headline(
  JSON.parse(
    await readFile(new URL("tests/visual/m1/quote-card-m1.design.json", root), "utf8"),
  ),
);
/** DesignDocument 1.8.0 font-model fields on the quote-card@1.4.0 headline. */
function withM1Headline(document) {
  const headline = document.layers.find((layer) => layer.type === "headline");
  headline.axes = { wght: 500 };
  headline.opticalSizing = "auto";
  return document;
}
function mutateB2(source, callback) {
  const document = structuredClone(source);
  callback(document);
  return document;
}
const cases = [
  {
    name: "b2-craft-valid",
    document: structuredClone(b2Campaign),
    jsonSchemaValid: true,
    runtimeValid: true,
  },
  {
    name: "b2-color-roles-valid",
    document: structuredClone(b2Statistic),
    jsonSchemaValid: true,
    runtimeValid: true,
  },
  {
    name: "b2-craft-legacy",
    document: { ...structuredClone(b2Campaign), schemaVersion: "1.6.0" },
    jsonSchemaValid: false,
    runtimeValid: false,
  },
  {
    name: "b2-color-roles-legacy",
    document: { ...structuredClone(b2Statistic), schemaVersion: "1.6.0" },
    jsonSchemaValid: false,
    runtimeValid: false,
  },
  {
    name: "b2-emphasis-phrase-missing",
    document: mutateB2(b2Campaign, (document) => {
      document.layers.find((layer) => layer.type === "headline").emphasis = [
        { phrase: "not in the headline", style: "accent" },
      ];
    }),
    jsonSchemaValid: true,
    runtimeValid: false,
  },
  {
    name: "b2-emphasis-phrase-inside-word",
    document: mutateB2(b2Campaign, (document) => {
      const headline = document.layers.find((layer) => layer.type === "headline");
      const word = headline.text.split(/\s+/).find((candidate) => candidate.length > 4);
      headline.emphasis = [{ phrase: word.slice(1, -1), style: "accent" }];
    }),
    jsonSchemaValid: true,
    runtimeValid: false,
  },
  {
    name: "b2-emphasis-style-unknown",
    document: mutateB2(b2Campaign, (document) => {
      document.layers.find((layer) => layer.type === "headline").emphasis = [
        { phrase: "fired into form.", style: "underline" },
      ];
    }),
    jsonSchemaValid: false,
    runtimeValid: false,
  },
  {
    name: "b2-subject-region-sum",
    document: mutateB2(b2Campaign, (document) => {
      document.layers.find((layer) => layer.type === "image").subjectRegion.x = 0.9;
    }),
    jsonSchemaValid: true,
    runtimeValid: false,
  },
  {
    name: "b2-accent-budget-excess",
    document: mutateB2(b2Statistic, (document) => {
      document.brand.colorRoles.accentAreaBudget = 0.5;
    }),
    jsonSchemaValid: false,
    runtimeValid: false,
  },
  ...[comparison, panels].flatMap((document) => [
    {
      name: `${document.template.id}-valid`,
      document: structuredClone(document),
      jsonSchemaValid: true,
      runtimeValid: true,
    },
    {
      name: `${document.template.id}-legacy`,
      document: { ...structuredClone(document), schemaVersion: "1.5.0" },
      jsonSchemaValid: false,
      runtimeValid: false,
    },
  ]),
  {
    name: "comparison-excess-rows",
    document: {
      ...structuredClone(comparison),
      layers: [
        {
          id: "table",
          type: "comparison-table",
          visible: true,
          leftLabel: "First",
          rightLabel: "Second",
          rows: Array.from({ length: 4 }, () => ({
            label: "Criterion",
            left: "A",
            right: "B",
          })),
        },
      ],
    },
    jsonSchemaValid: false,
    runtimeValid: false,
  },
  {
    name: "problem-solution-blank-copy",
    document: {
      ...structuredClone(panels),
      layers: [
        {
          id: "panels",
          type: "problem-solution",
          visible: true,
          problemTitle: "Problem",
          problem: " ",
          solutionTitle: "Solution",
          solution: "Supplied solution",
        },
      ],
    },
    jsonSchemaValid: false,
    runtimeValid: false,
  },

  {
    name: "benefit-proof-valid",
    document: structuredClone(benefitProof),
    jsonSchemaValid: true,
    runtimeValid: true,
  },
  {
    name: "benefit-proof-legacy",
    document: { ...structuredClone(benefitProof), schemaVersion: "1.4.0" },
    jsonSchemaValid: false,
    runtimeValid: false,
  },
  {
    name: "benefit-proof-too-many",
    document: {
      ...structuredClone(benefitProof),
      layers: [
        {
          id: "benefits",
          type: "benefit-list",
          visible: true,
          items: Array(4).fill({ title: "Feature" }),
        },
      ],
    },
    jsonSchemaValid: false,
    runtimeValid: false,
  },
  {
    name: "benefit-proof-blank-title",
    document: {
      ...structuredClone(benefitProof),
      layers: [
        {
          id: "benefits",
          type: "benefit-list",
          visible: true,
          items: [{ title: " " }],
        },
      ],
    },
    jsonSchemaValid: false,
    runtimeValid: false,
  },

  {
    name: "m1-font-model-valid",
    document: structuredClone(m1Quote),
    jsonSchemaValid: true,
    runtimeValid: true,
  },
  {
    name: "m1-font-model-legacy",
    document: { ...structuredClone(m1Quote), schemaVersion: "1.7.0" },
    jsonSchemaValid: false,
    runtimeValid: false,
  },
  {
    name: "m1-axes-limit",
    document: mutateB2(m1Quote, (document) => {
      const layer = document.layers.find((candidate) => candidate.type === "headline");
      layer.axes = Object.fromEntries(
        ["wght", "wdth", "opsz", "slnt", "ital", "GRAD", "XTRA", "YOPQ", "YTUC"].map(
          (tag) => [tag, 1],
        ),
      );
    }),
    jsonSchemaValid: true,
    runtimeValid: false,
  },
  {
    name: "valid",
    document: structuredClone(base),
    jsonSchemaValid: true,
    runtimeValid: true,
  },
  {
    name: "duplicate-layer-id",
    document: mutate((document) => {
      document.layers[1].id = document.layers[0].id;
    }),
    jsonSchemaValid: true,
    runtimeValid: false,
  },
  {
    name: "quiet-region-sum",
    document: mutate((document) => {
      const layer = document.layers.find(
        (candidate) => candidate.type === "procedural-decoration",
      );
      layer.quietRegion.x = 0.8;
      layer.quietRegion.width = 0.3;
    }),
    jsonSchemaValid: true,
    runtimeValid: false,
  },
  {
    name: "current-valid",
    document: mutateImageLed(() => {}),
    jsonSchemaValid: true,
    runtimeValid: true,
  },
  {
    name: "current-mislabeled-as-legacy",
    document: mutateImageLed((document) => {
      document.schemaVersion = "1.3.0";
    }),
    jsonSchemaValid: false,
    runtimeValid: false,
  },
];

const generatedFiles = [];
for (const entry of cases) {
  entry.document.id = `schema-conformance-${entry.name}`;
  generatedFiles.push({
    name: `${entry.name}.json`,
    contents: await prettier.format(JSON.stringify(entry.document), {
      parser: "json",
    }),
  });
}
generatedFiles.push({
  name: "expectations.json",
  contents: await prettier.format(
    JSON.stringify(
      Object.fromEntries(
        cases.map(({ name, jsonSchemaValid, runtimeValid }) => [
          name,
          { jsonSchemaValid, runtimeValid },
        ]),
      ),
    ),
    { parser: "json" },
  ),
});

if (mode === "verify") {
  const expectedFileNames = new Set(generatedFiles.map((file) => file.name));
  const staleFiles = (await readJsonFileNames(outputDirectory)).filter(
    (name) => !expectedFileNames.has(name),
  );
  for (const file of generatedFiles) {
    try {
      const current = await readFile(new URL(file.name, outputDirectory), "utf8");
      if (current !== file.contents) staleFiles.push(file.name);
    } catch (error) {
      if (isNodeError(error) && error.code === "ENOENT") {
        staleFiles.push(file.name);
        continue;
      }
      throw error;
    }
  }
  if (staleFiles.length > 0) {
    process.stderr.write(
      `Schema conformance artifacts are stale: ${staleFiles.join(", ")}\n`,
    );
    process.exitCode = 1;
  } else {
    process.stdout.write(
      `Verified ${cases.length} schema conformance documents and expectations.\n`,
    );
  }
} else {
  await mkdir(outputDirectory, { recursive: true });
  for (const file of generatedFiles) {
    await writeFile(new URL(file.name, outputDirectory), file.contents, "utf8");
  }
  process.stdout.write(`Wrote ${cases.length} schema conformance documents.\n`);
}

function mutate(callback) {
  const document = structuredClone(base);
  callback(document);
  return document;
}

function mutateImageLed(callback) {
  const document = structuredClone(imageLed);
  callback(document);
  return document;
}

function parseMode(args) {
  if (args.length === 0) return "update";
  if (args.length === 1 && args[0] === "--verify") return "verify";
  throw new Error("Usage: generate-schema-conformance.mjs [--verify]");
}

function isNodeError(error) {
  return error instanceof Error && "code" in error;
}

async function readJsonFileNames(directory) {
  try {
    return (await readdir(directory)).filter((name) => name.endsWith(".json")).sort();
  } catch (error) {
    if (isNodeError(error) && error.code === "ENOENT") return [];
    throw error;
  }
}
