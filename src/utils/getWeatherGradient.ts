export const getWeatherGradient = (
  code: number,
  isDaytime: boolean
) => {
  // Night theme
  if (!isDaytime) {
    return ["#0f2027", "#203a43", "#2c5364"];
  }

  // Day theme based on weather
  if (code === 1000) return ["#4facfe", "#00f2fe"]; // clear
  if (code >= 4000 && code < 5000) return ["#616161", "#9bc5c3"]; // rain
  if (code >= 5000) return ["#83a4d4", "#b6fbff"]; // snow

  return ["#0f172a", "#1e293b"];
};
