import { View, Text, TouchableOpacity, TextInput, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Ionicons } from '@expo/vector-icons';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function signInWithEmail() {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {
      Alert.alert('Sign In Failed', error.message);
    } else {
      router.replace('/(root)/(tabs)');
    }
    setLoading(false);
  }

  return (
    <SafeAreaView className="flex-1 bg-white items-center justify-center p-5">
      <View className="w-full max-w-sm">
        <Text className="text-4xl font-bold mb-2 text-[#821eff]">Welcome Back</Text>
        <Text className="text-gray-500 text-lg mb-8">Sign in to continue to your account.</Text>
        
        <View className="w-full mb-4">
          <Text className="text-gray-700 font-bold mb-2 ml-1">Email Address</Text>
          <View className="flex-row items-center bg-gray-50 border border-gray-200 rounded-2xl px-4 h-14">
            <Ionicons name="mail-outline" size={20} color="#9ca3af" />
            <TextInput 
              className="flex-1 ml-3 text-lg text-gray-800 p-0"
              placeholder="hello@roomsy.com"
              placeholderTextColor="#9ca3af"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>
        </View>
        
        <View className="w-full mb-8">
          <Text className="text-gray-700 font-bold mb-2 ml-1">Password</Text>
          <View className="flex-row items-center bg-gray-50 border border-gray-200 rounded-2xl px-4 h-14">
            <Ionicons name="lock-closed-outline" size={20} color="#9ca3af" />
            <TextInput 
              className="flex-1 ml-3 text-lg text-gray-800 p-0"
              placeholder="••••••••"
              placeholderTextColor="#9ca3af"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons name={showPassword ? "eye-outline" : "eye-off-outline"} size={20} color="#9ca3af" />
            </TouchableOpacity>
          </View>
        </View>
        
        <TouchableOpacity 
          className="w-full bg-[#821eff] p-4 rounded-2xl items-center mb-6 shadow-sm flex-row justify-center"
          onPress={signInWithEmail}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" className="mr-2" />
          ) : null}
          <Text className="text-white font-bold text-xl">
            {loading ? 'Logging in...' : 'Log In'}
          </Text>
        </TouchableOpacity>
        
        <View className="flex-row justify-center mt-2">
          <Text className="text-gray-600 text-lg">Don&apos;t have an account? </Text>
          <Link href="/(auth)/signup" asChild>
            <TouchableOpacity>
              <Text className="text-[#821eff] font-bold text-lg">Sign Up</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
}
