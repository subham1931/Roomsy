import { Stack } from 'expo-router';
import Navbar from "@/components/Navbar";

export default function RootAppLayout() {
  return (
    <Stack screenOptions={{ 
      header: () => <Navbar />,
      headerShadowVisible: false,
    }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="(property)" />
    </Stack>
  );
}

