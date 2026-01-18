import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { ArrowLeft, Share2, Menu, ChevronLeft, ChevronRight } from 'lucide-react-native';

// Define types
type Assignment = {
  id: string;
  title: string;
  company: string;
  date: number;
  type: 'billable' | 'non-billable' | 'tentative' | 'holiday' | 'completed';
};

// Mock data for assignments
const mockAssignments: Assignment[] = [
  { id: '1', title: 'Client Meeting', company: 'TechCorp', date: 2, type: 'billable' },
  { id: '2', title: 'Project Planning', company: 'Innovate Ltd', date: 9, type: 'non-billable' },
  { id: '3', title: 'Team Workshop', company: 'Global Solutions', date: 15, type: 'tentative' },
  { id: '4', title: 'Product Demo', company: 'Future Systems', date: 16, type: 'billable' },
  { id: '5', title: 'Quarterly Review', company: 'Enterprise Inc', date: 23, type: 'completed' },
  { id: '6', title: 'Training Session', company: 'Education Co', date: 30, type: 'non-billable' },
];

// Constants for calendar
const daysInMonth = 31;
const startDay = 3; // 0 = Sunday, 1 = Monday, etc.
const selectedMonth = 'October';
const selectedYear = '2023';
const selectedConsultant = 'Avijit Chatterjee';

const ConsultantScheduleScreen = () => {
  const [selectedDate, setSelectedDate] = useState<number | null>(15);

  const getAssignmentForDate = (date: number): Assignment | undefined => {
    return mockAssignments.find(a => a.date === date);
  };

  const getDateColor = (date: number): string => {
    const assignment = getAssignmentForDate(date);
    if (!assignment) return 'bg-transparent';

    switch (assignment.type) {
      case 'billable':
        return 'bg-[#17a2b8]';
      case 'non-billable':
        return 'bg-[#ff6b35]';
      case 'tentative':
        return 'bg-[#d4e157]';
      case 'holiday':
        return 'bg-[#e53935]';
      case 'completed':
        return 'bg-[#66bb6a]';
      default:
        return 'bg-transparent';
    }
  };

  const getDateStyle = (date: number): string => {
    const assignment = getAssignmentForDate(date);
    if (!assignment) return '';

    if (date === 15) return 'rounded-lg'; // Square style
    if (date === 2 || date === 9 || date === 16 || date === 23) return 'rounded-full'; // Circular style
    return 'rounded-full';
  };

  const renderCalendarDays = () => {
    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startDay; i++) {
      days.push(<View key={`empty-${i}`} className="flex-1 basis-[13%]" />);
    }

    // Add the days of the month
    for (let date = 1; date <= daysInMonth; date++) {
      const assignment = getAssignmentForDate(date);
      const hasAssignment = !!assignment;
      const isSelected = selectedDate === date;

      days.push(
        <TouchableOpacity
          key={date}
          onPress={() => setSelectedDate(date)}
          className="flex-1 basis-[13%] items-center justify-center py-3"
          activeOpacity={0.7}
        >
          <View className={`w-12 h-12 items-center justify-center ${hasAssignment ? getDateColor(date) : ''} ${hasAssignment ? getDateStyle(date) : ''} ${isSelected ? 'border-2 border-[#17a2b8]' : ''}`}>
            <Text className={`text-base font-bold ${hasAssignment ? 'text-white' : 'text-gray-800'}`}>
              {date.toString().padStart(2, '0')}
            </Text>
          </View>
        </TouchableOpacity>
      );
    }

    return days;
  };

  const selectedAssignments = selectedDate 
    ? mockAssignments.filter(a => a.date === selectedDate)
    : mockAssignments;

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="light-content" backgroundColor="#17a2b8" />

      {/* Header */}
      <View className="bg-[#17a2b8] pt-12 pb-4 px-4">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center flex-1">
            <TouchableOpacity activeOpacity={0.7} className="mr-3">
              <ArrowLeft size={24} color="#ffffff" />
            </TouchableOpacity>
            <Text className="text-white text-lg font-bold flex-1" numberOfLines={1}>
              Consultant Schedule - Avijit Ch...
            </Text>
          </View>
          <TouchableOpacity activeOpacity={0.7}>
            <Share2 size={24} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Filter Section */}
        <View className="bg-white p-4 border-b border-gray-200">
          <View className="flex-row gap-3 mb-3">
            <View className="flex-1">
              <Text className="text-xs font-bold text-gray-800 mb-2">Month</Text>
              <View className="border border-gray-300 rounded px-3 py-2 bg-white">
                <Text className="text-sm text-gray-800">{selectedMonth}</Text>
              </View>
            </View>

            <View className="flex-1">
              <Text className="text-xs font-bold text-gray-800 mb-2">Year</Text>
              <View className="border border-gray-300 rounded px-3 py-2 bg-white">
                <Text className="text-sm text-gray-800">{selectedYear}</Text>
              </View>
            </View>

            <View className="flex-1">
              <Text className="text-xs font-bold text-gray-800 mb-2">Consultant</Text>
              <View className="border border-gray-300 rounded px-3 py-2 bg-white">
                <Text className="text-sm text-gray-800">{selectedConsultant}</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity className="bg-[#17a2b8] rounded py-2 px-6 self-end" activeOpacity={0.8}>
            <Text className="text-white font-bold text-sm">Go</Text>
          </TouchableOpacity>
        </View>

        {/* Calendar Header */}
        <View className="bg-gray-100 p-4">
          <View className="flex-row items-center justify-between mb-4">
            <TouchableOpacity activeOpacity={0.7} className="p-2">
              <Menu size={24} color="#666666" />
            </TouchableOpacity>

            <View className="flex-row items-center gap-4">
              <TouchableOpacity activeOpacity={0.7}>
                <ChevronLeft size={24} color="#666666" />
              </TouchableOpacity>

              <Text className="text-xl font-bold text-gray-800">
                {selectedMonth} {selectedYear}
              </Text>

              <TouchableOpacity activeOpacity={0.7}>
                <ChevronRight size={24} color="#666666" />
              </TouchableOpacity>
            </View>

            <View className="w-8" />
          </View>

          {/* Legend */}
          <View className="flex-row flex-wrap gap-3 mb-4">
            <View className="flex-row items-center gap-1">
              <View className="w-4 h-4 bg-[#17a2b8] rounded" />
              <Text className="text-xs text-gray-600">Billable</Text>
            </View>
            <View className="flex-row items-center gap-1">
              <View className="w-4 h-4 bg-[#ff6b35] rounded" />
              <Text className="text-xs text-gray-600">Non Billable</Text>
            </View>
            <View className="flex-row items-center gap-1">
              <View className="w-4 h-4 bg-[#d4e157] rounded" />
              <Text className="text-xs text-gray-600">Tentative</Text>
            </View>
            <View className="flex-row items-center gap-1">
              <View className="w-4 h-4 bg-[#e53935] rounded" />
              <Text className="text-xs text-gray-600">Holiday</Text>
            </View>
            <View className="flex-row items-center gap-1">
              <View className="w-4 h-4 bg-[#66bb6a] rounded" />
              <Text className="text-xs text-gray-600">Completed</Text>
            </View>
          </View>

          {/* Day Headers */}
          <View className="flex-row bg-white border-t border-b border-gray-300">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
              <View key={index} className="flex-1 basis-[13%] items-center py-2 border-r border-gray-300">
                <Text className="text-sm font-bold text-gray-800">{day}</Text>
              </View>
            ))}
          </View>

          {/* Calendar Grid */}
          <View className="bg-white flex-row flex-wrap">
            {renderCalendarDays()}
          </View>
        </View>

        {/* Assignment Details */}
        <View className="bg-white p-4">
          {selectedAssignments.map((assignment, index) => (
            <View key={index} className="flex-row items-center gap-2 mb-3">
              <View className={`w-4 h-4 ${getDateColor(assignment.date)} rounded`} />
              <View className="flex-1">
                <Text className="text-sm font-semibold text-gray-800">{assignment.title}</Text>
                <Text className="text-xs text-gray-600">{assignment.company}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View className="bg-white border-t border-gray-200 flex-row">
        <TouchableOpacity className="flex-1 items-center py-4" activeOpacity={0.7}>
          <View className="w-6 h-6 border-2 border-gray-400 rounded" />
          <Text className="text-xs text-gray-600 mt-1">Home</Text>
        </TouchableOpacity>

        <TouchableOpacity className="flex-1 items-center py-4 border-t-2 border-[#17a2b8]" activeOpacity={0.7}>
          <View className="w-6 h-6 border-2 border-[#17a2b8] rounded flex items-center justify-center">
            <Text className="text-[#17a2b8] text-xs font-bold">15</Text>
          </View>
          <Text className="text-xs text-[#17a2b8] mt-1 font-semibold">Schedule</Text>
        </TouchableOpacity>

        <TouchableOpacity className="flex-1 items-center py-4" activeOpacity={0.7}>
          <View className="w-6 h-6 border-2 border-gray-400 rounded" />
          <Text className="text-xs text-gray-600 mt-1">Files</Text>
        </TouchableOpacity>

        <TouchableOpacity className="flex-1 items-center py-4" activeOpacity={0.7}>
          <View className="w-6 h-6 border-2 border-gray-400 rounded-full" />
          <Text className="text-xs text-gray-600 mt-1">Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ConsultantScheduleScreen;