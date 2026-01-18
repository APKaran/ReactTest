import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';

export default function CalendarScreen() {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  // Get the first day of the month
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
  // Get the last day of the month
  const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
  
  // Get day names
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  // Get month names
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Function to go to previous month
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  // Function to go to next month
  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  // Generate calendar days
  const generateCalendarDays = () => {
    const days = [];
    const startDay = firstDayOfMonth.getDay();
    const totalDays = lastDayOfMonth.getDate();
    
    // Add empty spaces for days before the first day of month
    for (let i = 0; i < startDay; i++) {
      days.push(<View key={`empty-${i}`} className="basis-[14.28%] aspect-square" />);
    }
    
    // Add actual days
    for (let day = 1; day <= totalDays; day++) {
      const isToday = 
        new Date().getDate() === day && 
        new Date().getMonth() === currentDate.getMonth() &&
        new Date().getFullYear() === currentDate.getFullYear();

      days.push(
        <TouchableOpacity
          key={day}
          className={`basis-[14.28%] aspect-square items-center justify-center
            ${isToday ? 'bg-[#17a2b8] rounded-full' : ''}`}
        >
          <Text className={`text-base ${isToday ? 'text-white font-bold' : 'text-gray-800'}`}>
            {day}
          </Text>
        </TouchableOpacity>
      );
    }
    
    return days;
  };

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="bg-[#17a2b8] px-4 py-6">
        <Text className="text-white text-xl font-bold text-center">Calendar</Text>
      </View>

      {/* Month Navigation */}
      <View className="flex-row items-center justify-between px-4 py-4 bg-white">
        <TouchableOpacity 
          onPress={goToPreviousMonth}
          className="p-2 rounded-full bg-gray-100"
        >
          <ChevronLeft size={24} color="#17a2b8" />
        </TouchableOpacity>
        
        <Text className="text-lg font-semibold text-gray-800">
          {`${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`}
        </Text>
        
        <TouchableOpacity 
          onPress={goToNextMonth}
          className="p-2 rounded-full bg-gray-100"
        >
          <ChevronRight size={24} color="#17a2b8" />
        </TouchableOpacity>
      </View>

      {/* Day Names */}
      <View className="flex-row bg-gray-50 py-2">
        {dayNames.map((day) => (
          <View key={day} className="basis-[14.28%] items-center">
            <Text className="text-sm font-medium text-gray-600">{day}</Text>
          </View>
        ))}
      </View>

      {/* Calendar Grid */}
      <ScrollView className="flex-1 bg-white">
        <View className="flex-row flex-wrap">
          {generateCalendarDays()}
        </View>
        
        {/* Extra space at bottom for better scrolling */}
        <View className="h-4" />
      </ScrollView>
    </View>
  );
}