import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StatusBar, Animated, Dimensions, Alert } from 'react-native';
import { User, Lock } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { cssInterop } from 'nativewind';

cssInterop(LinearGradient, {
className: 'style',
});

const { width, height } = Dimensions.get('window');

export default function LoginScreen() {
const router = useRouter();
const [showSplash, setShowSplash] = useState(true);
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const [isLoading, setIsLoading] = useState(false);
const fadeAnim = new Animated.Value(0);
const scaleAnim = new Animated.Value(0.3);

useEffect(() => {
// Splash screen animation
Animated.parallel([
Animated.timing(fadeAnim, {
toValue: 1,
duration: 800,
useNativeDriver: true,
}),
Animated.spring(scaleAnim, {
toValue: 1,
tension: 10,
friction: 3,
useNativeDriver: true,
}),
]).start();

// Hide splash after 3 seconds
const timer = setTimeout(() => {
Animated.timing(fadeAnim, {
toValue: 0,
duration: 500,
useNativeDriver: true,
}).start(() => setShowSplash(false));
}, 3000);

return () => clearTimeout(timer);
}, []);

const handleLogin = async () => {
// Basic validation
if (!username.trim() || !password.trim()) {
Alert.alert('Validation Error', 'Please enter both username and password');
return;
}

setIsLoading(true);

// Simulate backend validation (in a real app, this would be an API call)
try {
await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay

// Mock validation - in a real app, this would come from your backend
const isValidUser = username === 'admin' && password === 'password123';

if (isValidUser) {
// Navigate to dashboard on successful login
router.push('/dashboard');
} else {
// Show error for invalid credentials
Alert.alert(
'Authentication Failed',
'Invalid username or password. Please try again.',
[{ text: 'OK' }]
);
}
} catch (error) {
Alert.alert(
'Login Error',
'Unable to connect to authentication service. Please try again later.',
[{ text: 'OK' }]
);
} finally {
setIsLoading(false);
}
};

const handleForgotPassword = () => {
// Mock forgot password functionality
console.log('Forgot password clicked');
};

if (showSplash) {
return (
<LinearGradient
colors={['#17a2b8', '#138496']}
className="flex-1 items-center justify-center"
>
<StatusBar barStyle="light-content" backgroundColor="#17a2b8" />
<Animated.View
style={{
opacity: fadeAnim,
transform: [{ scale: scaleAnim }],
}}
className="items-center"
>
<View className="items-center mb-8">
{/* OPEX Logo Representation */}
<View className="flex-row items-center mb-4">
<View className="w-20 h-20 rounded-full bg-white items-center justify-center mr-4">
<View className="w-16 h-16 rounded-full border-4 border-[#17a2b8]">
<View className="w-full h-full items-center justify-center">
<View className="w-8 h-8 bg-[#17a2b8] rounded-full" />
</View>
</View>
</View>
<Text className="text-white text-5xl font-bold tracking-wider">OPEX</Text>
</View>
<Text className="text-white text-sm tracking-widest uppercase">
Omnex Performance Excellence
</Text>
</View>
</Animated.View>
</LinearGradient>
);
}

return (
<LinearGradient
colors={['#17a2b8', '#138496']}
className="flex-1"
>
<StatusBar barStyle="light-content" backgroundColor="#17a2b8" />

<View className="flex-1 px-6 justify-center">
{/* Logo Section */}
<View className="items-center mb-16">
<View className="flex-row items-center mb-4">
<View className="w-16 h-16 rounded-full bg-white items-center justify-center mr-3">
<View className="w-12 h-12 rounded-full border-4 border-[#17a2b8]">
<View className="w-full h-full items-center justify-center">
<View className="w-6 h-6 bg-[#17a2b8] rounded-full" />
</View>
</View>
</View>
<Text className="text-white text-4xl font-bold tracking-wider">OPEX</Text>
</View>
<Text className="text-white text-xs tracking-widest uppercase opacity-90">
Omnex Performance Excellence
</Text>
</View>

{/* Login Form */}
<View className="gap-4">
{/* Username Input */}
<View className="bg-white/20 rounded-full px-5 py-4 flex-row items-center">
<User color="#FFFFFF" size={20} />
<TextInput
placeholder="Username"
placeholderTextColor="rgba(255, 255, 255, 0.7)"
value={username}
onChangeText={setUsername}
className="flex-1 ml-3 text-white text-base"
autoCapitalize="none"
editable={!isLoading}
/>
</View>

{/* Password Input */}
<View className="bg-white/20 rounded-full px-5 py-4 flex-row items-center">
<Lock color="#FFFFFF" size={20} />
<TextInput
placeholder="Password"
placeholderTextColor="rgba(255, 255, 255, 0.7)"
value={password}
onChangeText={setPassword}
secureTextEntry
className="flex-1 ml-3 text-white text-base"
editable={!isLoading}
/>
</View>

{/* Submit Button */}
<TouchableOpacity
onPress={handleLogin}
className="bg-[#0d7a8a] rounded-full py-4 mt-4 shadow-lg"
activeOpacity={0.8}
disabled={isLoading}
>
<Text className="text-white text-center text-lg font-semibold tracking-wide">
{isLoading ? 'VALIDATING...' : 'SUBMIT'}
</Text>
</TouchableOpacity>

{/* Forgot Password */}
<TouchableOpacity
onPress={handleForgotPassword}
className="mt-4"
activeOpacity={0.7}
disabled={isLoading}
>
<Text className="text-white text-center text-base">
Forgot Password?
</Text>
</TouchableOpacity>
</View>

{/* Bottom Spacing */}
<View className="h-20" />
</View>
</LinearGradient>
);
}