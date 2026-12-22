import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-dvh bg-forest pt-32 pb-32 text-cream">
      <div className="shell">
        <h1 className="text-5xl sm:text-6xl">This page isn&apos;t here</h1>
        <p className="mt-5 text-lg text-cream/80">The food still is.</p>
        <Link href="/#menu" className="btn btn-ember mt-8">
          See the menu
        </Link>
      </div>
    </div>
  );
}
