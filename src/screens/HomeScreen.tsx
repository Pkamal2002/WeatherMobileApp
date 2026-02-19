import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { fetchWeather, setDays } from "../redux/weatherSlice";
import type { RootState, AppDispatch } from "../redux/store";
import { getWeatherIcon } from "../utils/weatherIcons";
import { LinearGradient } from "expo-linear-gradient";
import { getWeatherGradient } from "../utils/getWeatherGradient";
import { getWeatherDescription } from "../utils/weatherDescription";
import { useNavigation } from "@react-navigation/native";
import * as Location from "expo-location";
import { loadWeatherFromCache } from "../utils/cache";

export default function HomeScreen() {
  const [city, setCity] = useState("");
  const [locationLabel, setLocationLabel] = useState<string | null>(null);
  const [isOfflineData, setIsOfflineData] = useState(false);

  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation<any>();

  const { data, loading, error, days } = useSelector(
    (state: RootState) => state.weather
  );

  // 🔥 Load cached weather on app start
  useEffect(() => {
    const loadCache = async () => {
      const cachedData = await loadWeatherFromCache();
      if (cachedData) {
        setIsOfflineData(true);
        dispatch({
          type: "weather/fetchWeather/fulfilled",
          payload: cachedData,
        });
      }
    };

    loadCache();
  }, []);

  // 🔎 Search
  const handleSearch = () => {
    if (!city.trim()) return;

    setIsOfflineData(false);
    setLocationLabel(`🔎 ${city}`);
    dispatch(fetchWeather({ city }));
  };

  // 📍 GPS Fetch
  const handleCurrentLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") return;

      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      const address = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      const cityName =
        address[0]?.city ||
        address[0]?.region ||
        address[0]?.subregion ||
        "Unknown";

      setIsOfflineData(false);
      setLocationLabel(`📍 ${cityName}`);

      dispatch(fetchWeather({ lat: latitude, lon: longitude }));
    } catch (err) {
      console.log("Location error:", err);
    }
  };

  return (
    <LinearGradient
      colors={
        data
          ? getWeatherGradient(
              data.timelines?.hourly?.[0]?.values?.weatherCode,
              data.timelines?.hourly?.[0]?.values?.isDaytime
            )
          : ["#0f172a", "#1e293b"]
      }
      className="flex-1"
    >
      <ScrollView className="flex-1 px-4 pt-10">

        {/* 🔍 Search */}
        <View className="flex-row items-center bg-card rounded-2xl px-4 py-3">
          <TextInput
            placeholder="Search city..."
            placeholderTextColor="#94a3b8"
            value={city}
            onChangeText={setCity}
            className="flex-1 text-white"
          />
          <TouchableOpacity onPress={handleSearch}>
            <Text className="text-primary font-bold">Search</Text>
          </TouchableOpacity>
        </View>

        {/* 📍 GPS Button */}
        <TouchableOpacity
          onPress={handleCurrentLocation}
          className="mt-4 bg-primary py-3 rounded-2xl"
        >
          <Text className="text-white text-center font-semibold">
            📍 Use Current Location
          </Text>
        </TouchableOpacity>

        {/* ⚠ Offline Banner */}
        {isOfflineData && (
          <View className="bg-yellow-400 p-2 rounded-xl mt-4">
            <Text className="text-black text-center font-semibold">
              ⚠ Showing cached data (Offline Mode)
            </Text>
          </View>
        )}

        {/* 📅 Days Selector */}
        <View className="flex-row justify-center mt-4 space-x-4">
          {[3, 5, 7].map((d) => (
            <TouchableOpacity
              key={d}
              onPress={() => dispatch(setDays(d))}
              className={`px-4 py-2 rounded-full ${
                days === d ? "bg-white" : "bg-card"
              }`}
            >
              <Text className={days === d ? "text-black" : "text-white"}>
                {d} Days
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Loading */}
        {loading && (
          <Text className="text-white mt-6 text-center">Loading...</Text>
        )}

        {/* Error */}
        {error && (
          <Text className="text-red-500 mt-6 text-center">{error}</Text>
        )}

        {/* 🌤 Current Weather */}
        {data && !loading && (
          <View className="mt-8 bg-card rounded-3xl p-6 items-center shadow-lg">

            <View className="items-center">
              <Text className="text-white text-2xl font-bold">
                {locationLabel || data.location?.name}
              </Text>
              <Text className="text-gray-300 mt-1">
                {data.location?.name}
              </Text>
            </View>

            <Text className="text-6xl mt-4">
              {getWeatherIcon(
                data.timelines?.hourly?.[0]?.values?.weatherCode
              )}
            </Text>

            <Text className="text-white text-5xl font-bold mt-2">
              {data.timelines?.hourly?.[0]?.values?.temperature}°C
            </Text>

            <Text className="text-gray-200 mt-2 text-lg">
              {getWeatherDescription(
                data.timelines?.hourly?.[0]?.values?.weatherCode
              )}
            </Text>

            <Text className="text-gray-300 mt-2">
              🌬 Wind: {data.timelines?.hourly?.[0]?.values?.windSpeed} km/h
            </Text>

            <Text className="text-gray-300">
              💧 Humidity: {data.timelines?.hourly?.[0]?.values?.humidity}%
            </Text>
          </View>
        )}

        {/* 📅 Forecast */}
        {data && !loading && (
          <FlatList
            data={data.timelines?.daily?.slice(0, days)}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.time}
            className="mt-6"
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate("ForecastDetail", {
                    day: item,
                    fullData: data,
                  })
                }
                className="bg-card rounded-2xl p-4 mr-4 items-center w-32"
              >
                <Text className="text-white text-sm">
                  {item.time.split("T")[0]}
                </Text>
                <Text className="text-3xl mt-2">
                  {getWeatherIcon(item.values.weatherCodeMax)}
                </Text>
                <Text className="text-white font-semibold mt-2">
                  {item.values.temperatureMax}°C
                </Text>
                <Text className="text-gray-400 text-sm">
                  {item.values.temperatureMin}°C
                </Text>
              </TouchableOpacity>
            )}
          />
        )}

      </ScrollView>
    </LinearGradient>
  );
}
