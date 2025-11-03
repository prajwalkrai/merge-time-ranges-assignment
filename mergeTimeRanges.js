/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  // Handle edge cases
  if (!ranges || ranges.length === 0) {
    return [];
  }

  if (ranges.length === 1) {
    return [[ranges[0][0], ranges[0][1]]];
  }

  // Sort ranges by start time
  const sortedRanges = [...ranges].sort((a, b) => a[0] - b[0]);

  // Initialize result with the first range
  const merged = [[sortedRanges[0][0], sortedRanges[0][1]]];

  // Iterate through sorted ranges and merge when appropriate
  for (let i = 1; i < sortedRanges.length; i++) {
    const currentRange = sortedRanges[i];
    const lastMerged = merged[merged.length - 1];

    const currentStart = currentRange[0];
    const currentEnd = currentRange[1];
    const lastEnd = lastMerged[1];

    // Calculate the gap between the last merged range and current range
    const gap = currentStart - lastEnd;

    // Merge if ranges overlap, touch, or gap is within threshold
    if (gap <= threshold) {
      // Extend the end of the last merged range to the maximum of both ends
      lastMerged[1] = Math.max(lastEnd, currentEnd);
    } else {
      // Add as a new separate range
      merged.push([currentStart, currentEnd]);
    }
  }

  return merged;
};

module.exports = {
  mergeTimeRanges
};