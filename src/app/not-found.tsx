import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-parchment px-6">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-terracotta">
          Page not found
        </p>
        <h1 className="mt-4 font-display text-7xl font-bold text-green-brand">
          404
        </h1>
        <p className="mt-4 text-xl text-text-primary">
          Oops! This page doesn&apos;t exist.
        </p>
        <p className="mt-2 text-text-secondary">
          Looks like you&apos;ve wandered off the trail.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="rounded-lg bg-green-brand px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-brand/90"
          >
            Go Home
          </Link>
          <Link
            href="/products"
            className="rounded-lg border-2 border-green-brand px-8 py-3 text-sm font-semibold text-green-brand transition-colors hover:bg-green-brand hover:text-white"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </section>
  );
}
