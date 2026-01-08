const lengthOfLongestSubstring = (s) => {
  if (s.length === 0 || s.length === 1) return s.length;

  let left = 0;
  const map = new Map();
  let maxLength = 0;

  for (let right = 0; right < s.length; right++) {
    currentChar = s[right];

    if (map.has(currentChar) && map.get(currentChar) >= left) {
      left = map.get(currentChar) + 1;
    }

    map.set(currentChar, right);
    maxLength = Math.max(maxLength, right - left + 1);
  }
  return maxLength;
};

// aabcdab
console.log(lengthOfLongestSubstring("aabcdab"));
