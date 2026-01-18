import React, { useState } from 'react';
import {
View,
Text,
ScrollView,
TouchableOpacity,
StatusBar,
TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
ChevronLeft,
ChevronRight,
Grid3x3,
Home,
Calendar as CalendarIcon,
Folder,
User,
CalendarDays,
Save,
} from 'lucide-react-native';

interface ScheduleEvent {
date: number;
day: string;
event?: string;
status: 'billable' | 'non-billable' | 'tentative' | 'holiday' | 'completed' | 'none';
}

export default function ScheduleScreen() {
const router = useRouter();
const [activeTab, setActiveTab] = useState<'schedule' | 'expense'>('schedule');
const [calendarView, setCalendarView] = useState<'day' | 'month'>('day');
const [selectedMonth, setSelectedMonth] = useState('June');
const [selectedYear, setSelectedYear] = useState('2018');
const [selectedConsultant, setSelectedConsultant] = useState('Avijit');

// Expense form state
const [expenseDate, setExpenseDate] = useState('');
const [fromLocation, setFromLocation] = useState('');
const [toLocation, setToLocation] = useState('');
const [kilometer, setKilometer] = useState('');
const [hotel, setHotel] = useState('');
const [localConveyance, setLocalConveyance] = useState('');
const [food, setFood] = useState('');
const [miscl, setMiscl] = useState('');

// Mock schedule data for June 2018
const scheduleData: ScheduleEvent[] = [
{ date: 1, day: 'Fri', status: 'none' },
{ date: 2, day: 'Sat', event: 'Team review meeting', status: 'non-billable' },
{ date: 3, day: 'Sun', status: 'none' },
{ date: 4, day: 'Mon', status: 'none' },
{ date: 5, day: 'Tue', status: 'none' },
{ date: 6, day: 'Wed', status: 'none' },
{ date: 7, day: 'Thu', status: 'none' },
{ date: 8, day: 'Fri', event: 'Client consultation', status: 'billable' },
{ date: 9, day: 'Sat', status: 'none' },
{ date: 10, day: 'Sun', status: 'holiday' },
{ date: 11, day: 'Mon', event: 'Project planning', status: 'tentative' },
{ date: 12, day: 'Tue', status: 'none' },
{ date: 13, day: 'Wed', event: 'Training session', status: 'completed' },
{ date: 14, day: 'Thu', status: 'none' },
{ date: 15, day: 'Fri', event: 'Performance review', status: 'billable' },
{ date: 16, day: 'Sat', status: 'none' },
{ date: 17, day: 'Sun', status: 'none' },
{ date: 18, day: 'Mon', status: 'none' },
{ date: 19, day: 'Tue', event: 'Workshop', status: 'non-billable' },
{ date: 20, day: 'Wed', status: 'none' },
{ date: 21, day: 'Thu', status: 'none' },
{ date: 22, day: 'Fri', event: 'Audit meeting', status: 'billable' },
{ date: 23, day: 'Sat', status: 'none' },
{ date: 24, day: 'Sun', status: 'none' },
{ date: 25, day: 'Mon', status: 'none' },
{ date: 26, day: 'Tue', event: 'Strategy session', status: 'tentative' },
{ date: 27, day: 'Wed', status: 'none' },
{ date: 28, day: 'Thu', status: 'none' },
{ date: 29, day: 'Fri', status: 'none' },
{ date: 30, day: 'Sat', status: 'none' },
];

const getStatusColor = (status: string) => {
switch (status) {
case 'billable':
return 'bg-[#00BCD4]';
case 'non-billable':
return 'bg-[#FF5722]';
case 'tentative':
return 'bg-[#CDDC39]';
case 'holiday':
return 'bg-[#F44336]';
case 'completed':
return 'bg-[#4CAF50]';
default:
return 'bg-gray-200';
}
};

const getStatusTextColor = (status: string) => {
switch (status) {
case 'billable':
case 'non-billable':
case 'holiday':
case 'completed':
return 'text-white';
case 'tentative':
return 'text-gray-800';
default:
return 'text-gray-500';
}
};

const calculateTotal = () => {
const km = parseFloat(kilometer) || 0;
const htl = parseFloat(hotel) || 0;
const lc = parseFloat(localConveyance) || 0;
const fd = parseFloat(food) || 0;
const ms = parseFloat(miscl) || 0;
return km + htl + lc + fd + ms;
};

const handleSubmit = () => {
console.log('Expense submitted:', {
expenseDate,
fromLocation,
toLocation,
kilometer,
hotel,
localConveyance,
food,
miscl,
total: calculateTotal(),
});
// Reset form
setExpenseDate('');
setFromLocation('');
setToLocation('');
setKilometer('');
setHotel('');
setLocalConveyance('');
setFood('');
setMiscl('');
};

const handleCancel = () => {
// Reset form
setExpenseDate('');
setFromLocation('');
setToLocation('');
setKilometer('');
setHotel('');
setLocalConveyance('');
setFood('');
setMiscl('');
};

const renderScheduleView = () => (
<>
{/* Filter Section */}
<View className="bg-white px-4 py-4 border-b border-gray-200">
<View className="flex-row items-center gap-3 mb-3">
{/* Month Dropdown */}
<View className="flex-1">
<Text className="text-gray-800 font-semibold text-sm mb-1">Month</Text>
<View className="border border-gray-300 rounded-md px-3 py-2.5 flex-row items-center justify-between">
<Text className="text-gray-800 text-sm">{selectedMonth}</Text>
<Text className="text-gray-500">▼</Text>
</View>
</View>

{/* Year Dropdown */}
<View className="flex-1">
<Text className="text-gray-800 font-semibold text-sm mb-1">Year</Text>
<View className="border border-gray-300 rounded-md px-3 py-2.5 flex-row items-center justify-between">
<Text className="text-gray-800 text-sm">{selectedYear}</Text>
<Text className="text-gray-500">▼</Text>
</View>
</View>

{/* Consultant Dropdown */}
<View className="flex-1">
<Text className="text-gray-800 font-semibold text-sm mb-1">Consultant</Text>
<View className="border border-gray-300 rounded-md px-3 py-2.5 flex-row items-center justify-between">
<Text className="text-gray-800 text-sm">{selectedConsultant}</Text>
<Text className="text-gray-500">▼</Text>
</View>
</View>

{/* Go Button */}
<View className="pt-5">
<TouchableOpacity className="bg-[#00BCD4] rounded-md px-5 py-2.5 active:opacity-80">
<Text className="text-white font-bold text-sm">Go</Text>
</TouchableOpacity>
</View>
</View>
</View>

{/* Calendar Navigation */}
<View className="bg-gray-100 px-4 py-4 border-b border-gray-300">
<View className="flex-row items-center justify-between">
{/* Grid Icon - Toggle View */}
<TouchableOpacity 
className="active:opacity-70"
onPress={() => setCalendarView(calendarView === 'day' ? 'month' : 'day')}
>
<Grid3x3 size={28} color="#374151" />
</TouchableOpacity>

{/* Month/Year Display */}
<View className="flex-row items-center gap-4">
<TouchableOpacity className="active:opacity-70">
<ChevronLeft size={28} color="#374151" />
</TouchableOpacity>
<Text className="text-gray-800 text-xl font-bold">June 2018</Text>
<TouchableOpacity className="active:opacity-70">
<ChevronRight size={28} color="#374151" />
</TouchableOpacity>
</View>

{/* Spacer for alignment */}
<View className="w-7" />
</View>
</View>

{/* Legend */}
<View className="bg-white px-4 py-3 border-b border-gray-200">
<ScrollView
horizontal
showsHorizontalScrollIndicator={false}
contentContainerClassName="gap-4"
>
<View className="flex-row items-center gap-2">
<View className="w-4 h-4 bg-[#00BCD4]" />
<Text className="text-xs text-gray-700">Billable</Text>
</View>
<View className="flex-row items-center gap-2">
<View className="w-4 h-4 bg-[#FF5722]" />
<Text className="text-xs text-gray-700">Non Billable</Text>
</View>
<View className="flex-row items-center gap-2">
<View className="w-4 h-4 bg-[#CDDC39]" />
<Text className="text-xs text-gray-700">Tentative</Text>
</View>
<View className="flex-row items-center gap-2">
<View className="w-4 h-4 bg-[#F44336]" />
<Text className="text-xs text-gray-700">Holiday</Text>
</View>
<View className="flex-row items-center gap-2">
<View className="w-4 h-4 bg-[#4CAF50]" />
<Text className="text-xs text-gray-700">Completed</Text>
</View>
</ScrollView>
</View>

{/* Schedule Table */}
<ScrollView className="flex-1 bg-white">
{/* Table Header */}
<View className="flex-row bg-[#4DB6AC] border-b border-white">
<View className="w-24 py-3 px-4 border-r border-white">
<Text className="text-white font-bold text-center text-sm">Date</Text>
</View>
<View className="flex-1 py-3 px-4">
<Text className="text-white font-bold text-sm">Schedule</Text>
</View>
</View>

{/* Table Rows */}
{scheduleData.map((item) => (
<View
key={item.date}
className={`flex-row border-b border-gray-300 ${getStatusColor(item.status)}`}
>
{/* Date Column */}
<View className="w-24 py-4 px-4 border-r border-white items-center justify-center bg-[#4DB6AC]">
<Text className="text-white text-3xl font-bold">{String(item.date).padStart(2, '0')}</Text>
<Text className="text-white text-xs font-medium mt-1">{item.day}</Text>
</View>

{/* Schedule Column */}
<View className="flex-1 py-4 px-4 justify-center">
{item.event ? (
<Text className={`${getStatusTextColor(item.status)} text-base font-medium`}>
{item.event}
</Text>
) : null}
</View>
</View>
))}

{/* Bottom Spacing */}
<View className="h-20" />
</ScrollView>
</>
);

const renderExpenseView = () => (
<ScrollView className="flex-1 bg-gray-50">
<View className="px-4 py-6">
{/* Expense Date */}
<View className="mb-4">
<Text className="text-gray-600 text-base font-medium mb-2">Expense Date</Text>
<View className="flex-row items-center gap-2">
<TextInput
className="flex-1 bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
placeholder="DD/MM/YYYY"
placeholderTextColor="#9CA3AF"
value={expenseDate}
onChangeText={setExpenseDate}
/>
<TouchableOpacity className="bg-[#17a2b8] rounded-md p-3 active:opacity-80">
<CalendarDays size={24} color="#FFFFFF" />
</TouchableOpacity>
</View>
</View>

{/* From */}
<View className="mb-4">
<Text className="text-gray-600 text-base font-medium mb-2">From</Text>
<TextInput
className="bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
placeholder="Enter location"
placeholderTextColor="#9CA3AF"
value={fromLocation}
onChangeText={setFromLocation}
/>
</View>

{/* To */}
<View className="mb-4">
<Text className="text-gray-600 text-base font-medium mb-2">To</Text>
<TextInput
className="bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
placeholder="Enter location"
placeholderTextColor="#9CA3AF"
value={toLocation}
onChangeText={setToLocation}
/>
</View>

{/* Kilometer */}
<View className="mb-4">
<Text className="text-gray-600 text-base font-medium mb-2">Kilometer</Text>
<View className="flex-row items-center gap-2">
<TextInput
className="flex-1 bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
placeholder="0"
placeholderTextColor="#9CA3AF"
keyboardType="numeric"
value={kilometer}
onChangeText={setKilometer}
/>
<View className="px-3">
<Text className="text-gray-600 text-base font-medium">Kms</Text>
</View>
</View>
</View>

{/* Hotel */}
<View className="mb-4">
<Text className="text-gray-600 text-base font-medium mb-2">Hotel</Text>
<View className="flex-row items-center gap-2">
<TextInput
className="flex-1 bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
placeholder="0"
placeholderTextColor="#9CA3AF"
keyboardType="numeric"
value={hotel}
onChangeText={setHotel}
/>
<View className="px-3">
<Text className="text-gray-600 text-base font-medium">₹</Text>
</View>
</View>
</View>

{/* Local Conveyance */}
<View className="mb-4">
<Text className="text-gray-600 text-base font-medium mb-2">Local Conveyance</Text>
<View className="flex-row items-center gap-2">
<TextInput
className="flex-1 bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
placeholder="0"
placeholderTextColor="#9CA3AF"
keyboardType="numeric"
value={localConveyance}
onChangeText={setLocalConveyance}
/>
<View className="px-3">
<Text className="text-gray-600 text-base font-medium">₹</Text>
</View>
</View>
</View>

{/* Food */}
<View className="mb-4">
<Text className="text-gray-600 text-base font-medium mb-2">Food</Text>
<View className="flex-row items-center gap-2">
<TextInput
className="flex-1 bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
placeholder="0"
placeholderTextColor="#9CA3AF"
keyboardType="numeric"
value={food}
onChangeText={setFood}
/>
<View className="px-3">
<Text className="text-gray-600 text-base font-medium">₹</Text>
</View>
</View>
</View>

{/* Miscl */}
<View className="mb-4">
<Text className="text-gray-600 text-base font-medium mb-2">Miscl</Text>
<View className="flex-row items-center gap-2">
<TextInput
className="flex-1 bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
placeholder="0"
placeholderTextColor="#9CA3AF"
keyboardType="numeric"
value={miscl}
onChangeText={setMiscl}
/>
<View className="px-3">
<Text className="text-gray-600 text-base font-medium">₹</Text>
</View>
</View>
</View>

{/* Total */}
<View className="mb-6 bg-white border border-gray-300 rounded-md px-4 py-4 flex-row items-center justify-between">
<Text className="text-gray-600 text-lg font-semibold">Total</Text>
<View className="flex-row items-center gap-2">
<Text className="text-gray-800 text-lg font-bold">
{calculateTotal().toFixed(2)}
</Text>
<Text className="text-gray-600 text-base font-medium">₹</Text>
<TouchableOpacity className="bg-[#17a2b8] rounded-full w-12 h-12 items-center justify-center ml-2 active:opacity-80">
<Text className="text-white font-bold text-base">Add</Text>
</TouchableOpacity>
</View>
</View>

{/* Action Buttons */}
<View className="flex-row items-center justify-center gap-4 mb-6">
<TouchableOpacity
onPress={handleSubmit}
className="bg-[#7CB342] rounded-full px-12 py-4 active:opacity-80 shadow-lg"
>
<Text className="text-white font-bold text-base uppercase">Submit</Text>
</TouchableOpacity>

<TouchableOpacity
onPress={handleCancel}
className="bg-[#F44336] rounded-full px-12 py-4 active:opacity-80 shadow-lg"
>
<Text className="text-white font-bold text-base uppercase">Cancel</Text>
</TouchableOpacity>
</View>

{/* Bottom Spacing */}
<View className="h-20" />
</View>
</ScrollView>
);

return (
<View className="flex-1 bg-white">
<StatusBar barStyle="light-content" backgroundColor="#17a2b8" />

{/* Header */}
<View className="bg-[#17a2b8] px-4 py-4 pb-3">
<View className="flex-row items-center justify-between">
<View className="flex-row items-center flex-1">
<TouchableOpacity
onPress={() => router.back()}
className="mr-3 active:opacity-70"
>
<ChevronLeft size={28} color="#FFFFFF" />
</TouchableOpacity>
<Text className="text-white text-lg font-semibold flex-1" numberOfLines={1}>
{activeTab === 'schedule' ? 'Consultant Schedule - Avijit Ch...' : 'DFM/DFA & IQA Training'}
</Text>
</View>
<TouchableOpacity className="ml-2 active:opacity-70">
{activeTab === 'expense' ? (
<Save size={28} color="#FFFFFF" />
) : (
<View className="w-8 h-8 border-2 border-white rounded-md" />
)}
</TouchableOpacity>
</View>
</View>

{/* Content Area */}
{activeTab === 'schedule' ? renderScheduleView() : renderExpenseView()}

{/* Bottom Navigation */}
<View className="bg-white border-t border-gray-200 px-6 py-3 flex-row items-center justify-around">
<TouchableOpacity
onPress={() => router.push('/dashboard')}
className="items-center active:opacity-70"
>
<Home size={28} color="#9CA3AF" />
</TouchableOpacity>

<TouchableOpacity
onPress={() => setActiveTab('schedule')}
className="items-center active:opacity-70"
>
<View className="items-center">
<CalendarIcon size={28} color={activeTab === 'schedule' ? '#17a2b8' : '#9CA3AF'} />
{activeTab === 'schedule' && (
<Text className="text-[#17a2b8] text-xs font-semibold mt-1">Schedule</Text>
)}
</View>
</TouchableOpacity>

<TouchableOpacity
onPress={() => setActiveTab('expense')}
className="items-center active:opacity-70"
>
<View className="items-center">
<Folder size={28} color={activeTab === 'expense' ? '#17a2b8' : '#9CA3AF'} />
{activeTab === 'expense' && (
<Text className="text-[#17a2b8] text-xs font-semibold mt-1">Expense</Text>
)}
</View>
</TouchableOpacity>

<TouchableOpacity className="items-center active:opacity-70">
<User size={28} color="#9CA3AF" />
</TouchableOpacity>
</View>
</View>
);
}