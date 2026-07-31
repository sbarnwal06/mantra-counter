export function todayKey() {
    return new Date().toISOString().split("T")[0]; // "2026-07-17"
  }
  
  export function yesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d.toISOString().split("T")[0];
  }
  
  // Given an array of date strings the mantra was chanted on, compute current streak
  export function computeStreak(history) {
    if (!history || history.length === 0) return 0;
  
    const uniqueDates = [...new Set(history)].sort().reverse();
    const today = todayKey();
    const yesterday = yesterdayKey();
  
    // Streak only counts if last chant was today or yesterday
    if (uniqueDates[0] !== today && uniqueDates[0] !== yesterday) return 0;
  
    let streak = 1;
    let cursor = new Date(uniqueDates[0]);
  
    for (let i = 1; i < uniqueDates.length; i++) {
      cursor.setDate(cursor.getDate() - 1);
      const expected = cursor.toISOString().split("T")[0];
      if (uniqueDates[i] === expected) {
        streak++;
      } else {
        break;
      }
    }
  
    return streak;
  }
  export function todayCount(history) {
    const today = todayKey();
    return history.filter(d => d === today).length;
  }