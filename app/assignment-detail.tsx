import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Share2,
} from 'lucide-react-native';

export default function AssignmentDetailScreen() {
  const router = useRouter();

  // Mock assignment data matching the wireframe
  const assignmentDetails = [
    { label: 'Client Name', value: 'Excel Controlinkage' },
    { label: 'Activity Type', value: '1' },
    { label: 'Billable', value: 'Yes' },
    { label: 'Region', value: 'Pune' },
    { label: 'Training', value: '' },
    { label: 'Activity Days', value: '' },
    { label: 'Created Date', value: '11/27/2017' },
    { label: 'Last Modified Date', value: '01/29/2018' },
    { label: 'Created User', value: 'Atul' },
    { label: 'Contract Name', value: 'Excel Control Trainings' },
    { label: 'Consultant', value: '' },
    { label: 'Contract Mandays', value: '35' },
    { label: 'Remaining Mandays', value: '21' },
    { label: 'Location', value: '' },
    { label: 'Address', value: '' },
  ];

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar barStyle="light-content" backgroundColor="#17a2b8" />
      
      {/* Header */}
      <View className="bg-[#17a2b8] pt-3 pb-4 px-4">
        <View className="flex-row items-center justify-between">
          <TouchableOpacity
            onPress={() => router.back()}
            className="p-2 active:opacity-70"
          >
            <ArrowLeft size={24} color="#FFFFFF" />
          </TouchableOpacity>
          
          <Text className="text-white text-lg font-semibold flex-1 text-center mr-10">
            DFM/DFA & IQA Training
          </Text>
          
          <TouchableOpacity
            className="p-2 active:opacity-70"
          >
            <Share2 size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="p-4">
          {assignmentDetails.map((item, index) => (
            <View
              key={index}
              className="bg-white rounded-lg mb-2 overflow-hidden"
            >
              <View className="flex-row">
                {/* Label Column */}
                <View className="flex-1 bg-gray-100 p-4 border-r border-gray-200">
                  <Text className="text-gray-600 text-sm font-medium">
                    {item.label}
                  </Text>
                </View>
                
                {/* Value Column */}
                <View className="flex-1 bg-white p-4">
                  <Text className="text-gray-800 text-sm">
                    {item.value || '-'}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Bottom Spacing for navigation */}
        <View className="h-24" />
      </ScrollView>

      {/* Bottom Navigation */}
      <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex-row">
        <TouchableOpacity
          onPress={() => router.push('/dashboard')}
          className="flex-1 items-center py-3 active:bg-gray-50"
        >
          <View className="items-center">
            <View className="w-6 h-6 mb-1">
              <View className="w-full h-full bg-[#17a2b8] rounded" />
            </View>
            <Text className="text-[#17a2b8] text-xs font-semibold">
              Dashboard
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push('/schedule')}
          className="flex-1 items-center py-3 active:bg-gray-50"
        >
          <View className="items-center">
            <View className="w-6 h-6 mb-1">
              <View className="w-4 h-4 border-2 border-gray-400 rounded m-1" />
              <View className="absolute top-0 right-0 w-2 h-2 bg-gray-400 rounded-full" />
            </View>
            <Text className="text-gray-400 text-xs">
              Schedule
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          className="flex-1 items-center py-3 active:bg-gray-50"
        >
          <View className="items-center">
            <View className="w-6 h-6 mb-1">
              <View className="w-full h-4 bg-gray-400 rounded-t" />
              <View className="w-full h-1 bg-gray-400 mt-1" />
            </View>
            <Text className="text-gray-400 text-xs">
              Files
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          className="flex-1 items-center py-3 active:bg-gray-50"
        >
          <View className="items-center">
            <View className="w-6 h-6 mb-1">
              <View className="w-4 h-4 rounded-full border-2 border-gray-400 m-1" />
              <View className="absolute bottom-0 w-6 h-2 bg-gray-400 rounded-t-full" />
            </View>
            <Text className="text-gray-400 text-xs">
              Profile
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}