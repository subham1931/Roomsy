import "../global.css";
import Navbar from "@/components/Navbar";
import { Stack } from "expo-router";
import { AuthProvider } from "@/providers/AuthProvider";

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            header: () => <Navbar />,
            headerTransparent: true,
            headerShadowVisible: false,
          }}
        />

        <Stack.Screen name="(root)" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      </Stack>
    </AuthProvider>
  );
}
