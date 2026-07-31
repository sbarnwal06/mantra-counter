function levenshteinDistance(a, b) {
    const matrix = Array.from({ length: a.length + 1 }, () =>
      new Array(b.length + 1).fill(0)
    );
    for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
    for (let j = 0; j <= b.length; j++) matrix[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        matrix[i][j] = Math.min(
          matrix[i - 1][j] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j - 1] + cost
        );
      }
    }
    return matrix[a.length][b.length];
  }
  
  function normalize(text) {
    return text.toLowerCase().trim().replace(/[^\w\s]/g, "");
  }
  
  export function similarityScore(spoken, target) {
    const a = normalize(spoken);
    const b = normalize(target);
    if (a.length === 0 || b.length === 0) return 0;
    const distance = levenshteinDistance(a, b);
    const maxLength = Math.max(a.length, b.length);
    return 1 - distance / maxLength;
  }
  
  // NEW: counts how many times the mantra appears inside a longer spoken transcript
  // e.g. transcript = "radha radha radha radha", mantra = "radha" -> returns 4
  export function countMantraOccurrences(transcript, mantraText, threshold = 0.7) {
    const transcriptWords = normalize(transcript).split(/\s+/).filter(Boolean);
    const mantraWords = normalize(mantraText).split(/\s+/).filter(Boolean);
    const mantraLen = mantraWords.length;
  
    if (mantraLen === 0 || transcriptWords.length === 0) return 0;
  
    let count = 0;
    let i = 0;
  
    while (i <= transcriptWords.length - mantraLen) {
      const window = transcriptWords.slice(i, i + mantraLen).join(" ");
      const score = similarityScore(window, mantraText);
  
      if (score >= threshold) {
        count++;
        i += mantraLen; // move past this match, avoid double counting
      } else {
        i++;
      }
    }
  
    return count;
  }