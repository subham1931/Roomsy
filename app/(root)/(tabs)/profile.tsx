import { View, Text } from 'react-native';

export default function ProfileTab() {
  return (
    <View className="flex-1 bg-white">
      <View className="p-5">
        <Text className="text-2xl font-bold">Profile</Text>
        <Text className="text-gray-500 mt-2">Manage your account</Text>
      </View>
    </View>
  );
}
