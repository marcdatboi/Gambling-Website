



export function runForDuration(
  callback: () => void,
  intervalMs: number,
  totalDurationMs: number
): void {
  let elapsed = 0.0;

  // Start the interval
  const intervalId = setInterval(() => {
    callback();
    elapsed += intervalMs;

    // Check if we've exceeded the total duration
    if (elapsed >= totalDurationMs) {
      clearInterval(intervalId);
      console.log(`Finished running for ${totalDurationMs}ms`);
    }
  }, intervalMs);
}

export function getRandomInt(min: number, max: number): number {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}