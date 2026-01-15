import { FC } from "react";
import { Box } from "@mui/material";
import {
  CreateSimulationForm,
  CreateSimulationFormProps,
} from "../../entities/simulation";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../app/store";
import {
  CreateSimulationDto,
  useSimulationControllerCreateMutation,
} from "../../shared/api/openapi-generated";
import {
  setIsParamsInitialized,
  setSelectedPressureSensor,
  setSelectedTemperatureSensor,
} from "../../app/store/runtimeSlice";

export const CreateSimulationWidget: FC<
  Omit<CreateSimulationFormProps, "onSubmit">
> = (calculationFormProps) => {
  const dispatch = useDispatch();
  const selectedSpeed = useSelector(
    (state: RootState) => state.runtimeUi.selectedSpeed
  );
  const [createSimulation] = useSimulationControllerCreateMutation();
  const handleSubmit = async (values: Omit<CreateSimulationDto, "runtime">) => {
    await createSimulation({
      createSimulationDto: {
        runtime: {
          speedUpFactor: selectedSpeed,
        },
        pressureScenario: values.pressureScenario,
        pressureSensor: values.pressureSensor,
        temperatureScenario: values.temperatureScenario,
        temperatureSensor: values.temperatureSensor,
      },
    });
    dispatch(setIsParamsInitialized(true));
    dispatch(setSelectedTemperatureSensor(values.temperatureSensor));
    dispatch(setSelectedPressureSensor(values.pressureSensor));
  };
  return (
    <Box>
      <CreateSimulationForm {...calculationFormProps} onSubmit={handleSubmit} />
    </Box>
  );
};
