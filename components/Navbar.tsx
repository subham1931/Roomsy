import { Text, View, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Link } from 'expo-router'
import { useAuth } from '@/providers/AuthProvider'
import { Ionicons } from '@expo/vector-icons'

const Navbar = () => {
    const insets = useSafeAreaInsets();
    const { session, user } = useAuth();
    
    return (
        <View 
            className="bg-[#821eff]" 
            style={{ paddingTop: insets.top, paddingBottom: 10 }}
        >
            <View className="h-[60px] flex-row justify-between items-center px-5">
                {/* Left Side - Location */}
                <View>
                  <Text className="text-white/80 text-xs mb-0.5 font-medium uppercase tracking-wider">Location</Text>
                  <TouchableOpacity className="flex-row items-center">
                    <Ionicons name="location" size={16} color="white" />
                    <Text className="text-white text-lg font-bold ml-1 mr-1">Bangalore, IN</Text>
                    <Ionicons name="chevron-down" size={16} color="white" />
                  </TouchableOpacity>
                </View>
                
                {/* Right Side - Notifications */}
                <View className="flex-row items-center">
                    <TouchableOpacity className="relative">
                        <Ionicons name="notifications-outline" size={26} color="white" />
                        <View className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#821eff]" />
                    </TouchableOpacity>

                    {!session && (
                        <Link href="/(auth)/signin" asChild>
                            <TouchableOpacity className="bg-white px-4 py-2 rounded-full shadow-sm ml-4">
                                <Text className="text-[#821eff] font-bold">Sign In</Text>
                            </TouchableOpacity>
                        </Link>
                    )}
                </View>
            </View>
        </View>
    )
}

export default Navbar