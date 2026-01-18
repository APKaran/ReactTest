import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { ChevronLeft, ChevronRight, Calendar, Download } from "lucide-react-native";
import { useRouter } from "expo-router";

// Mock data for consultants and their assignments
const mockConsultants = [
  "Abhijeet",
  "Abhinav",
  "Akito",
  "Alen",
  "Anandakumar",
  "Ananth",
  "Anil",
];

const mockAssignments = {
  "2024-06-13": {
    Abhijeet: { status: "billable", client: "TechCorp" },
    Abhinav: { status: "completed", client: "Innovate Inc" },
  },
  "2024-06-14": {
    Akito: { status: "tentative", client: "Global Systems" },
  },
  "2024-06-15": {
    Alen: { status: "non-billable", client: "Internal Training" },
    Anandakumar: { status: "non-billable", client: "Team Meeting" },
  },
  "2024-06-16": {
    Alen: { status: "non-billable", client: "Admin Work" },
    Anandakumar: { status: "non-billable", client: "Documentation" },
  },
  "2024-06-17": {
    Ananth: { status: "holiday", client: "Public Holiday" },
  },
  "2024-06-18": {
    Anil: { status: "billable", client: "Enterprise Solutions" },
  },
  "2024-06-19": {
    Abhijeet: { status: "tentative", client: "Pending Approval" },
    Abhinav: { status: "billable", client: "Cloud Services" },
  },
  "2024-06-20": {
    Akito: { status: "completed", client: "Migration Project" },
  },
};

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const years = ["2023", "2024", "2025", "2026"];

const locations = ["All Locations", "Chennai", "Bangalore", "Mumbai", "Delhi"];

export default function AdminScheduleScreen() {
  const router = useRouter();
  const [selectedMonth, setSelectedMonth] = useState("June");
  const [selectedYear, setSelectedYear] = useState("2024");
  const [selectedLocation, setSelectedLocation] = useState("Chennai");
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [showYearPicker, setShowYearPicker] = useState(false);
  const [showLocationPicker, setShowLocationPicker] = useState(false);

  // Generate dates for the selected month
  const getDatesInMonth = () => {
    const monthIndex = months.indexOf(selectedMonth);
    const year = parseInt(selectedYear);
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const dates = [];

    for (let day = 13; day <= Math.min(20, daysInMonth); day++) {
      const date = new Date(year, monthIndex, day);
      const dayName = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][
        date.getDay()
      ];
      dates.push({
        day,
        dayName,
        fullDate: `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(
          day
        ).padStart(2, "0")}`,
      });
    }
    return dates;
  };

  const dates = getDatesInMonth();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "billable":
        return "bg-[#17a2b8]";
      case "non-billable":
        return "bg-[#ff8c42]";
      case "tentative":
        return "bg-[#ffd93d]";
      case "holiday":
        return "bg-[#e63946]";
      case "completed":
        return "bg-[#4caf50]";
      default:
        return "bg-gray-200";
    }
  };

  const navigateMonth = (direction: "prev" | "next") => {
    const currentIndex = months.indexOf(selectedMonth);
    if (direction === "prev") {
      if (currentIndex === 0) {
        setSelectedMonth(months[11]);
        setSelectedYear(String(parseInt(selectedYear) - 1));
      } else {
        setSelectedMonth(months[currentIndex - 1]);
      }
    } else {
      if (currentIndex === 11) {
        setSelectedMonth(months[0]);
        setSelectedYear(String(parseInt(selectedYear) + 1));
      } else {
        setSelectedMonth(months[currentIndex + 1]);
      }
    }
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="light-content" backgroundColor="#17a2b8" />

      {/* Header */}
      <View className="bg-[#17a2b8] px-4 py-4 pt-12">
        <View className="flex-row items-center justify-between">
          <TouchableOpacity
            onPress={() => router.back()}
            className="p-2"
            activeOpacity={0.7}
          >
            <ChevronLeft size={28} color="#FFFFFF" />
          </TouchableOpacity>
          <Text className="text-white text-xl font-bold flex-1 ml-2">
            Consultant Schedule - 1
          </Text>
          <TouchableOpacity className="p-2" activeOpacity={0.7}>
            <Download size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Filters */}
      <View className="bg-white px-4 py-4 border-b border-gray-200">
        <View className="flex-row gap-2 mb-3">
          {/* Month Picker */}
          <View className="flex-1">
            <Text className="text-gray-700 font-semibold mb-2 text-xs">
              Month
            </Text>
            <TouchableOpacity
              onPress={() => setShowMonthPicker(!showMonthPicker)}
              className="border border-gray-300 rounded-lg px-3 py-2.5 bg-white flex-row items-center justify-between"
              activeOpacity={0.7}
            >
              <Text className="text-gray-800">{selectedMonth}</Text>
              <ChevronRight size={16} color="#666" />
            </TouchableOpacity>
          </View>

          {/* Year Picker */}
          <View className="flex-1">
            <Text className="text-gray-700 font-semibold mb-2 text-xs">
              Year
            </Text>
            <TouchableOpacity
              onPress={() => setShowYearPicker(!showYearPicker)}
              className="border border-gray-300 rounded-lg px-3 py-2.5 bg-white flex-row items-center justify-between"
              activeOpacity={0.7}
            >
              <Text className="text-gray-800">{selectedYear}</Text>
              <ChevronRight size={16} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Location Picker */}
        <View className="flex-row gap-2">
          <View className="flex-1">
            <Text className="text-gray-700 font-semibold mb-2 text-xs">
              Consultant
            </Text>
            <TouchableOpacity
              onPress={() => setShowLocationPicker(!showLocationPicker)}
              className="border border-gray-300 rounded-lg px-3 py-2.5 bg-white flex-row items-center justify-between"
              activeOpacity={0.7}
            >
              <Text className="text-gray-800">{selectedLocation}</Text>
              <ChevronRight size={16} color="#666" />
            </TouchableOpacity>
          </View>

          {/* Go Button */}
          <View className="justify-end">
            <TouchableOpacity
              className="bg-[#17a2b8] rounded-lg px-6 py-2.5"
              activeOpacity={0.8}
            >
              <Text className="text-white font-bold text-base">Go</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Month Navigation */}
      <View className="bg-gray-50 py-3 px-4 flex-row items-center justify-between border-b border-gray-200">
        <TouchableOpacity
          onPress={() => navigateMonth("prev")}
          className="p-2"
          activeOpacity={0.7}
        >
          <ChevronLeft size={24} color="#17a2b8" />
        </TouchableOpacity>
        <Text className="text-gray-800 text-lg font-bold">
          {selectedMonth} {selectedYear}
        </Text>
        <TouchableOpacity
          onPress={() => navigateMonth("next")}
          className="p-2"
          activeOpacity={0.7}
        >
          <ChevronRight size={24} color="#17a2b8" />
        </TouchableOpacity>
      </View>

      {/* Legend */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="bg-white border-b border-gray-200 max-h-12"
      >
        <View className="flex-row gap-3 px-4 py-3">
          <View className="flex-row items-center gap-1.5">
            <View className="w-4 h-4 bg-[#17a2b8] rounded" />
            <Text className="text-xs text-gray-700">Billable</Text>
          </View>
          <View className="flex-row items-center gap-1.5">
            <View className="w-4 h-4 bg-[#ff8c42] rounded" />
            <Text className="text-xs text-gray-700">Non Billable</Text>
          </View>
          <View className="flex-row items-center gap-1.5">
            <View className="w-4 h-4 bg-[#ffd93d] rounded" />
            <Text className="text-xs text-gray-700">Tentative</Text>
          </View>
          <View className="flex-row items-center gap-1.5">
            <View className="w-4 h-4 bg-[#e63946] rounded" />
            <Text className="text-xs text-gray-700">Holiday</Text>
          </View>
          <View className="flex-row items-center gap-1.5">
            <View className="w-4 h-4 bg-[#4caf50] rounded" />
            <Text className="text-xs text-gray-700">Completed</Text>
          </View>
        </View>
      </ScrollView>

      {/* Calendar Grid */}
      <ScrollView className="flex-1">
        <ScrollView horizontal showsHorizontalScrollIndicator={true}>
          <View className="min-w-full">
            {/* Header Row */}
            <View className="flex-row border-b border-gray-300 bg-[#17a2b8]">
              <View className="w-24 border-r border-white px-2 py-3">
                <Text className="text-white font-bold text-sm text-center">
                  Date
                </Text>
              </View>
              {mockConsultants.map((consultant, index) => (
                <View
                  key={index}
                  className="w-28 border-r border-white px-2 py-3"
                >
                  <Text
                    className="text-white font-semibold text-xs text-center"
                    numberOfLines={1}
                  >
                    {consultant}
                  </Text>
                </View>
              ))}
            </View>

            {/* Date Rows */}
            {dates.map((date, dateIndex) => (
              <View
                key={dateIndex}
                className="flex-row border-b border-gray-200"
              >
                {/* Date Column */}
                <View className="w-24 border-r border-gray-200 bg-[#4dd0e1] px-2 py-4 justify-center">
                  <Text className="text-white font-bold text-2xl text-center">
                    {date.day}
                  </Text>
                  <Text className="text-white text-xs text-center mt-0.5">
                    {date.dayName}
                  </Text>
                </View>

                {/* Consultant Columns */}
                {mockConsultants.map((consultant, consultantIndex) => {
                  const assignment =
                    mockAssignments[date.fullDate]?.[consultant];
                  return (
                    <TouchableOpacity
                      key={consultantIndex}
                      className={`w-28 border-r border-gray-200 px-1 py-4 ${
                        assignment ? getStatusColor(assignment.status) : "bg-gray-100"
                      }`}
                      activeOpacity={0.7}
                      onPress={() => {
                        if (assignment) {
                          // Navigate to assignment details
                        }
                      }}
                    >
                      {assignment && (
                        <View className="items-center justify-center h-full">
                          <Text
                            className="text-white text-xs font-semibold text-center"
                            numberOfLines={2}
                          >
                            {assignment.client}
                          </Text>
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            ))}
          </View>
        </ScrollView>
      </ScrollView>

      {/* Dropdown Modals */}
      {showMonthPicker && (
        <View className="absolute top-40 left-4 right-52 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
          <ScrollView className="max-h-60">
            {months.map((month, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => {
                  setSelectedMonth(month);
                  setShowMonthPicker(false);
                }}
                className="px-4 py-3 border-b border-gray-100"
                activeOpacity={0.7}
              >
                <Text
                  className={`text-sm ${
                    month === selectedMonth
                      ? "text-[#17a2b8] font-bold"
                      : "text-gray-700"
                  }`}
                >
                  {month}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {showYearPicker && (
        <View className="absolute top-40 left-52 right-4 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
          <ScrollView className="max-h-60">
            {years.map((year, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => {
                  setSelectedYear(year);
                  setShowYearPicker(false);
                }}
                className="px-4 py-3 border-b border-gray-100"
                activeOpacity={0.7}
              >
                <Text
                  className={`text-sm ${
                    year === selectedYear
                      ? "text-[#17a2b8] font-bold"
                      : "text-gray-700"
                  }`}
                >
                  {year}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {showLocationPicker && (
        <View className="absolute top-56 left-4 right-32 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
          <ScrollView className="max-h-60">
            {locations.map((location, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => {
                  setSelectedLocation(location);
                  setShowLocationPicker(false);
                }}
                className="px-4 py-3 border-b border-gray-100"
                activeOpacity={0.7}
              >
                <Text
                  className={`text-sm ${
                    location === selectedLocation
                      ? "text-[#17a2b8] font-bold"
                      : "text-gray-700"
                  }`}
                >
                  {location}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
}