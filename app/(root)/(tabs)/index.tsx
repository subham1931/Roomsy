import { View, Text } from 'react-native';

export default function HomeTab() {
  return (
    <View className="flex-1 bg-white">
      <View className="p-5">
        <Text className="text-2xl font-bold">Home</Text>
        <Text className="text-gray-500 mt-2">Welcome to your property dashboard</Text>
      </View>
    </View>
  );
}
