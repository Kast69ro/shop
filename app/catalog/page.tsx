import CatalogClient from "@/components/catalog/catalog";
import { Suspense } from "react";

export default function Page() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-8">Loading…</div>}>
      <CatalogClient />
    </Suspense>
  );
}