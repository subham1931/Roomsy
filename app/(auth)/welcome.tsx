import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function Welcome() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white items-center justify-center p-5">
      <View className="flex-1 justify-center items-center w-full">
        {/* Placeholder for an illustration or logo */}
        <View className="w-64 h-64 bg-gray-100 rounded-full mb-10 items-center justify-center border-4 border-[#821eff]/20">
          <Text className="text-[#821eff] font-bold text-2xl">Roomsy</Text>
        </View>
        
        <Text className="text-4xl font-bold text-center mb-4 text-[#821eff]">Welcome</Text>
        <Text className="text-lg text-gray-500 text-center px-4 mb-10 leading-relaxed">
          Find your perfect place to stay, tailored just for you. Get started to explore!
        </Text>
      </View>
      
      <View className="w-full pb-8">
        <TouchableOpacity 
          className="w-full bg-[#821eff] p-4 rounded-xl items-center mb-4 shadow-sm"
          onPress={() => router.push('/(auth)/signup')}
        >
          <Text className="text-white font-bold text-xl">Get Started</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          className="w-full bg-gray-50 p-4 rounded-xl items-center border border-gray-200"
          onPress={() => router.push('/(auth)/signin')}
        >
          <Text className="text-[#821eff] font-bold text-xl">Log In</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
