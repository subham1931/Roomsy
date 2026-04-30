import { View, Text, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../../../lib/supabase';
import { useAuth } from '@/providers/AuthProvider';

const menuItems = [
  { icon: 'calendar-outline', title: 'My Bookings', subtitle: 'View your upcoming and past stays' },
  { icon: 'heart-outline', title: 'Saved PGs', subtitle: 'Properties you have bookmarked' },
  { icon: 'card-outline', title: 'Payment Methods', subtitle: 'Manage your cards and UPI' },
  { icon: 'notifications-outline', title: 'Notifications', subtitle: 'Alerts and updates' },
  { icon: 'shield-checkmark-outline', title: 'Privacy & Security', subtitle: 'Password and security settings' },
  { icon: 'help-buoy-outline', title: 'Help & Support', subtitle: 'FAQs and contact customer service' },
];

export default function ProfileTab() {
  const { user } = useAuth();
  
  const handleSignOut = async () => {
    Alert.alert('Sign Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Sign Out', 
        style: 'destructive',
        onPress: async () => {
          const { error } = await supabase.auth.signOut();
          if (error) {
            Alert.alert('Error', error.message);
          }
        }
      }
    ]);
  };

  const avatarUrl = user?.user_metadata?.avatar_url || 'https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png';
  const userName = user?.user_metadata?.full_name || 'My Profile';
  const userEmail = user?.email || '';

  return (
    <SafeAreaView className="flex-1 bg-[#f9fafb]" edges={['left', 'right']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-20">
        
        {/* Header Section */}
        <View className="px-5 pt-8 pb-8 bg-white border-b border-gray-100 items-center">
          <View className="relative">
            <Image 
              source={{ uri: avatarUrl }} 
              className="w-28 h-28 rounded-full border-4 border-white shadow-sm bg-gray-200"
            />
            <TouchableOpacity className="absolute bottom-0 right-0 bg-[#821eff] w-9 h-9 rounded-full items-center justify-center border-[3px] border-white shadow-sm">
              <Ionicons name="camera" size={16} color="white" />
            </TouchableOpacity>
          </View>
          
          <Text className="text-2xl font-bold text-gray-900 mt-4">{userName}</Text>
          {userEmail ? (
            <Text className="text-gray-500 mt-1 font-medium">{userEmail}</Text>
          ) : null}

          <TouchableOpacity className="mt-5 bg-[#f3e8ff] px-6 py-3 rounded-full border border-[#e9d5ff]">
            <Text className="text-[#821eff] font-bold text-sm">Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Menu Options */}
        <View className="mt-4 bg-white border-t border-b border-gray-100">
          {menuItems.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              className={`flex-row items-center p-5 ${index !== menuItems.length - 1 ? 'border-b border-gray-50' : ''}`}
            >
              <View className="w-12 h-12 rounded-full bg-gray-50 items-center justify-center">
                <Ionicons name={item.icon as any} size={22} color="#4b5563" />
              </View>
              <View className="flex-1 ml-4">
                <Text className="text-base font-bold text-gray-900">{item.title}</Text>
                <Text className="text-sm text-gray-500 mt-0.5">{item.subtitle}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#d1d5db" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Support & Legal */}
        <View className="mt-4 bg-white border-t border-b border-gray-100 px-5">
          <TouchableOpacity className="py-5 flex-row justify-between items-center border-b border-gray-50">
            <Text className="text-base text-gray-700 font-bold">Terms of Service</Text>
            <Ionicons name="open-outline" size={18} color="#9ca3af" />
          </TouchableOpacity>
          <TouchableOpacity className="py-5 flex-row justify-between items-center border-b border-gray-50">
            <Text className="text-base text-gray-700 font-bold">Privacy Policy</Text>
            <Ionicons name="open-outline" size={18} color="#9ca3af" />
          </TouchableOpacity>
          <TouchableOpacity className="py-5 flex-row justify-between items-center">
            <Text className="text-base text-gray-700 font-bold">About Roomsy</Text>
            <Text className="text-gray-400 font-medium text-sm">v1.0.0</Text>
          </TouchableOpacity>
        </View>

        {/* Sign Out Button */}
        <View className="px-5 mt-8 mb-6">
          <TouchableOpacity 
            onPress={handleSignOut}
            className="w-full bg-red-50 py-4 rounded-2xl items-center flex-row justify-center border border-red-100 shadow-sm"
          >
            <Ionicons name="log-out-outline" size={22} color="#ef4444" />
            <Text className="text-red-500 font-bold text-lg ml-2">Sign Out</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
