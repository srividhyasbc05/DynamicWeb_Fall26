// dueDate is "YYYY-MM-DD" and dueTime is "HH:MM", exactly what the date and time inputs give.
// Build the Date from the parts: new Date("2026-12-15") would mean midnight UTC,
// which is still Dec 14 in New York.
const toLocalDate = (dueDate, hours = 0, minutes = 0) => {
  const [year, month, day] = dueDate.split('-').map(Number)
  return new Date(year, month - 1, day, hours, minutes)
}

const withTime = ({ dueDate, dueTime }) => toLocalDate(dueDate, ...dueTime.split(':').map(Number))

export const isOverdue = (task, now = new Date()) => {
  if (!task.dueDate || task.done) return false
  // no time means the task has the whole day
  const deadline = task.dueTime ? withTime(task) : toLocalDate(task.dueDate, 23, 59)
  return deadline < now
}

// "3:00 PM" for today, "Dec 15" or "Dec 15, 3:00 PM" otherwise
export const formatDue = (task, now = new Date()) => {
  const date = toLocalDate(task.dueDate)
  const time = task.dueTime
    ? withTime(task).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    : null
  if (date.toDateString() === now.toDateString()) return time ?? 'today'
  const day = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(date.getFullYear() !== now.getFullYear() && { year: 'numeric' }),
  })
  return time ? `${day}, ${time}` : day
}
