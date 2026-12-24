import Link from "next/link";
import SiteLayout from "@/app/(site)/layout";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <SiteLayout>
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 bg-gray-50 px-4 py-16 text-center">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
          Page not found
        </p>
        <h1 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
          We can&apos;t find that page.
        </h1>
        <p className="mt-3 text-base text-gray-600">
          The page may have moved. Try heading back to the homepage.
        </p>
      </div>
      <Button asChild>
        <Link href="/">Back to homepage</Link>
      </Button>
      </div>
    </SiteLayout>
  );
}
