import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://zalhfjwduuesaixrijdy.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InphbGhmandkdXVlc2FpeHJpamR5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc0Mjg0OTgsImV4cCI6MjA5MzAwNDQ5OH0.NRK7W-0IcKrDjnGvZacYPj6A4tOkvz6z38pvhKucaUw';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
