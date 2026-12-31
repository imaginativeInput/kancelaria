/*
  The evening in the blog of Przykład 8: a time limit sets how high the sun still stands, and how
  dark the sky is. One day leaves it on the horizon, a year has the whole of it above. In between the
  scale is logarithmic: one day more means a lot to somebody who has two, and little to somebody who
  has a hundred.
*/
const NIGHT = [34, 54, 65]; // the sky when the sun is nearly gone
const DAY = [66, 98, 114]; // and when the whole of it is up

/** For so many days: --up, the share of the sun above the horizon, and --sky, the colour behind it. */
export function evening(days) {
  const up = Math.min(1, Math.max(0.1, Math.log(days) / Math.log(365)));
  const sky = NIGHT.map((night, i) => Math.round(night + (DAY[i] - night) * up));
  return { '--up': up.toFixed(3), '--sky': `rgb(${sky.join(' ')})` };
}
