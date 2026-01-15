import { FC } from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import {
  TextField,
  Button,
  Box,
  BoxProps,
  Typography,
  MenuItem,
} from "@mui/material";
import {
  CreateSimulationDto,
  TemperatureSensor,
  PressureSensor,
} from "../../../shared/api/openapi-generated";

export interface CreateSimulationFormProps extends Omit<BoxProps, "onSubmit"> {
  onSubmit: (data: Omit<CreateSimulationDto, "runtime">) => void;
}

const schema = yup.object().shape({
  temperatureScenario: yup.object().shape({
    start: yup.number().required("Required"),
    peak: yup.number().required("Required"),
    end: yup.number().required("Required"),
    riseTime: yup.number().required("Required"),
    holdTime: yup.number().required("Required"),
    fallTime: yup.number().required("Required"),
  }),
  pressureScenario: yup.object().shape({
    start: yup.number().required("Required"),
    peak: yup.number().required("Required"),
    end: yup.number().required("Required"),
    riseTime: yup.number().required("Required"),
    holdTime: yup.number().required("Required"),
    fallTime: yup.number().required("Required"),
  }),
  temperatureSensor: yup
    .mixed<TemperatureSensor>()
    .oneOf(Object.values(TemperatureSensor))
    .required("Required"),
  pressureSensor: yup
    .mixed<PressureSensor>()
    .oneOf(Object.values(PressureSensor))
    .required("Required"),
});

export const CreateSimulationForm: FC<CreateSimulationFormProps> = ({
  onSubmit,
  ...props
}) => {
  const formik = useFormik<Omit<CreateSimulationDto, "runtime">>({
    initialValues: {
      temperatureScenario: {
        start: 20,
        peak: 100,
        end: 25,
        riseTime: 60,
        holdTime: 120,
        fallTime: 60,
      },
      pressureScenario: {
        start: 1,
        peak: 10,
        end: 1,
        riseTime: 60,
        holdTime: 120,
        fallTime: 60,
      },
      temperatureSensor: TemperatureSensor.WikaTc10TypeK,
      pressureSensor: PressureSensor.WikaS10010Bar,
    },
    validationSchema: schema,
    onSubmit: (values) => {
      onSubmit(values);
    },
  });

  return (
    <Box
      component="form"
      {...props}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
      onSubmit={formik.handleSubmit}
    >
      {/* Temperature scenario */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          p: 2,
          backgroundColor: "white",
          borderRadius: 2,
        }}
      >
        <Typography variant="h5">Temperature scenario</Typography>
        <TextField
          fullWidth
          type="number"
          size="small"
          label="Start temperature"
          value={formik.values.temperatureScenario.start}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          name="temperatureScenario.start"
        />
        <TextField
          fullWidth
          type="number"
          size="small"
          label="Peak temperature"
          value={formik.values.temperatureScenario.peak}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          name="temperatureScenario.peak"
        />
        <TextField
          fullWidth
          type="number"
          size="small"
          label="End temperature"
          value={formik.values.temperatureScenario.end}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          name="temperatureScenario.end"
        />
        <TextField
          fullWidth
          type="number"
          size="small"
          label="Rise time"
          value={formik.values.temperatureScenario.riseTime}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          name="temperatureScenario.riseTime"
        />
        <TextField
          fullWidth
          type="number"
          size="small"
          label="Hold time"
          value={formik.values.temperatureScenario.holdTime}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          name="temperatureScenario.holdTime"
        />
        <TextField
          fullWidth
          type="number"
          size="small"
          label="Fall time"
          value={formik.values.temperatureScenario.fallTime}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          name="temperatureScenario.fallTime"
        />
      </Box>

      {/* Pressure scenario */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          p: 2,
          backgroundColor: "white",
          borderRadius: 2,
        }}
      >
        <Typography variant="h5">Pressure scenario</Typography>
        <TextField
          fullWidth
          type="number"
          size="small"
          label="Start pressure"
          value={formik.values.pressureScenario.start}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          name="pressureScenario.start"
        />
        <TextField
          fullWidth
          type="number"
          size="small"
          label="Peak pressure"
          value={formik.values.pressureScenario.peak}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          name="pressureScenario.peak"
        />
        <TextField
          fullWidth
          type="number"
          size="small"
          label="End pressure"
          value={formik.values.pressureScenario.end}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          name="pressureScenario.end"
        />
        <TextField
          fullWidth
          type="number"
          size="small"
          label="Rise time"
          value={formik.values.pressureScenario.riseTime}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          name="pressureScenario.riseTime"
        />
        <TextField
          fullWidth
          type="number"
          size="small"
          label="Hold time"
          value={formik.values.pressureScenario.holdTime}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          name="pressureScenario.holdTime"
        />
        <TextField
          fullWidth
          type="number"
          size="small"
          label="Fall time"
          value={formik.values.pressureScenario.fallTime}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          name="pressureScenario.fallTime"
        />
      </Box>

      {/* Sensors */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          p: 2,
          backgroundColor: "white",
          borderRadius: 2,
        }}
      >
        <Typography variant="h5">Sensors</Typography>
        <TextField
          select
          fullWidth
          size="small"
          label="Temperature sensor"
          name="temperatureSensor"
          value={formik.values.temperatureSensor}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={!!formik.errors.temperatureSensor}
          helperText={formik.errors.temperatureSensor as string}
        >
          {Object.values(TemperatureSensor).map((value) => (
            <MenuItem key={value} value={value}>
              {value}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          fullWidth
          size="small"
          label="Pressure sensor"
          name="pressureSensor"
          value={formik.values.pressureSensor}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={!!formik.errors.pressureSensor}
          helperText={formik.errors.pressureSensor as string}
        >
          {Object.values(PressureSensor).map((value) => (
            <MenuItem key={value} value={value}>
              {value}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      <Button type="submit" variant="contained" disabled={!formik.isValid}>
        Submit
      </Button>
    </Box>
  );
};
