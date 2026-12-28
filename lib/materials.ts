// What a product is made of, read from the vendor's "Material" answer in the
// product form (17.60): "Elephant grass and leather" is ["Elephant grass",
// "Leather"], and "Hand woven Kente cloth" is ["Kente"]. Only words the vendor
// wrote count. Nothing is guessed.

/** The name shown, and the words vendors use for it. */
const knownMaterials: [name: string, words: RegExp][] = [
  ["Elephant grass", /\b(elephant|veta vera) (grass|straw)\b/i],
  ["Straw", /\bstraw\b/i],
  ["Raffia", /\braffia\b/i],
  ["Cane", /\b(cane|rattan)\b/i],
  ["Bamboo", /\bbamboo\b/i],
  ["Leather", /\bleather\b/i],
  ["Kente", /\bkente\b/i],
  ["Batik", /\bbatik\b/i],
  ["Wax print", /\b(wax|ankara)( print)?\b/i],
  ["Denim", /\bdenim\b/i],
  ["Linen", /\blinen\b/i],
  ["Silk", /\bsilk\b/i],
  ["Wool", /\bwool\b/i],
  ["Cotton", /\bcotton\b/i],
  ["Calabash", /\b(calabash|gourd)\b/i],
  ["Wood", /\b(wood|wooden|mahogany|teak|ebony|cedar)\b/i],
  ["Clay", /\b(clay|terracotta|earthenware)\b/i],
  ["Ceramic", /\b(ceramic|porcelain|stoneware)\b/i],
  ["Glass", /\bglass\b/i],
  ["Beads", /\bbead(s|ed)?\b/i],
  ["Steel", /\bsteel\b/i],
  ["Iron", /\biron\b/i],
  ["Aluminium", /\balumin(i)?um\b/i],
  ["Rubber", /\brubber\b/i],
  ["Brass", /\bbrass\b/i],
  ["Bronze", /\bbronze\b/i],
  ["Silver", /\bsilver\b/i],
  ["Gold", /\bgold\b/i],
];

/** "Faux leather" is not leather, and "gold plated" is not gold. */
const isNotTheRealThing =
  /\b(faux|fake|vegan|imitation|synthetic|artificial|plat(ed|ing)|filled|finish|tone|colou?r(ed)?|look|effect|style|not?|without)\b/i;

/** A longer answer than this is a sentence, not a material. */
const mostWords = 3;

function capitalised(words: string): string {
  return words.charAt(0).toUpperCase() + words.slice(1).toLowerCase();
}

export function materialsIn(answer: string): string[] {
  const parts = answer
    .split(/\s*(?:[/,;&+]|\band\b|\bwith\b)\s*/i)
    .map((part) => part.replace(/^(a|an|the)\s+/i, "").trim())
    .filter((part) => part !== "");

  const materials = parts.flatMap((part) => {
    if (isNotTheRealThing.test(part)) {
      return [];
    }
    const known = knownMaterials.find(([, words]) => words.test(part));
    return known === undefined ? [] : [known[0]];
  });

  // A material that isn't in the list counts when it is the whole answer, e.g.
  // "Recycled rubber" or "Faux leather".
  const [only = ""] = parts;
  if (materials.length === 0 && parts.length === 1 && only.split(/\s+/).length <= mostWords) {
    return [capitalised(only)];
  }
  return [...new Set(materials)];
}
