export const getWeatherIcon = (code: number) => {
  if (!code) return "☀️";

  const map: Record<number, string> = {
    1000: "☀️", // Clear
    1100: "🌤️",
    1101: "⛅",
    1102: "☁️",
    1001: "☁️",
    2000: "🌫️",
    2100: "🌫️",
    4000: "🌦️",
    4200: "🌧️",
    4201: "🌧️",
    5000: "❄️",
    5100: "🌨️",
    6000: "🌧️",
    6200: "⛈️",
  };

  return map[code] || "🌈";
};
