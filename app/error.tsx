"use client";

import { useEffect } from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";

// Shown in place of a page that broke while it was being drawn, so nobody is
// left with a blank screen. "Try again" draws the page once more.
//
// Client Component: Next.js needs error pages to be one.

type ErrorPageProps = {
  error: unknown;
  retry: () => void;
};

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  // Written to the browser's console until errors are reported somewhere.
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex flex-1 items-center">
      <PageContainer className="flex flex-col items-center py-20 text-center">
        <h1 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
          Something went wrong
        </h1>
        <p className="mt-2 max-w-100 text-sm text-muted-foreground">
          This page couldn&apos;t be shown. Try again, or go back to the homepage.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button onClick={() => retry()}>Try again</Button>
          <ButtonLink href="/" variant="outline">
            Go to the homepage
          </ButtonLink>
        </div>
      </PageContainer>
    </main>
  );
}
