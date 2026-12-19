const ProgressBar = ({ done, total }) => {
  const percent = Math.round((done / total) * 100) || 0;   // whole number, 0–100
  const filled = Math.round((done / total) * 10) || 0;    // how many of the 10 segments

  return (
    <div role="progressbar" aria-label="Tasks completed"
      aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}
      className="flex gap-1">
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i}
          className={`h-2 flex-1 rounded-sm border border-[#255873] ${i < filled ? 'bg-[#255873]' : ''}`} />
      ))}
    </div>
  )
}

export default ProgressBar