import { View, Text } from 'react-native';

export default function SavedTab() {
  return (
    <View className="flex-1 bg-white">
      <View className="p-5">
        <Text className="text-2xl font-bold">Saved</Text>
        <Text className="text-gray-500 mt-2">Your favorite properties</Text>
      </View>
    </View>
  );
}
