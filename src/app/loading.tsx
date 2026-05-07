import { Skeleton } from "@/components/Skeleton";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WorkGridSkeleton } from "@/components/WorkGridSkeleton";

export default function HomeLoading() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <section className="mb-10 max-w-3xl space-y-3">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-14 w-3/4 sm:h-20 lg:h-24" />
          <Skeleton className="h-14 w-1/2 sm:h-20 lg:h-24" />
          <Skeleton className="mt-3 h-5 w-2/3" />
        </section>

        <div className="mb-8 flex flex-wrap gap-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <Skeleton key={i} className="h-8 w-24 rounded-full" />
          ))}
        </div>

        <WorkGridSkeleton count={6} />
      </main>
      <SiteFooter />
    </>
  );
}
