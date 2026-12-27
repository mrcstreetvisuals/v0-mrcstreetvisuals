/**
 * Segment loading boundary for /frame-collective.
 *
 * Besides the branded loading state, this file pins an explicit Suspense
 * boundary for the route segment: without it, the client router can render a
 * loading boundary for the segment while the server renders the layout directly,
 * which surfaces as a hydration mismatch under the root layout.
 */
export default function FrameCollectiveLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[100svh] flex-col items-center justify-center gap-6 bg-[#11100e] px-6 text-[#f1ebdf]"
    >
      <div aria-hidden="true" className="relative h-14 w-20 border border-[#f1ebdf]/25 motion-safe:animate-pulse">
        <span className="absolute -left-px -top-px h-3.5 w-3.5 border-l-2 border-t-2 border-[#d3bd99]" />
        <span className="absolute -bottom-px -right-px h-3.5 w-3.5 border-b-2 border-r-2 border-[#c46b3e]" />
      </div>
      <p className="text-center text-xs font-medium uppercase tracking-[0.28em] text-[#d3bd99]">
        MRC Frame Collective
      </p>
      <span className="sr-only">Loading the Frame Collective page</span>
    </div>
  )
}
