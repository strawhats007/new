"use client"

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="p-8">
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center max-w-md mx-auto">
        <h2 className="font-heading text-xl font-bold mb-2">Admin Error</h2>
        <p className="text-text-muted mb-6 text-sm">
          {error.message || "An unexpected error occurred in the admin panel."}
        </p>
        <button
          onClick={reset}
          className="bg-accent text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-accent-dark transition-colors text-sm"
        >
          Try again
        </button>
      </div>
    </div>
  )
}
