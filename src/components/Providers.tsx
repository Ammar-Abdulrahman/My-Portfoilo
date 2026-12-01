"use client";

import { ThemeProvider } from "@Context/ThemeContext";
import type { ReactNode } from "react";
import "@Localization/i18n";

const Providers = ({ children }: { children: ReactNode }) => {
  return <ThemeProvider>{children}</ThemeProvider>;
};

export default Providers;
