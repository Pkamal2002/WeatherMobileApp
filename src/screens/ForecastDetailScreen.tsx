import {
  View,
  Text,
  ScrollView,
  FlatList,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRoute } from "@react-navigation/native";
import { getWeatherIcon } from "../utils/weatherIcons";
import { getWeatherGradient } from "../utils/getWeatherGradient";
import { getWeatherDescription } from "../utils/weatherDescription";
import { LineChart } from "react-native-chart-kit";

export default function ForecastDetailScreen() {
  const route: any = useRoute();
  const { day, fullData } = route.params;

  const weatherCode = day?.values?.weatherCodeMax;

  const isDaytime =
    fullData?.timelines?.hourly?.[0]?.values?.isDaytime ?? true;

  const selectedDate = day?.time?.split("T")[0];

  const hourlyData =
    fullData?.timelines?.hourly?.filter((hour: any) =>
      hour.time.startsWith(selectedDate)
    ) || [];

  const screenWidth = Dimensions.get("window").width;

  const chartData = {
    labels: hourlyData.slice(0, 8).map((item: any) =>
      item.time.split("T")[1].slice(0, 5)
    ),
    datasets: [
      {
        data: hourlyData.slice(0, 8).map(
          (item: any) => item.values.temperature
        ),
      },
    ],
  };

  return (
    <LinearGradient
      colors={getWeatherGradient(weatherCode, isDaytime)}
      className="flex-1"
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 80 }}
        className="flex-1 px-6 pt-16"
      >
        {/* Date */}
        <Text className="text-white text-2xl font-bold text-center">
          {selectedDate}
        </Text>

        {/* Big Icon Section */}
        <View className="items-center mt-6">
          <Text className="text-8xl">
            {getWeatherIcon(weatherCode)}
          </Text>

          <Text className="text-white text-3xl font-bold mt-4">
            {day?.values?.temperatureMax}°C
          </Text>

          <Text className="text-gray-200 text-lg mt-2">
            {getWeatherDescription(weatherCode)}
          </Text>
        </View>

        {/* Info Cards */}
        <View className="mt-10 space-y-4">
          <View className="bg-white/10 rounded-2xl p-4">
            <Text className="text-white text-lg">
              🌡 Min Temp: {day?.values?.temperatureMin}°C
            </Text>
          </View>

          <View className="bg-white/10 rounded-2xl p-4">
            <Text className="text-white text-lg">
              💨 Wind Avg: {day?.values?.windSpeedAvg ?? "N/A"} km/h
            </Text>
          </View>

          <View className="bg-white/10 rounded-2xl p-4">
            <Text className="text-white text-lg">
              🌧 Rain Chance: {day?.values?.precipitationProbabilityAvg ?? "N/A"}%
            </Text>
          </View>
        </View>

        {/* Temperature Graph */}
        <Text className="text-white text-xl font-bold mt-10 mb-4">
          Temperature Trend (Hourly)
        </Text>

        {hourlyData.length > 0 && (
          <LineChart
            data={chartData}
            width={screenWidth - 40}
            height={220}
            yAxisSuffix="°C"
            chartConfig={{
              backgroundColor: "transparent",
              backgroundGradientFrom: "transparent",
              backgroundGradientTo: "transparent",
              decimalPlaces: 0,
              color: (opacity = 1) =>
                `rgba(255,255,255,${opacity})`,
              labelColor: (opacity = 1) =>
                `rgba(255,255,255,${opacity})`,
              propsForDots: {
                r: "4",
                strokeWidth: "2",
                stroke: "#fff",
              },
            }}
            bezier
            style={{ borderRadius: 16 }}
          />
        )}

        {/* Hourly Cards */}
        <Text className="text-white text-xl font-bold mt-10 mb-4">
          Hourly Forecast
        </Text>

        <FlatList
          data={hourlyData}
          horizontal
          nestedScrollEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.time}
          renderItem={({ item }) => (
            <View className="bg-white/10 rounded-2xl p-4 mr-4 items-center w-24">
              <Text className="text-white text-sm">
                {item.time.split("T")[1].slice(0, 5)}
              </Text>

              <Text className="text-2xl mt-2">
                {getWeatherIcon(item.values.weatherCode)}
              </Text>

              <Text className="text-white mt-2">
                {item.values.temperature}°
              </Text>
            </View>
          )}
        />
      </ScrollView>
    </LinearGradient>
  );
}
