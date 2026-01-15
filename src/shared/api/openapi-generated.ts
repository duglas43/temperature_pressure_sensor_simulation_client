import { emptySplitApi as api } from "./emptyApi";
export const addTagTypes = [
  "App",
  "simulation",
  "runtime",
  "observations",
] as const;
const injectedRtkApi = api
  .enhanceEndpoints({
    addTagTypes,
  })
  .injectEndpoints({
    endpoints: (build) => ({
      appControllerGetHello: build.query<
        AppControllerGetHelloApiResponse,
        AppControllerGetHelloApiArg
      >({
        query: () => ({ url: `/` }),
        providesTags: ["App"],
      }),
      simulationControllerCreate: build.mutation<
        SimulationControllerCreateApiResponse,
        SimulationControllerCreateApiArg
      >({
        query: (queryArg) => ({
          url: `/simulation`,
          method: "POST",
          body: queryArg.createSimulationDto,
        }),
        invalidatesTags: ["simulation"],
      }),
      simulationControllerStart: build.mutation<
        SimulationControllerStartApiResponse,
        SimulationControllerStartApiArg
      >({
        query: () => ({ url: `/simulation/start`, method: "POST" }),
        invalidatesTags: ["simulation"],
      }),
      simulationControllerPause: build.mutation<
        SimulationControllerPauseApiResponse,
        SimulationControllerPauseApiArg
      >({
        query: () => ({ url: `/simulation/pause`, method: "POST" }),
        invalidatesTags: ["simulation"],
      }),
      simulationControllerStop: build.mutation<
        SimulationControllerStopApiResponse,
        SimulationControllerStopApiArg
      >({
        query: () => ({ url: `/simulation/stop`, method: "POST" }),
        invalidatesTags: ["simulation"],
      }),
      runtimeControllerGetCurrentRuntime: build.query<
        RuntimeControllerGetCurrentRuntimeApiResponse,
        RuntimeControllerGetCurrentRuntimeApiArg
      >({
        query: () => ({ url: `/runtime` }),
        providesTags: ["runtime"],
      }),
      observationsControllerFindAll: build.query<
        ObservationsControllerFindAllApiResponse,
        ObservationsControllerFindAllApiArg
      >({
        query: () => ({ url: `/observations` }),
        providesTags: ["observations"],
      }),
    }),
    overrideExisting: false,
  });
export { injectedRtkApi as enhancedApi };
export type AppControllerGetHelloApiResponse = unknown;
export type AppControllerGetHelloApiArg = void;
export type SimulationControllerCreateApiResponse = unknown;
export type SimulationControllerCreateApiArg = {
  createSimulationDto: CreateSimulationDto;
};
export type SimulationControllerStartApiResponse = unknown;
export type SimulationControllerStartApiArg = void;
export type SimulationControllerPauseApiResponse = unknown;
export type SimulationControllerPauseApiArg = void;
export type SimulationControllerStopApiResponse = unknown;
export type SimulationControllerStopApiArg = void;
export type RuntimeControllerGetCurrentRuntimeApiResponse =
  /** status 200  */ RuntimeDto;
export type RuntimeControllerGetCurrentRuntimeApiArg = void;
export type ObservationsControllerFindAllApiResponse =
  /** status 200  */ ObservationsListDto;
export type ObservationsControllerFindAllApiArg = void;
export type CreateRuntimeDto = {
  speedUpFactor?: number;
};
export type TemperatureScenarioDto = {
  start: number;
  peak: number;
  end: number;
  riseTime: number;
  holdTime: number;
  fallTime: number;
};
export type PressureScenarioDto = {
  start: number;
  peak: number;
  end: number;
  riseTime: number;
  holdTime: number;
  fallTime: number;
};
export type CreateSimulationDto = {
  runtime: CreateRuntimeDto;
  temperatureScenario: TemperatureScenarioDto;
  pressureScenario: PressureScenarioDto;
  temperatureSensor: TemperatureSensor;
  pressureSensor: PressureSensor;
};
export type RuntimeDto = {
  status: Status;
  currentTime: number;
  speedUpFactor: number;
};
export type ObservationDto = {
  time: number;
  temperatureReal: number;
  temperatureMeasured: number;
  pressureReal: number;
  pressureMeasured: number;
};
export type ObservationsListDto = {
  data: ObservationDto[];
};
export enum TemperatureSensor {
  WikaTc10TypeK = "WIKA_TC10_TYPE_K",
  EndressTmr31Pt100 = "ENDRESS_TMR31_PT100",
}
export enum PressureSensor {
  WikaS10010Bar = "WIKA_S10_0_10_BAR",
  EndressPmp21016Bar = "ENDRESS_PMP21_0_16_BAR",
}
export enum Status {
  Idle = "IDLE",
  Running = "RUNNING",
  Transitioning = "TRANSITIONING",
  Paused = "PAUSED",
  Completed = "COMPLETED",
}

export interface PressureSensorParams {
  min: number;
  max: number;
  accuracyPercent: number;
  timeConstant: number;
}

export const PressureSensorParamsMap: Record<
  PressureSensor,
  PressureSensorParams
> = {
  [PressureSensor.WikaS10010Bar]: {
    min: 0,
    max: 10,
    accuracyPercent: 0.5,
    timeConstant: 2,
  },

  [PressureSensor.EndressPmp21016Bar]: {
    min: 0,
    max: 16,
    accuracyPercent: 0.3,
    timeConstant: 3,
  },
};

export interface TemperatureSensorParams {
  min: number;
  max: number;
  accuracy: number;
  timeConstant: number;
}

export const TemperatureSensorParamsMap: Record<
  TemperatureSensor,
  TemperatureSensorParams
> = {
  [TemperatureSensor.WikaTc10TypeK]: {
    min: -50,
    max: 400,
    accuracy: 1.5,
    timeConstant: 8,
  },

  [TemperatureSensor.EndressTmr31Pt100]: {
    min: -40,
    max: 250,
    accuracy: 0.3,
    timeConstant: 5,
  },
};

export const {
  useAppControllerGetHelloQuery,
  useLazyAppControllerGetHelloQuery,
  useSimulationControllerCreateMutation,
  useSimulationControllerStartMutation,
  useSimulationControllerPauseMutation,
  useSimulationControllerStopMutation,
  useRuntimeControllerGetCurrentRuntimeQuery,
  useLazyRuntimeControllerGetCurrentRuntimeQuery,
  useObservationsControllerFindAllQuery,
  useLazyObservationsControllerFindAllQuery,
} = injectedRtkApi;
