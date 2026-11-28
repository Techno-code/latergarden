const durations = ["1 week", "1 month", "1 year", "5 years", "Custom"];

export function unlockTimestamp(choice, custom, start) {
  if (choice === "Custom") return new Date(custom).getTime();
  if (!choice) return NaN;
  const date = new Date(start);
  if (choice === "1 week") {
    date.setDate(date.getDate() + 7);
  } else {
    const months = { "1 month": 1, "1 year": 12, "5 years": 60 }[choice];
    const originalDay = date.getDate();
    // Clamp to the last day of the target month for leap days and month ends.
    date.setMonth(date.getMonth() + months + 1, 0);
    date.setDate(Math.min(originalDay, date.getDate()));
  }
  return date.getTime();
}

export function UnlockPicker({ choice, onSelect, custom, onCustom }) {
  return (
    <fieldset className="unlock-picker">
      <legend>Open in</legend>
      <div className="unlock-options">
        {durations.map((duration) => (
          <button key={duration} type="button" className="secondary"
            aria-pressed={duration === choice} onClick={() => onSelect(duration)}>
            {duration}
          </button>
        ))}
      </div>
      {choice === "Custom" && (
        <>
          <label htmlFor="unlock-at">Unlock date and time</label>
          <input type="datetime-local" id="unlock-at" required value={custom}
            onChange={(event) => onCustom(event.target.value)} />
        </>
      )}
    </fieldset>
  );
}
