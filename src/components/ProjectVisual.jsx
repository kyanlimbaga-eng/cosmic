export default function ProjectVisual({ image, alt, projectId, crop }) {
  if (image) {
    return (
      <img
        src={image}
        alt={alt}
        className="h-full w-full object-cover"
        loading="lazy"
        style={crop && {
          objectPosition: crop.position,
          transformOrigin: crop.position,
          transform: `scale(${crop.zoom})`,
        }}
      />
    )
  }

  const bars = [88, 64, 76, 52, 70, 44, 60]
  const dotColor =
    projectId === 'water-billing-system'
      ? 'bg-teal-500'
      : projectId === 'local-library-chatbot'
        ? 'bg-violet-500'
        : 'bg-emerald-500'

  return (
    <div className="flex h-full w-full flex-col bg-slate-900 p-4 transition-colors duration-300" aria-hidden="true">
      <div className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/80"></span>
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80"></span>
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80"></span>
      </div>
      <div className="mt-4 flex flex-1 gap-3">
        <div className="flex w-1/4 flex-col gap-2">
          <div className="h-2 w-full rounded-sm bg-slate-700/70"></div>
          <div className="h-2 w-3/4 rounded-sm bg-slate-800"></div>
          <div className="h-2 w-5/6 rounded-sm bg-slate-800"></div>
          <div className="h-2 w-2/3 rounded-sm bg-slate-800"></div>
        </div>
        <div className="flex flex-1 flex-col justify-center gap-3 rounded-md bg-slate-800/60 p-3">
          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${dotColor}`}></span>
            <div className="h-2.5 w-32 rounded-sm bg-slate-700"></div>
          </div>
          {bars.map((w, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`h-2 rounded-sm ${dotColor}`} style={{ width: `${w}%`, opacity: 0.9 - i * 0.08 }}></div>
              <div className="h-1.5 w-16 rounded-sm bg-slate-700/60"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
