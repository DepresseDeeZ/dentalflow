export default function Loading() {
  return (
    <div className="min-h-screen bg-[#09090b] p-8">
      <div className="mx-auto max-w-6xl animate-pulse space-y-6">
        <div className="h-7 w-48 rounded bg-white/[0.06]" />
        <div className="h-4 w-80 rounded bg-white/[0.04]" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="h-24 rounded-xl bg-white/[0.04]" />
          <div className="h-24 rounded-xl bg-white/[0.04]" />
          <div className="h-24 rounded-xl bg-white/[0.04]" />
        </div>
        <div className="h-64 rounded-xl bg-white/[0.03]" />
      </div>
    </div>
  );
}
