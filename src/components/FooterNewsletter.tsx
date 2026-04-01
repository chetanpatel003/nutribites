"use client";

export default function FooterNewsletter() {
  return (
    <form
      className="mt-3 flex gap-2"
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        type="email"
        placeholder="Enter your email"
        className="flex-1 rounded-lg bg-parchment/10 px-4 py-2.5 text-sm text-parchment placeholder:text-parchment/40 focus:bg-parchment/15 focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-lg bg-saffron px-5 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-saffron/90"
      >
        Subscribe
      </button>
    </form>
  );
}
