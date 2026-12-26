This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Testing

The tests warn you when a change breaks something that worked: the cart, WhatsApp orders, the website editor, branding, plans, links, or pages on a phone.

The first time on a computer, get the browser they use:

```bash
npx playwright install chromium
```

Then, before sharing a change:

```bash
npm test
```

| Command | What it checks | How long |
| --- | --- | --- |
| `npm run test:logic` | The rules in `lib/`, without a browser | A few seconds |
| `npm run test:browser` | Builds the site, then uses it like a shopper and a vendor, on a computer and a phone screen | A minute or two |
| `npm test` | Both | |

When a test fails, its name says what broke. `npx playwright show-report` shows a picture of the page at that moment.

GitHub runs the same tests, the type check and the lint check on every push (`.github/workflows/checks.yml`), and shows a red cross beside a commit that breaks something.

## The site's address

Link previews (what WhatsApp shows when someone shares a shop) and the sitemap need the site's full address. When the domain is bought, set it where the site is built, for example in the Vercel project's environment variables, and build again:

```
SITE_ADDRESS=https://your-domain
```

Without it, a copy on Vercel uses the address Vercel gives it, and a copy on your computer uses `http://localhost:3000`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
