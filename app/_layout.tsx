import "@/css/global.css";

import { useAuthStore } from "@/features/auth/auth.store";
import { FixedLoader } from "@/features/loader/components/FixedLoader";
import { Toaster } from "@/features/toast/components/Toaster";
import { PortalHost } from "@rn-primitives/portal";
import { Stack } from "expo-router";
import { useEffect } from "react";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export { ErrorBoundary } from "expo-router";

export const unstable_settings = {
  anchor: "index",
};

export default function RootLayout() {
  const username = useAuthStore((state) => state.username);
  const isRestoringSession = useAuthStore((state) => state.isRestoringSession);
  const restoreSession = useAuthStore((state) => state.restoreSession);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  return (
    <SafeAreaProvider>
      <View className="flex-1 bg-background">
        {isRestoringSession ? null : (
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Protected guard={!username}>
              <Stack.Screen name="index" />
            </Stack.Protected>

            <Stack.Protected guard={!!username}>
              <Stack.Screen name="Users" />
            </Stack.Protected>
          </Stack>
        )}

        <PortalHost />
        <FixedLoader />
        <Toaster />
      </View>
    </SafeAreaProvider>
  );
}
