"use client";

import { useState } from "react";
import Box from "@mui/material/Box";

import AppContent from "../components/AppContent";
import { CssBaseline } from "@mui/material";

export default function Page() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        boxSizing: "border-box",
        overflow: "hidden",

        background: darkMode
          ? `
            radial-gradient(ellipse at 10% 10%, rgba(84,217,149,0.12), transparent 35%),
            radial-gradient(ellipse at 90% 90%, rgba(84,217,149,0.07), transparent 35%),
            linear-gradient(135deg, #171e28, #252f3d)
          `
          : `
            radial-gradient(ellipse at 5% 5%, rgba(84,217,149,0.16), transparent 35%),
            radial-gradient(ellipse at 95% 95%, rgba(117,164,230,0.18), transparent 40%),
            linear-gradient(135deg, #dce4ef, #e8eef6)
          `,

        transition: "background 0.4s ease",
      }}
    >
      <CssBaseline />
      <AppContent darkMode={darkMode} setDarkMode={setDarkMode} />
    </Box>
  );
}
