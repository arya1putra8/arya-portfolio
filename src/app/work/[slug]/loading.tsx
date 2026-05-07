import { Skeleton } from "@/components/Skeleton";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function WorkDetailLoading() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-8 space-y-3">
          <Skeleton className="h-3 w-32" />
          <Skeleton className="h-10 w-3/4 sm:h-12" />
          <div className="flex gap-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-32" />
          </div>
          <Skeleton className="h-4 w-2/3" />
        </div>

        <Skeleton className="aspect-[16/10] w-full" />

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton
              key={i}
              className={`aspect-[4/3] w-full ${i === 0 ? "sm:col-span-2" : ""}`}
            />
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
