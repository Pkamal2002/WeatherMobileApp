import AsyncStorage from "@react-native-async-storage/async-storage";

const WEATHER_CACHE_KEY = "weather_cache";

export const saveWeatherToCache = async (data: any) => {
  try {
    await AsyncStorage.setItem(
      WEATHER_CACHE_KEY,
      JSON.stringify(data)
    );
  } catch (error) {
    console.log("Error saving cache:", error);
  }
};

export const loadWeatherFromCache = async () => {
  try {
    const cachedData = await AsyncStorage.getItem(WEATHER_CACHE_KEY);
    return cachedData ? JSON.parse(cachedData) : null;
  } catch (error) {
    console.log("Error loading cache:", error);
    return null;
  }
};
