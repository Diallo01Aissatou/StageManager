import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "../api/queryClient";
import ThemeProvider from "./ThemeProvider";
import { Toast } from "../../design-system";

export default function AppProviders({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
      <Toast/>
      {children}
      </ThemeProvider>
    </QueryClientProvider>
  );
}

