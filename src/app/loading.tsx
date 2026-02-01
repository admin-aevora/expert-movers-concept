export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-background)]">
      <div className="flex flex-col items-center gap-4">
        {/* Loading spinner */}
        <div className="w-10 h-10 border-4 border-[var(--color-gray-muted)] border-t-[var(--color-orange)] rounded-full animate-spin" />
        <p className="text-[var(--color-gray)] text-sm font-medium">
          Loading...
        </p>
      </div>
    </div>
  );
}
