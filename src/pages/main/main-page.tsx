import { FC } from "react";
import { Grid2 } from "@mui/material";
import { CreateSimulationWidget } from "../../widgets/create-simulation-widget/create-simulation";
import { ChartsWidget } from "../../widgets/charts";

export const MainPage: FC = () => {
  return (
    <Grid2
      container
      spacing={2}
      sx={{
        height: "100%",
        width: "100%",
      }}
    >
      <Grid2
        size={{ xs: 12, md: 6 }}
        sx={{
          width: "100%",
        }}
      >
        <CreateSimulationWidget />
      </Grid2>
      <Grid2
        size={{ xs: 12, md: 6 }}
        sx={{
          width: "100%",
        }}
      >
        <ChartsWidget />
      </Grid2>
    </Grid2>
  );
};
