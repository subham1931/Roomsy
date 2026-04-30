import { View, Text } from 'react-native';

export default function SearchTab() {
  return (
    <View className="flex-1 bg-white">
      <View className="p-5">
        <Text className="text-2xl font-bold">Search</Text>
        <Text className="text-gray-500 mt-2">Find your perfect place</Text>
      </View>
    </View>
  );
}
