export const getWeatherDescription = (code: number) => {
  const map: Record<number, string> = {
    1000: "Clear sky",
    1100: "Mostly clear",
    1101: "Partly cloudy",
    1001: "Cloudy",
    4000: "Light rain",
    4200: "Rain showers",
    5000: "Snow",
  };

  return map[code] || "Weather conditions vary";
};
