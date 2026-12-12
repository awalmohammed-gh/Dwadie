import { PageContainer } from "@/components/layout/PageContainer";

// Temporary placeholder homepage. Replaced when the real homepage is built.
export default function HomePage() {
  return (
    <PageContainer className="flex flex-1 flex-col items-center justify-center py-12 text-center">
      <h1 className="text-4xl font-bold tracking-tight text-primary md:text-5xl">
        Dwadie
      </h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        This homepage is a placeholder. The real homepage will be built one
        component at a time.
      </p>
    </PageContainer>
  );
}
