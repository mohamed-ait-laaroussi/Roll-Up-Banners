"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

interface MyThemeProviderProps {
  children: React.ReactNode;
  attribute?: "class" | "data-theme"; // valeurs possibles dans next-themes
  defaultTheme?: string;
  enableSystem?: boolean;
}

export function ThemeProvider({ children, ...props }: MyThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
