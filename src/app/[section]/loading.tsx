import { Nav } from "@/components/Nav";

export default function Loading() {
  return (
    <>
    <Nav />
    <div className="min-h-screen bg-paper pt-16" aria-busy="true" aria-label="Loading">
      <div className="mx-auto max-w-7xl animate-pulse px-6 py-16 md:px-10">
        <div className="h-3 w-24 bg-line" />
        <div className="mt-6 h-12 w-3/4 max-w-xl bg-line" />
        <div className="mt-8 h-4 w-full max-w-md bg-line" />
        <div className="mt-3 h-4 w-2/3 max-w-sm bg-line" />
      </div>
    </div>
    </>
  );
}
