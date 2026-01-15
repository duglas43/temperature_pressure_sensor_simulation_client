import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  PressureSensor,
  TemperatureSensor,
} from "../../shared/api/openapi-generated";

export interface RuntimeUiState {
  selectedSpeed: number;
  isParamsInitialized: boolean;
  selectedTemperatureSensor?: TemperatureSensor;
  selectedPressureSensor?: PressureSensor;
}

const initialState: RuntimeUiState = {
  selectedSpeed: 1,
  isParamsInitialized: false,
};

const runtimeSlice = createSlice({
  name: "runtimeUi",
  initialState,
  reducers: {
    setSelectedSpeed(state, action: PayloadAction<number>) {
      state.selectedSpeed = action.payload;
    },
    setIsParamsInitialized(state, action: PayloadAction<boolean>) {
      state.isParamsInitialized = action.payload;
    },
    setSelectedTemperatureSensor(
      state,
      action: PayloadAction<TemperatureSensor | undefined>
    ) {
      state.selectedTemperatureSensor = action.payload;
    },
    setSelectedPressureSensor(
      state,
      action: PayloadAction<PressureSensor | undefined>
    ) {
      state.selectedPressureSensor = action.payload;
    },
  },
});

export const {
  setSelectedSpeed,
  setIsParamsInitialized,
  setSelectedTemperatureSensor,
  setSelectedPressureSensor,
} = runtimeSlice.actions;
export const runtimeReducer = runtimeSlice.reducer;
