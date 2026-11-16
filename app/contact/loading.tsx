/* A route-level suspense fallback for /contact */
export default function ContactLoading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5" role="status">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-600 border-t-transparent motion-reduce:animate-none" />
      <p className="font-display font-medium text-navy-900">Preparing contact page&hellip;</p>
    </div>
  )
}
