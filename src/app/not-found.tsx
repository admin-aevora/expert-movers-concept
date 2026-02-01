import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-background)]">
      <div className="text-center px-4">
        <h1 className="text-6xl font-bold text-[var(--color-navy)] mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-[var(--color-slate)] mb-4">
          Page Not Found
        </h2>
        <p className="text-[var(--color-gray)] mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
