/** Skeleton placeholder untuk loading state */
export function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-card animate-pulse">
      <div className="w-12 h-12 bg-slate-200 rounded-xl mb-4" />
      <div className="h-8 w-20 bg-slate-200 rounded mb-2" />
      <div className="h-4 w-32 bg-slate-200 rounded" />
    </div>
  )
}

export function SkeletonRow() {
  return (
    <tr className="animate-pulse">
      {[...Array(5)].map((_, i) => (
        <td key={i} className="px-4 py-3">
          <div className="h-4 bg-slate-200 rounded w-full" />
        </td>
      ))}
    </tr>
  )
}
