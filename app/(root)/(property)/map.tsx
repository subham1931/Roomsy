import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PropertyMap() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="p-5">
        <TouchableOpacity onPress={() => router.back()} className="mb-4">
          <Text className="text-[#821eff] font-bold">← Back</Text>
        </TouchableOpacity>
        
        <Text className="text-2xl font-bold">Map View</Text>
        
        <View className="mt-4 flex-1 bg-gray-200 rounded-xl items-center justify-center">
          <Text className="text-gray-500">Interactive Map Component Goes Here</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
