import { View, Text, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PropertyDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="p-5">
        <TouchableOpacity onPress={() => router.back()} className="mb-4">
          <Text className="text-[#821eff] font-bold">← Back</Text>
        </TouchableOpacity>
        
        <Text className="text-3xl font-bold">Property Details</Text>
        <Text className="text-gray-500 mt-2 text-lg">ID: {id}</Text>
        
        <View className="mt-8 bg-gray-100 p-6 rounded-xl">
          <Text className="text-gray-600 mb-2">This is where the property images and details will go.</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
