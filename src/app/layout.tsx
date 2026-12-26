import type { Metadata } from "next";
import "./app.css";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";

import { CssBaseline } from "@mui/material";

export const metadata: Metadata = {
  title: "My Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <CssBaseline />
          {children}
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
