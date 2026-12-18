import { Suspense } from "react";
import PeopleClient from "./PeopleClient";

export default function PeoplePage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Suspense fallback={<p className="text-sm text-neutral-500">Memuat…</p>}>
        <PeopleClient />
      </Suspense>
    </main>
  );
}