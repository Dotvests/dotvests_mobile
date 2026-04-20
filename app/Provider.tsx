import { useColorScheme } from "react-native";
import { TamaguiProvider, type TamaguiProviderProps } from "tamagui";
import { ToastProvider, ToastViewport } from "@tamagui/toast";
import { CurrentToast } from "./CurrentToast";
import { config } from "../tamagui.config";
import { QueryProvider } from "./providers/QueryProvider";
import { useAuthStore } from "./store";
import { useEffect } from "react";
import { PortalProvider } from "@tamagui/portal"; // ← separate import


// Use the default config directly to avoid type errors with Variable types
const customConfig = config;

function ProviderWrapper({
  children,
  ...rest
}: Omit<TamaguiProviderProps, "config">) {
  const colorScheme = useColorScheme();
  const hydrateAuth = useAuthStore((state) => state.hydrate);

  useEffect(() => {
    hydrateAuth();
  }, [hydrateAuth]);

  return (
    <TamaguiProvider config={customConfig} defaultTheme="dark" {...rest}>
      <PortalProvider>
        <ToastProvider swipeDirection="horizontal" duration={6000} native={[]}>
          {children}
          <CurrentToast />
          <ToastViewport top="$8" left={0} right={0} />
        </ToastProvider>
      </PortalProvider>
    </TamaguiProvider>
  );
}

export function Provider({
  children,
  ...rest
}: Omit<TamaguiProviderProps, "config">) {
  return (
    <QueryProvider>
      <ProviderWrapper {...rest}>{children}</ProviderWrapper>
    </QueryProvider>
  );
}
