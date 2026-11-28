const durations = ["1 week", "1 month", "1 year", "5 years", "Custom"];

export function unlockTimestamp(choice, custom, start) {
  if (choice === "Custom") return new Date(custom.date + "T" + custom.time).getTime();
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
        <div className="draft-fields">
          <div>
            <label htmlFor="unlock-date">Unlock date</label>
            <input type="date" id="unlock-date" required value={custom.date}
              onChange={(event) => onCustom({ ...custom, date: event.target.value })} />
          </div>
          <div>
            <label htmlFor="unlock-time">Unlock time</label>
            <input type="time" id="unlock-time" required value={custom.time}
              onChange={(event) => onCustom({ ...custom, time: event.target.value })} />
          </div>
        </div>
      )}
    </fieldset>
  );
}
