const storageKey = "latergarden-v1";
export const day = 86400000;

export function loadCapsules() {
  const now = Date.now();
  let data;
  try {
    data = JSON.parse(localStorage.getItem(storageKey));
  } catch {}
  if (!Array.isArray(data)) {
    data = [
      "A note to future me",
      "The little things",
      "A day worth keeping",
    ].map((title, i) => ({
      id: "sample" + i,
      title,
      to: "Myself",
      kind: i,
      at: now + [-1, 7, 30][i] * day,
      created: now - (3 - i) * day,
      note: [
        "Hey, future me. What made you smile today? This little note is the first memory in your garden.",
        "Today I wanted to remember the smell of rain and a long walk home.",
        "Here’s to more days like this one.",
      ][i],
      sample: true,
    }));
    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
    } catch {}
  }
  return data;
}

export function saveCapsules(next) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
    return true;
  } catch {
    alert(
      "Your browser could not save this capsule. Try a smaller photo or free up browser storage.",
    );
    return false;
  }
}
export function capsuleState(c, now = Date.now()) {
  return c.opened ? "Opened" : now >= c.at ? "Ready" : "Buried";
}
