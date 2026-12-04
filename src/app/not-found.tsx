import Link from "next/link";

export default function NotFound() {
  return (
    <main className="w-full max-w-[600px] mx-auto px-5 md:px-6 min-h-[70vh] flex flex-col justify-center gap-4">
      <p className="text-sm font-normal uppercase tracking-[0.1em] text-text-soft">
        404
      </p>
      <h1 className="text-xl md:text-2xl font-normal text-black">
        This page doesn&apos;t exist
      </h1>
      <p className="text-base font-normal text-text-sub leading-[24px]">
        The page you&apos;re looking for may have moved or never existed. Let&apos;s
        get you back on track.
      </p>
      <div className="flex items-center gap-4 mt-2">
        <Link
          href="/"
          className="inline-flex items-center h-[36px] px-4 bg-bg-white rounded-lg text-sm text-text-strong hover:bg-stroke-soft/50 transition-colors"
        >
          Back home
        </Link>
        <Link
          href="/work"
          className="text-sm text-text-soft hover:text-text-strong transition-colors"
        >
          View work
        </Link>
      </div>
    </main>
  );
}
