import { useState, useEffect } from 'react';
import { LuCheck, LuPause, LuPencil, LuPlay, LuRotateCcw } from 'react-icons/lu';
import { roundButton, roundButtonMain } from '../data/ui';

const TimerWidget = () => {
  // Store the editable duration
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);

  // Store how much time is left in seconds
  const [remainingSeconds, setRemainingSeconds] = useState(25 * 60);

  // if it's running we don't allow the user to edit the time fields.
  const [isRunning, setIsRunning] = useState(false);
  // the pencil swaps the digits for inputs
  const [isEditing, setIsEditing] = useState(false);

  // Convert the remaining total seconds into hours, minutes, and seconds.
  const displayHours = Math.floor(remainingSeconds / 3600);
  const displayMinutes = Math.floor((remainingSeconds % 3600) / 60);
  const displaySeconds = remainingSeconds % 60;

  // Handle edits to the time fields.
  const handleTimeChange = (field, value) => {
    // Don't allow negative values or values above 99 hours / 59 minutes / 59 seconds.
    const limits = {
      hours: 99,
      minutes: 59,
      seconds: 59,
    };

    // Convert the input string into a number and keep it within the allowed range.
    const parsedValue = Math.min(
      limits[field],
      Math.max(0, Number(value) || 0)
    );

    // Start with the time currently displayed.
    // This also means editing after pausing preserves the other displayed values.
    let newHours = displayHours;
    let newMinutes = displayMinutes;
    let newSeconds = displaySeconds;

    // Change only the field the user edited.
    if (field === 'hours') newHours = parsedValue;
    if (field === 'minutes') newMinutes = parsedValue;
    if (field === 'seconds') newSeconds = parsedValue;

    // Update the configured duration.
    setHours(newHours);
    setMinutes(newMinutes);
    setSeconds(newSeconds);

    // Update the countdown to match the edited time.
    // Store time as total seconds so the countdown is easy to calculate.
    setRemainingSeconds(
      newHours * 3600 + newMinutes * 60 + newSeconds
    );
  };

  // Play: start counting down, provided there is time left.
  const handlePlay = () => {
    if (remainingSeconds > 0) {
      setIsEditing(false);
      setIsRunning(true);
    }
  };

  // Pause: stop the countdown without resetting the remaining time.
  const handlePause = () => {
    setIsRunning(false);
  };

  // Restart: stop the timer and restore the configured duration.
  const handleRestart = () => {
    setIsRunning(false);
    setRemainingSeconds(hours * 3600 + minutes * 60 + seconds);
  };

  // useEffect runs the interval when isRunning becomes true.
  useEffect(() => {
    // If the timer isn't running, don't create an interval.
    if (!isRunning) return;

    // Every 1000 milliseconds (1 second), subtract one second.
    const intervalId = setInterval(() => {
      setRemainingSeconds((previousSeconds) =>
        Math.max(0, previousSeconds - 1)
      );
    }, 1000);

    // Clean up the interval when the timer pauses or the component unmounts.
    // This prevents multiple countdowns from running at once.
    return () => clearInterval(intervalId);
  }, [isRunning]);

  // Stop the timer automatically when the countdown reaches zero.
  useEffect(() => {
    if (remainingSeconds === 0) {
      setIsRunning(false);
    }
  }, [remainingSeconds]);

  const fields = [
    ['hours', 'Hours', displayHours, 99],
    ['minutes', 'Minutes', displayMinutes, 59],
    ['seconds', 'Seconds', displaySeconds, 59],
  ];

  return (
    <div>
      {/* Time display. In edit mode each number is an input. */}
      <div className="flex items-start justify-center gap-2 py-2 font-mono">
        {fields.map(([field, label, value, max], index) => (
          <div key={field} className="flex items-start gap-2">
            {index > 0 && <span className="text-3xl">:</span>}
            <div className="flex flex-col items-center">
              {isEditing && !isRunning ? (
                <input type="number" min="0" max={max} aria-label={label} value={value}
                  onChange={(event) => handleTimeChange(field, event.target.value)}
                  className="w-14 rounded-md border border-[#1f3537] bg-white text-center text-3xl text-[#17282b]" />
              ) : (
                <span className="w-14 text-center text-3xl">{String(value).padStart(2, '0')}</span>
              )}
              <span className="mt-1 text-[10px] uppercase">{label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Action bar: each button calls its corresponding function. */}
      <div className="mt-3 flex items-center justify-center gap-3">
        <button type="button" aria-label="Edit time" aria-pressed={isEditing} disabled={isRunning}
          onClick={() => setIsEditing(!isEditing)} className={roundButton}>
          {isEditing ? <LuCheck /> : <LuPencil />}
        </button>
        <button type="button" aria-label={isRunning ? 'Pause' : 'Play'}
          onClick={isRunning ? handlePause : handlePlay}
          disabled={!isRunning && remainingSeconds === 0} className={roundButtonMain}>
          {isRunning ? <LuPause /> : <LuPlay />}
        </button>
        <button type="button" aria-label="Restart" onClick={handleRestart} className={roundButton}>
          <LuRotateCcw />
        </button>
      </div>

      {/* Small status message for the user. */}
      <p className="mt-2 min-h-5 text-center text-sm" role="status">
        {remainingSeconds === 0 ? 'Time is up!' : ''}
      </p>
    </div>
  );
};

export default TimerWidget;
