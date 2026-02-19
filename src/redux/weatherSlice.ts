import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { saveWeatherToCache } from "../utils/cache";


const API_KEY = "9T3alWv48n6Ci0S3Ca9NOw1vlgxRr75p";
const BASE_URL = "https://api.tomorrow.io/v4/weather/forecast";

// Async Thunk
export const fetchWeather = createAsyncThunk(
    "weather/fetchWeather",
    async (
        { city, lat, lon }: { city?: string; lat?: number; lon?: number },
        { rejectWithValue }
    ) => {
        try {
            const location = city ? city : `${lat},${lon}`;

            const response = await axios.get(
                "https://api.tomorrow.io/v4/weather/forecast",
                {
                    params: {
                        location,
                        apikey: API_KEY,
                        units: "metric",
                    },
                }
            );

            return response.data;
        } catch (error: any) {
            return rejectWithValue(
                error.response?.data?.message || "Something went wrong"
            );
        }
    }
);



interface WeatherState {
    data: any;
    loading: boolean;
    error: string | null;
    days: number;
}

const initialState: WeatherState = {
    data: null,
    loading: false,
    error: null,
    days: 3,
};

const weatherSlice = createSlice({
    name: "weather",
    initialState,
    reducers: {
        setDays: (state, action: PayloadAction<number>) => {
            state.days = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchWeather.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchWeather.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;

                // 🔥 Save to cache
                saveWeatherToCache(action.payload);
            })
            .addCase(fetchWeather.rejected, (state, action: any) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { setDays } = weatherSlice.actions;
export default weatherSlice.reducer;
