import type { APIRequestContext } from "@playwright/test";
import { expect, notFoundHeading, test } from "./site-test";

// Follows every link on the site from its main pages, the way a visitor
// could, and checks that each page, jump link and picture is there.

const startingPages = [
  "/",
  "/marketplace",
  "/start-selling",
  "/sign-in",
  "/sign-up",
  "/onboarding",
  "/dashboard",
  "/admin",
  "/cart",
  "/help",
];

// Pages read at the same time.
const readers = 8;

type Crawl = {
  /** Every page's ids, by its address. */
  idsByPage: Map<string, Set<string>>;
  /** Problems, each naming the page it was found on. */
  problems: string[];
  jumpLinks: { from: string; page: string; id: string }[];
  pictures: Set<string>;
};

function decode(address: string): string {
  return address.replaceAll("&amp;", "&");
}

async function crawl(request: APIRequestContext): Promise<Crawl> {
  const result: Crawl = {
    idsByPage: new Map(),
    problems: [],
    jumpLinks: [],
    pictures: new Set(),
  };
  const foundOn = new Map(startingPages.map((page) => [page, "the start"]));
  let waiting = [...startingPages];

  async function read(address: string) {
    const response = await request.get(address);
    const html = await response.text();
    // A page that was already being sent can't change its status to 404, so
    // the not found page's own mark is looked for too.
    if (!response.ok() || html.includes("NEXT_HTTP_ERROR_FALLBACK;404")) {
      result.problems.push(`${address} is broken, linked from ${foundOn.get(address)}`);
      return;
    }

    const body = html.replace(/<script[\s\S]*?<\/script>/g, "");
    result.idsByPage.set(address, new Set([...body.matchAll(/ id="([^"]+)"/g)].map((id) => id[1] ?? "")));
    for (const [, src = ""] of body.matchAll(/<img\b[^>]*?src="([^"]*)"/g)) {
      result.pictures.add(decode(src));
    }

    for (const [, href = ""] of body.matchAll(/<a\b[^>]*?href="([^"]*)"/g)) {
      let link = decode(href);
      if (link.startsWith("#")) {
        link = address + link;
      }
      // Other websites, WhatsApp and email links are not opened.
      if (!link.startsWith("/")) {
        continue;
      }
      const [page = "/", id] = link.split("#");
      if (id !== undefined && id !== "") {
        result.jumpLinks.push({ from: address, page, id });
      }
      if (!foundOn.has(page)) {
        foundOn.set(page, address);
        waiting.push(page);
      }
    }
  }

  while (waiting.length > 0) {
    const batch = waiting.slice(0, readers);
    waiting = waiting.slice(readers);
    await Promise.all(batch.map(read));
  }
  return result;
}

test("no broken links, jump links or pictures anywhere", async ({ request }) => {
  test.setTimeout(120_000);
  const { idsByPage, problems, jumpLinks, pictures } = await crawl(request);

  for (const { from, page, id } of jumpLinks) {
    if (idsByPage.get(page)?.has(id) === false) {
      problems.push(`${page}#${id} jumps nowhere, linked from ${from}`);
    }
  }
  for (const picture of pictures) {
    if (picture.startsWith("/") && !(await request.get(picture)).ok()) {
      problems.push(`${picture} is a missing picture`);
    }
  }

  expect(problems).toEqual([]);
  // Proof that it really went round the site.
  expect(idsByPage.size).toBeGreaterThan(200);
  expect(pictures.size).toBeGreaterThan(20);
});

test.describe("a wrong address", () => {
  test.use({ expectedError: /no-such-shop.* status of 404/ });

  // Next.js answers 200 the first time and 404 after that, so what the page
  // shows is checked rather than its status.
  test("shows the not found page", async ({ page }) => {
    await page.goto("/no-such-shop");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(notFoundHeading);
  });
});
