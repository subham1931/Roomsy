import { Redirect, Href } from "expo-router";
import { useAuth } from "@/providers/AuthProvider";
import { View, ActivityIndicator } from "react-native";

export default function Index() {
  const { session, isLoading } = useAuth();

  // Show a loading spinner while checking auth state from Supabase
  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#821eff" />
      </View>
    );
  }

  // If the user is logged in, send them to the main tabs
  if (session) {
    return <Redirect href={"/(root)/(tabs)" as Href} />;
  }

  // Otherwise, send them to the welcome screen
  return <Redirect href={"/(auth)/welcome" as Href} />;
}