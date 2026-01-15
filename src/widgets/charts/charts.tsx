import { FC } from "react";
import { Box, Grid2, Paper, Typography } from "@mui/material";
import {
  PressureSensorParamsMap,
  TemperatureSensorParamsMap,
  useObservationsControllerFindAllQuery,
} from "../../shared/api/openapi-generated";
import { useSelector } from "react-redux";
import { LineChart } from "../../entities/observations";

export const ChartsWidget: FC = () => {
  const temperatureSensor = useSelector(
    (state: any) => state.runtimeUi.selectedTemperatureSensor
  );
  const pressureSensor = useSelector(
    (state: any) => state.runtimeUi.selectedPressureSensor
  );
  const temperatureSensorParams = TemperatureSensorParamsMap[temperatureSensor];
  const pressureSensorParams = PressureSensorParamsMap[pressureSensor];
  const { data, isLoading, isError } = useObservationsControllerFindAllQuery(
    undefined,
    {
      pollingInterval: 200,
    }
  );

  const isDataReady = !isLoading && !isError && data;

  return (
    <Box
      sx={{
        height: "100%",
      }}
    >
      <Grid2 container spacing={2} sx={{ flex: 1 }}>
        <Grid2 size={{ xs: 12, md: 12 }}>
          <Paper
            elevation={1}
            sx={{
              display: "flex",
              height: 300,
              p: 2,
              flexDirection: "column",
            }}
          >
            <Box sx={{ flex: 1, height: 100 }}>
              {isLoading && <Typography variant="body2">Loading...</Typography>}
              {isError && (
                <Typography variant="body2" color="error">
                  Failed to load observations
                </Typography>
              )}
              {isDataReady && (
                <LineChart
                  data={data}
                  fieldType="temperature"
                  sensorParams={temperatureSensorParams}
                  title="Температура во времени"
                  yAxisTitle="Температура, °C"
                />
              )}
            </Box>
          </Paper>
        </Grid2>
        <Grid2 size={{ xs: 12, md: 12 }}>
          <Paper
            elevation={1}
            sx={{
              display: "flex",
              height: 300,
              p: 2,
              flexDirection: "column",
            }}
          >
            <Box sx={{ flex: 1, height: 100 }}>
              {isLoading && <Typography variant="body2">Loading...</Typography>}
              {isError && (
                <Typography variant="body2" color="error">
                  Failed to load observations
                </Typography>
              )}
              {isDataReady && (
                <LineChart
                  data={data}
                  fieldType="pressure"
                  sensorParams={pressureSensorParams}
                  title="Давление во времени"
                  yAxisTitle="Давление, бар"
                />
              )}
            </Box>
          </Paper>
        </Grid2>
      </Grid2>
    </Box>
  );
};
