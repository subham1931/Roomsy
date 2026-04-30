import { View, Text, TextInput, TouchableOpacity, Image, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

const mockPGs = [
  {
    id: '1',
    name: 'Sunrise Premium PG',
    location: 'Koramangala, Bangalore',
    price: '₹8,000/mo',
    rating: '4.5',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2340&auto=format&fit=crop',
    sharing: ['1-sharing', '2-sharing']
  },
  {
    id: '2',
    name: 'Cozy Living Spaces',
    location: 'HSR Layout, Bangalore',
    price: '₹6,500/mo',
    rating: '4.2',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1c24240f38?q=80&w=2274&auto=format&fit=crop',
    sharing: ['2-sharing', '3-sharing', '4-sharing']
  },
  {
    id: '3',
    name: 'Elite Mens Hostel',
    location: 'Indiranagar, Bangalore',
    price: '₹10,000/mo',
    rating: '4.8',
    image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=2338&auto=format&fit=crop',
    sharing: ['1-sharing']
  },
  {
    id: '4',
    name: 'Urban Nest PG',
    location: 'BTM Layout, Bangalore',
    price: '₹7,000/mo',
    rating: '4.1',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2338&auto=format&fit=crop',
    sharing: ['2-sharing', '3-sharing']
  }
];

export default function HomeTab() {
  const [searchQuery, setSearchQuery] = useState('');

  const renderPGCard = ({ item }: { item: typeof mockPGs[0] }) => (
    <TouchableOpacity className="bg-white rounded-3xl mb-6 shadow-sm border border-gray-100 overflow-hidden">
      <Image 
        source={{ uri: item.image }} 
        className="w-full h-56"
        resizeMode="cover"
      />
      {/* Rating Badge */}
      <View className="absolute top-4 right-4 bg-white/95 px-2 py-1 rounded-full flex-row items-center shadow-sm">
        <Ionicons name="star" size={14} color="#fbbf24" />
        <Text className="text-xs font-bold ml-1 text-gray-800">{item.rating}</Text>
      </View>
      
      <View className="p-5">
        <View className="flex-row justify-between items-start mb-3">
          <View className="flex-1 pr-4">
            <Text className="text-xl font-bold text-gray-900 mb-1" numberOfLines={1}>{item.name}</Text>
            <View className="flex-row items-center">
              <Ionicons name="location" size={14} color="#9ca3af" />
              <Text className="text-gray-500 ml-1 text-sm">{item.location}</Text>
            </View>
          </View>
          <Text className="text-xl font-bold text-[#821eff]">{item.price}</Text>
        </View>

        {/* Separator line */}
        <View className="h-[1px] bg-gray-100 w-full mb-3" />

        <Text className="text-gray-700 font-semibold mb-2 text-sm">Available Options</Text>
        <View className="flex-row flex-wrap gap-2">
          {item.sharing.map((share, index) => (
            <View key={index} className="bg-[#f3e8ff] px-3 py-1.5 rounded-xl border border-[#e9d5ff]">
              <Text className="text-[#821eff] text-xs font-bold">{share}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-[#f9fafb]" edges={['right', 'left']}>
      {/* Search and Filter */}
      <View className="px-5 pt-5 pb-5 flex-row items-center gap-3">
        <View className="flex-1 flex-row items-center bg-white border border-gray-200 rounded-2xl px-4 h-14 shadow-sm">
          <Ionicons name="search" size={20} color="#9ca3af" />
          <TextInput 
            className="flex-1 ml-3 text-base text-gray-800 p-0"
            placeholder="Search for PGs, Hostels..."
            placeholderTextColor="#9ca3af"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity className="bg-[#821eff] w-14 h-14 rounded-2xl items-center justify-center shadow-sm">
          <Ionicons name="options" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <FlatList
        data={mockPGs}
        keyExtractor={(item) => item.id}
        renderItem={renderPGCard}
        contentContainerClassName="px-5 pb-20 pt-2"
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <View className="flex-row justify-between items-end mb-5">
            <Text className="text-xl font-bold text-gray-900">Recommended for you</Text>
            <TouchableOpacity>
              <Text className="text-[#821eff] font-bold text-sm mb-0.5">See All</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
