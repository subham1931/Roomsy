import { Text, View, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Link } from 'expo-router'
import { useAuth } from '@/providers/AuthProvider'

const Navbar = () => {
    const insets = useSafeAreaInsets();
    const { session, user } = useAuth();
    
    return (
        <View 
            className="bg-[#821eff]" 
            style={{ paddingTop: insets.top }}
        >
            <View className="h-[60px] flex-row justify-between items-center px-5">
                <Text className="text-white text-xl font-bold">Roomsy</Text>
                
                {session ? (
                    <Link href="/(root)/(tabs)/profile" asChild>
                        <TouchableOpacity>
                            <Image 
                                source={{ uri: user?.user_metadata?.avatar_url || 'https://i.pravatar.cc/100' }} 
                                className="w-10 h-10 rounded-full border-2 border-white"
                            />
                        </TouchableOpacity>
                    </Link>
                ) : (
                    <Link href="/(auth)/signin" asChild>
                        <TouchableOpacity className="bg-white px-4 py-2 rounded-full shadow-sm">
                            <Text className="text-[#821eff] font-bold">Sign In</Text>
                        </TouchableOpacity>
                    </Link>
                )}
            </View>
        </View>
    )
}

export default Navbar