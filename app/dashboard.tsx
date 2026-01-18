import React, { useState } from "react";
import {
View,
Text,
ScrollView,
TouchableOpacity,
Image,
Modal,
Dimensions,
StatusBar,
} from "react-native";
import { useRouter } from "expo-router";
import {
Calendar,
TrendingUp,
Award,
ChevronRight,
X,
FileText,
Users,
BarChart3,
CheckCircle,
} from "lucide-react-native";

const { width } = Dimensions.get("window");

interface Assignment {
id: string;
date: string;
month: string;
title: string;
subtitle: string;
}

interface PopupData {
id: string;
title: string;
description: string;
status: string;
}

export default function DashboardScreen() {
const router = useRouter();
const [selectedPopup, setSelectedPopup] = useState<string | null>(null);
const [activeTab, setActiveTab] = useState<"dashboard" | "attendance">("dashboard");

// Mock data for the scrollable list
const assignments: Assignment[] = [
{
id: "1",
date: "07",
month: "Feb",
title: "EMS Implementation",
subtitle: "NRB",
},
{
id: "2",
date: "10",
month: "Feb",
title: "DFM/DFA & IQA Training",
subtitle: "Excel Controlinkage",
},
{
id: "3",
date: "13",
month: "Feb",
title: "Six Sigma Training & Implementation",
subtitle: "Exideindustries",
},
{
id: "4",
date: "14",
month: "Feb",
title: "IATF Implementation",
subtitle: "Harman International India Pvt. Ltd.",
},
{
id: "5",
date: "15",
month: "Feb",
title: "NPD Process Implementation",
subtitle: "Tech Solutions Ltd.",
},
];

// Mock data for popups
const popupDataMap: Record<string, PopupData[]> = {
schedule: [
{
id: "1",
title: "Team Meeting",
description: "Weekly sync with team",
status: "Upcoming",
},
{
id: "2",
title: "Client Presentation",
description: "Q1 Results Review",
status: "Today",
},
{
id: "3",
title: "Training Session",
description: "New process training",
status: "Tomorrow",
},
{
id: "4",
title: "Performance Review",
description: "Monthly evaluation",
status: "Next Week",
},
],
assignments: [
{
id: "1",
title: "Project Alpha",
description: "Implementation phase",
status: "In Progress",
},
{
id: "2",
title: "Quality Audit",
description: "ISO certification",
status: "Pending",
},
{
id: "3",
title: "Training Module",
description: "Employee development",
status: "Completed",
},
{
id: "4",
title: "Process Optimization",
description: "Lean Six Sigma",
status: "In Progress",
},
],
utilization: [
{
id: "1",
title: "Resource Allocation",
description: "Team capacity planning",
status: "95%",
},
{
id: "2",
title: "Equipment Usage",
description: "Machinery efficiency",
status: "87%",
},
{
id: "3",
title: "Time Management",
description: "Project timelines",
status: "92%",
},
{
id: "4",
title: "Budget Utilization",
description: "Financial tracking",
status: "78%",
},
],
};

// Clickable cards data
const quickAccessCards = [
{
id: "1",
title: "Reports",
image:
"https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8RGF0YSUyMGFuYWx5dGljc3xlbnwwfHwwfHx8MA%3D%3D",
route: "/reports",
},
{
id: "2",
title: "Analytics",
image:
"https://images.unsplash.com/photo-1584254520678-31fe4dce5306?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fCUyMkRhdGElMjBhbmFseXRpY3MlMjBkYXNoYm9hcmR8ZW58MHx8MHx8fDA%3D",
route: "/analytics",
},
{
id: "3",
title: "Team",
image:
"https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QnVzaW5lc3MlMjBvZmZpY2UlMjB0ZWFtd29ya3xlbnwwfHwwfHx8MA%3D%3D",
route: "/team",
},
];

const renderPopupModal = () => {
if (!selectedPopup) return null;

const data = popupDataMap[selectedPopup] || [];
const titles = {
schedule: "Schedule",
assignments: "Assignments",
utilization: "Utilization",
};

return (
<Modal
visible={!!selectedPopup}
transparent
animationType="fade"
onRequestClose={() => setSelectedPopup(null)}
>
<View className="flex-1 bg-black/50 justify-center items-center p-4">
<View className="bg-white rounded-2xl w-full max-w-md max-h-[70%]">
{/* Modal Header */}
<View className="flex-row items-center justify-between p-4 border-b border-gray-200">
<Text className="text-xl font-bold text-gray-800">
{titles[selectedPopup as keyof typeof titles]}
</Text>
<TouchableOpacity
onPress={() => setSelectedPopup(null)}
className="p-2 rounded-full bg-gray-100 active:bg-gray-200"
>
<X size={20} color="#374151" />
</TouchableOpacity>
</View>

{/* Modal Content */}
<ScrollView className="p-4">
{data.map((item) => (
<View
key={item.id}
className="bg-gray-50 rounded-xl p-4 mb-3 border border-gray-100"
>
<View className="flex-row items-center justify-between mb-2">
<Text className="text-base font-semibold text-gray-800 flex-1">
{item.title}
</Text>
<View className="bg-[#17a2b8] rounded-full px-3 py-1">
<Text className="text-xs font-medium text-white">
{item.status}
</Text>
</View>
</View>
<Text className="text-sm text-gray-600">
{item.description}
</Text>
</View>
))}
</ScrollView>
</View>
</View>
</Modal>
);
};

const renderDashboardContent = () => (
<ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
{/* Header Section */}
<View className="p-6 pb-4">
<Text className="text-white text-2xl font-bold mb-1">Dashboard</Text>
<Text className="text-white/80 text-sm">Welcome back, Avijit</Text>
</View>

{/* TOP SECTION: Profile Card */}
<View className="px-6 mb-6">
<View className="bg-white rounded-3xl p-6 shadow-lg">
{/* Profile Header */}
<View className="flex-row items-center mb-6">
<View className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden mr-4">
<Image
source={{
uri: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UHJvZmVzc2lvbmFsJTIwYnVzaW5lc3MlMjBhdHRpcmV8ZW58MHx8MHx8fDA%3D",
}}
style={{ width: 96, height: 96 }}
resizeMode="cover"
/>
</View>
<View className="flex-1">
<Text className="text-xl font-bold text-gray-800 mb-1">
Avijit Chobey
</Text>
<Text className="text-sm text-gray-500">achobey@omnex.com</Text>
</View>
</View>

{/* Stats Grid */}
<View className="flex-row flex-wrap gap-4">
{/* Schedule */}
<TouchableOpacity
onPress={() => setSelectedPopup("schedule")}
className="flex-1 min-w-[45%] bg-[#17a2b8]/10 rounded-2xl p-4 items-center active:opacity-70"
>
<Calendar size={32} color="#17a2b8" />
<Text className="text-3xl font-bold text-[#17a2b8] mt-2">
95%
</Text>
<Text className="text-sm text-gray-600 font-medium">
Schedule
</Text>
</TouchableOpacity>

{/* Utilization */}
<TouchableOpacity
onPress={() => setSelectedPopup("utilization")}
className="flex-1 min-w-[45%] bg-[#17a2b8]/10 rounded-2xl p-4 items-center active:opacity-70"
>
<TrendingUp size={32} color="#17a2b8" />
<Text className="text-3xl font-bold text-[#17a2b8] mt-2">
95%
</Text>
<Text className="text-sm text-gray-600 font-medium">
Utilization
</Text>
</TouchableOpacity>

{/* Man Days */}
<View className="flex-1 min-w-[30%] bg-gray-50 rounded-2xl p-4 items-center">
<Text className="text-3xl font-bold text-gray-700">19</Text>
<Text className="text-xs text-gray-500 font-medium">
Man Days
</Text>
</View>

{/* Assignment */}
<TouchableOpacity
onPress={() => setSelectedPopup("assignments")}
className="flex-1 min-w-[30%] bg-gray-50 rounded-2xl p-4 items-center active:opacity-70"
>
<Text className="text-3xl font-bold text-gray-700">16</Text>
<Text className="text-xs text-gray-500 font-medium">
Assignment
</Text>
</TouchableOpacity>

{/* Ratings */}
<View className="flex-1 min-w-[30%] bg-gray-50 rounded-2xl p-4 items-center">
<Text className="text-3xl font-bold text-gray-700">0.0</Text>
<Text className="text-xs text-gray-500 font-medium">
Ratings
</Text>
</View>
</View>
</View>
</View>

{/* TOP SECTION: Clickable Image Cards */}
<View className="px-6 mb-6">
<Text className="text-white text-lg font-bold mb-4">
Quick Access
</Text>
<ScrollView
horizontal
showsHorizontalScrollIndicator={false}
className="max-h-48"
>
{quickAccessCards.map((card, index) => (
<TouchableOpacity
key={card.id}
onPress={() => router.push(card.route as any)}
className="mr-4 active:opacity-80"
style={{ width: width * 0.7 }}
>
<View className="bg-white rounded-2xl overflow-hidden shadow-lg">
<Image
source={{ uri: card.image }}
style={{ width: width * 0.7, height: 140 }}
resizeMode="cover"
/>
<View className="absolute inset-0 bg-black/30 justify-end p-4">
<Text className="text-white text-xl font-bold">
{card.title}
</Text>
</View>
</View>
</TouchableOpacity>
))}
</ScrollView>
</View>

{/* MIDDLE SECTION: View Toggle and Filters */}
<View className="px-6 mb-6">
{/* View Toggle Buttons */}
<View className="flex-row gap-2 mb-4">
<TouchableOpacity className="bg-white rounded-full px-4 py-2 active:opacity-80">
<Text className="text-[#17a2b8] font-semibold">Day</Text>
</TouchableOpacity>
<TouchableOpacity className="bg-[#17a2b8] rounded-full px-4 py-2 active:opacity-80">
<Text className="text-white font-semibold">Month</Text>
</TouchableOpacity>
</View>

{/* Filter Buttons */}
<View className="flex-row flex-wrap gap-3">
<TouchableOpacity className="bg-[#5C7CFA] rounded-full px-6 py-3 active:opacity-80">
<Text className="text-white font-semibold">All</Text>
</TouchableOpacity>
<TouchableOpacity className="bg-[#51CF66] rounded-full px-6 py-3 active:opacity-80">
<Text className="text-white font-semibold">February</Text>
</TouchableOpacity>
<TouchableOpacity className="bg-[#17a2b8] rounded-full px-6 py-3 active:opacity-80">
<Text className="text-white font-semibold">2018</Text>
</TouchableOpacity>
</View>
</View>

{/* BOTTOM SECTION: Scrollable List */}
<View className="bg-white rounded-t-3xl pt-6 px-6 min-h-[400px]">
<Text className="text-gray-800 text-xl font-bold mb-4">
Recent Assignments
</Text>

{assignments.map((assignment, index) => (
<TouchableOpacity
key={assignment.id}
onPress={() => router.push("/assignment-detail")}
className="flex-row items-center mb-4 pb-4 border-b border-gray-100 active:opacity-70"
>
{/* Date Section */}
<View className="items-center mr-4 w-16">
<Text className="text-3xl font-bold text-gray-800">
{assignment.date}
</Text>
<Text className="text-sm text-gray-500">
{assignment.month}
</Text>
</View>

{/* Status Indicator */}
<View className="w-3 h-3 rounded-full bg-[#17a2b8] mr-4" />

{/* Content Section */}
<View className="flex-1">
<Text className="text-base font-semibold text-gray-800 mb-1">
{assignment.title}
</Text>
<Text className="text-sm text-gray-500">
{assignment.subtitle}
</Text>
</View>

{/* Arrow Icon */}
<ChevronRight size={20} color="#9CA3AF" />
</TouchableOpacity>
))}

{/* Bottom Spacing */}
<View className="h-8" />
</View>
</ScrollView>
);

const renderAttendanceContent = () => (
<ScrollView className="flex-1 bg-gray-50" showsVerticalScrollIndicator={false}>
{/* Header */}
<View className="bg-[#17a2b8] pt-12 pb-4 px-4">
<Text className="text-white text-lg font-bold text-center">
Attendance
</Text>
<Text className="text-white text-center text-base font-semibold mt-1">
MTBD Chinchwad Internal Audit
</Text>
<Text className="text-white/90 text-center text-sm mt-1">
Date: 01 - 31 May, 2018
</Text>
</View>

{/* Attendance Summary Cards */}
<View className="p-4">
<View className="flex-row gap-3 mb-4">
<View className="flex-1 bg-white rounded-xl p-4 shadow-sm">
<Text className="text-gray-500 text-sm">Total Participants</Text>
<Text className="text-2xl font-bold text-gray-800 mt-1">12</Text>
</View>
<View className="flex-1 bg-white rounded-xl p-4 shadow-sm">
<Text className="text-gray-500 text-sm">Present Today</Text>
<Text className="text-2xl font-bold text-[#5cb85c] mt-1">10</Text>
</View>
</View>

{/* Attendance List */}
<View className="bg-white rounded-xl shadow-sm mb-4">
<View className="p-4 border-b border-gray-100">
<Text className="text-gray-800 font-semibold">Attendance Records</Text>
</View>

{/* Participant List */}
<View className="p-4">
{[
{ id: '1', name: 'Raj Kumar', present: true },
{ id: '2', name: 'Amit Sharma', present: true },
{ id: '3', name: 'Priya Patel', present: false },
{ id: '4', name: 'Suresh Mehta', present: true },
{ id: '5', name: 'Neha Singh', present: true },
].map((participant) => (
<View 
key={participant.id} 
className="flex-row items-center py-3 border-b border-gray-100"
>
<View className="w-10 h-10 rounded-full bg-gray-200 mr-3 overflow-hidden">
<Image
source={{ uri: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UHJvZmVzc2lvbmFsJTIwYnVzaW5lc3MlMjBhdHRpcmV8ZW58MHx8MHx8fDA%3D" }}
className="w-full h-full"
/>
</View>
<View className="flex-1">
<Text className="text-gray-800 font-medium">{participant.name}</Text>
</View>
<View className={`w-6 h-6 rounded-full ${participant.present ? 'bg-[#5cb85c]' : 'bg-gray-300'} items-center justify-center`}>
{participant.present ? (
<CheckCircle size={16} color="#FFFFFF" fill="#5cb85c" />
) : (
<X size={16} color="#FFFFFF" />
)}
</View>
</View>
))}
</View>
</View>

{/* Attendance Calendar Preview */}
<View className="bg-white rounded-xl shadow-sm">
<View className="p-4 border-b border-gray-100">
<Text className="text-gray-800 font-semibold">Attendance Calendar</Text>
</View>
<View className="p-4">
<ScrollView horizontal showsHorizontalScrollIndicator={false}>
<View className="flex-row gap-2">
{Array.from({ length: 10 }, (_, i) => i + 1).map(day => (
<View key={day} className="items-center">
<Text className="text-xs text-gray-500 mb-1">May {day}</Text>
<View className="w-12 h-12 rounded-full bg-[#5cb85c] items-center justify-center">
<CheckCircle size={24} color="#FFFFFF" fill="#5cb85c" />
</View>
</View>
))}
</View>
</ScrollView>
</View>
</View>
</View>
</ScrollView>
);

return (
<View className="flex-1 bg-[#17a2b8]">
<StatusBar barStyle="light-content" backgroundColor="#17a2b8" />

{activeTab === "dashboard" ? renderDashboardContent() : renderAttendanceContent()}

{/* Tab Navigation */}
<View className="flex-row bg-white border-t border-gray-200">
<TouchableOpacity
className={`flex-1 py-4 items-center ${activeTab === "dashboard" ? "bg-[#17a2b8]/10" : ""}`}
onPress={() => setActiveTab("dashboard")}
>
<BarChart3 size={24} color={activeTab === "dashboard" ? "#17a2b8" : "#9CA3AF"} />
<Text className={`text-xs mt-1 ${activeTab === "dashboard" ? "text-[#17a2b8] font-semibold" : "text-gray-500"}`}>
Dashboard
</Text>
</TouchableOpacity>

<TouchableOpacity
className={`flex-1 py-4 items-center ${activeTab === "attendance" ? "bg-[#17a2b8]/10" : ""}`}
onPress={() => setActiveTab("attendance")}
>
<CheckCircle size={24} color={activeTab === "attendance" ? "#17a2b8" : "#9CA3AF"} />
<Text className={`text-xs mt-1 ${activeTab === "attendance" ? "text-[#17a2b8] font-semibold" : "text-gray-500"}`}>
Attendance
</Text>
</TouchableOpacity>
</View>

{/* Popup Modal */}
{renderPopupModal()}
</View>
);
}