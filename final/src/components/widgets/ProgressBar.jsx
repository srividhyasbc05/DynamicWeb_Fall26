// Display only: give it two numbers. No Redux, so a list can reuse it later.
const SEGMENTS = 10

const ProgressBar = ({ done, total }) => {
  // floor, so 199/200 reads 99% and 100% only ever means finished
  const percent = total === 0 ? 0 : Math.floor((done * 100) / total)
  const filled = Math.floor(percent / (100 / SEGMENTS))

  return (
    <div>
      <div className="mb-2 flex justify-between text-sm">
        <span>{done}/{total} tasks completed</span>
        <span>{percent}%</span>
      </div>
      <div role="progressbar" aria-label="Tasks completed"
        aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}
        className="flex gap-1">
        {Array.from({ length: SEGMENTS }, (_, i) => (
          <span key={i} className={`h-2 flex-1 rounded-sm border border-[var(--ink)] ${i < filled ? 'bg-[var(--ink)]' : ''}`} />
        ))}
      </div>
    </div>
  )
}

export default ProgressBar
