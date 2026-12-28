import { expect, test } from "@playwright/test";
import { materialsIn } from "@/lib/materials";
import { storeProductCards } from "@/lib/store-catalog";
import { pieceFacts } from "@/lib/store-details";
import { closeUpProduct, materialTiles } from "@/lib/store-home";
import { sampleStorefronts } from "@/lib/storefront";

// What an Artisan store's homepage (17.59) and shop (17.60) say about how things
// are made. All of it comes from the vendor's own answers.

function cardsOf(storeSlug: string) {
  const store = sampleStorefronts.find(({ slug }) => slug === storeSlug);
  return store === undefined ? [] : storeProductCards(store);
}

const cards = cardsOf("bolgaweavers");

function cardNamed(name: string) {
  const card = cards.find((one) => one.name === name);
  if (card === undefined) {
    throw new Error(`Bolga Weavers has no ${name}`);
  }
  return card;
}

const answers: [answer: string, materials: string[]][] = [
  ["Elephant grass and leather", ["Elephant grass", "Leather"]],
  ["Straw with a leather edge", ["Straw", "Leather"]],
  ["Wood with a woven seat", ["Wood"]],
  ["Hand woven KENTE cloth", ["Kente"]],
  ["Leather, brass & leather", ["Leather", "Brass"]],
  ["100% cotton", ["Cotton"]],
  // Not in the list, but the whole answer.
  ["recycled paper", ["Recycled paper"]],
  // Never shown as the real thing.
  ["Faux leather", ["Faux leather"]],
  ["Cotton with gold coloured thread", ["Cotton"]],
  ["Brass with 18k gold plating", ["Brass"]],
  // A sentence is not a material.
  ["Ask us, we have many kinds to choose from", []],
  ["", []],
];
for (const [answer, materials] of answers) {
  test(`the materials in "${answer}"`, () => {
    expect(materialsIn(answer)).toEqual(materials);
  });
}

test("the materials are the most common first, each with another photo", () => {
  const tiles = materialTiles(cards);
  expect(tiles.map(({ name, count }) => `${name} ${count}`)).toEqual([
    "Leather 3",
    "Wood 2",
    "Kente 2",
    "Elephant grass 1",
    "Straw 1",
    "Clay 1",
  ]);
  expect(new Set(tiles.map(({ imageSrc }) => imageSrc)).size).toBe(6);
});

test("a shop that names fewer than three materials has none to choose from", () => {
  const two = cards.filter(({ name }) => ["Earthenware Pot", "Wooden Utensil Set"].includes(name));
  expect(materialTiles(two)).toEqual([]);
  expect(materialTiles([])).toEqual([]);
});

test("the product shown large is the first featured one with something to say", () => {
  const planter = cardNamed("Woven Planter");
  const pot = cardNamed("Earthenware Pot");
  expect(pieceFacts(planter)).toEqual([]);
  expect(pieceFacts(pot)).toEqual([
    { name: "Material", value: "Fired clay" },
    { name: "Size", value: "28 cm high" },
    { name: "Care", value: "Rinse with water, without soap" },
  ]);

  expect(closeUpProduct([planter, pot])).toBe(pot);
  expect(closeUpProduct([{ ...pot, imageSrc: undefined }])).toBeUndefined();
  expect(closeUpProduct([planter])).toBeUndefined();
});
