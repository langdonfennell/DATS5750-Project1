/*
Copyright 2019 Google LLC

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    https://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/
import React from "react";
import { Box, Paper, Typography } from "@mui/material";

export default function Home() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Paper
        elevation={3}
        sx={{
          width: "800px",
          margin: "0 auto",
          padding: (theme) => theme.spacing(3, 2),
        }}
      >
        <Typography variant="h5">Welcome to the Kite Spot!</Typography>
        <br />
        <Typography variant="body1">
          We have all your kitesurfing needs right here!
        </Typography>
        <video width="300" height="600" controls>
          <source src="https://storage.googleapis.com/lbf-project1-pictures/PXL_20250814_182048421.mp4" type="video/mp4"/>
          Video not supported.
          </video>
        <Typography variant="body1">
          Check out our products in action!
        </Typography>
      </Paper>
    </Box>
  );
}
