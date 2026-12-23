// Inspired by Santal 33, built for a kitchen bench and a 0.01 g scale.
import { mkdirSync, writeFileSync } from "node:fs";

const formula: Array<[string, Array<[string, number]>]> = [
  [
    "TOP",
    [
      ["cardamom EO", 0.45],
      ["elemi EO", 0.45],
      ["violet leaf absolute", 0.1],
    ],
  ],
  [
    "HEART",
    [
      ["alpha-ionone", 1],
      ["orris butter (15% irones)", 0.3],
      ["cypriol EO", 0.5],
      ["Atlas cedarwood EO", 0.7],
    ],
  ],
  [
    "BASE",
    [
      ["sandalwood EO", 2.3],
      ["Polysantol", 1],
      ["Iso E Super", 1.6],
      ["ambroxan 10% in DPG", 0.8],
      ["Suederal LT leather accord", 0.45],
      ["rectified birch tar", 0.05],
      ["galaxolide 50%", 0.3],
    ],
  ],
];

function section(label: string, parts: Array<[string, number]>): string {
  const subtotal = parts.reduce((sum, part) => sum + part[1], 0);
  const list = parts.map(([n, g]) => `${n} ${g.toFixed(2)}`).join("; ");
  return `${label} ${subtotal.toFixed(2)} g: ${list}.`;
}

const batchGrams = formula
  .flatMap(([, parts]) => parts)
  .reduce((sum, [, grams]) => sum + grams, 0);
if (Math.abs(batchGrams - 10) > 1e-9) {
  throw new Error(`concentrate totals ${batchGrams} g, expected 10 g`);
}

const paragraphs = [
  "Santal 33 inspired formula (grams; 10.00 g concentrate)",
  ...formula.map(([label, parts]) => section(label, parts)),
  "Warm creamy sandalwood, powdery iris-violet, dry papyrus-wood, green cardamom, smoky leather.",
  "Dilution (20% eau de parfum): 2.00 g concentrate + 8.00 g perfumer's alcohol.",
  "Weigh base, heart, then top into amber glass, warming thick materials only until pourable. Swirl, cap, rest 7 days dark. Add alcohol; macerate 3-4 weeks, shaking gently every few days. Chill/filter only if cloudy, rest 48 hours, bottle.",
  "Safety: patch-test one spray inside the elbow, wait 24-48 hours, skip it if skin itches or reddens. Avoid eyes/broken skin, children and flame; check IFRA limits before scaling.",
];
const output = paragraphs.join("\n");
if (output.length > 1000) throw new Error(`${output.length} characters > 1000`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", output + "\n", "utf8");
console.log(`OK ${batchGrams.toFixed(2)} g batch, ${output.length} characters`);
