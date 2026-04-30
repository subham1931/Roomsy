import { View, Text, TouchableOpacity, TextInput, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Ionicons } from '@expo/vector-icons';

export default function SignUp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [code, setCode] = useState('');
  const [isPendingVerification, setIsPendingVerification] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function signUpWithEmail() {
    if (!email || !password || !name) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    
    setLoading(true);
    const {
      data: { session },
      error,
    } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        data: {
          first_name: name,
        }
      }
    });

    if (error) {
      Alert.alert('Sign Up Failed', error.message);
    } else {
      if (!session) {
        // Proceed to OTP verification step
        setIsPendingVerification(true);
      } else {
        router.replace('/(root)/(tabs)');
      }
    }
    setLoading(false);
  }

  async function verifyEmail() {
    if (!code) {
      Alert.alert('Error', 'Please enter the verification code');
      return;
    }
    
    setLoading(true);
    const { error } = await supabase.auth.verifyOtp({
      email,
      token: code,
      type: 'signup',
    });

    if (error) {
      Alert.alert('Verification Failed', error.message);
    } else {
      router.replace('/(root)/(tabs)');
    }
    setLoading(false);
  }

  if (isPendingVerification) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center p-5">
        <View className="w-full max-w-sm">
          <Text className="text-4xl font-bold mb-2 text-[#821eff]">Verify Email</Text>
          <Text className="text-gray-500 text-lg mb-8">We sent a verification code to {email}</Text>
          
          <View className="w-full mb-8">
            <Text className="text-gray-700 font-bold mb-2 ml-1">Verification Code</Text>
            <View className="flex-row items-center bg-gray-50 border border-gray-200 rounded-2xl px-4 h-14">
              <Ionicons name="keypad-outline" size={20} color="#9ca3af" />
              <TextInput 
                className="flex-1 ml-3 text-lg text-gray-800 p-0"
                placeholder="12345678"
                placeholderTextColor="#9ca3af"
                value={code}
                onChangeText={setCode}
                keyboardType="number-pad"
              />
            </View>
          </View>

          <TouchableOpacity 
            className="w-full bg-[#821eff] p-4 rounded-2xl items-center mb-6 shadow-sm flex-row justify-center"
            onPress={verifyEmail}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" className="mr-2" />
            ) : null}
            <Text className="text-white font-bold text-xl">
              {loading ? 'Verifying...' : 'Verify & Continue'}
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white items-center justify-center p-5">
      <View className="w-full max-w-sm">
        <Text className="text-4xl font-bold mb-2 text-[#821eff]">Create Account</Text>
        <Text className="text-gray-500 text-lg mb-8">Sign up to get started.</Text>
        
        <View className="w-full mb-4">
          <Text className="text-gray-700 font-bold mb-2 ml-1">First Name</Text>
          <View className="flex-row items-center bg-gray-50 border border-gray-200 rounded-2xl px-4 h-14">
            <Ionicons name="person-outline" size={20} color="#9ca3af" />
            <TextInput 
              className="flex-1 ml-3 text-lg text-gray-800 p-0"
              placeholder="John"
              placeholderTextColor="#9ca3af"
              value={name}
              onChangeText={setName}
            />
          </View>
        </View>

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
          onPress={signUpWithEmail}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" className="mr-2" />
          ) : null}
          <Text className="text-white font-bold text-xl">
            {loading ? 'Creating Account...' : 'Create Account'}
          </Text>
        </TouchableOpacity>
        
        <View className="flex-row justify-center mt-2">
          <Text className="text-gray-600 text-lg">Already have an account? </Text>
          <Link href="/(auth)/signin" asChild>
            <TouchableOpacity>
              <Text className="text-[#821eff] font-bold text-lg">Sign In</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
}
