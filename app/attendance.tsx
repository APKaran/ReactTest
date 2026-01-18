import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Save, UserPlus, Check, X } from 'lucide-react-native';

interface Participant {
  id: string;
  name: string;
}

interface AttendanceRecord {
  participantId: string;
  day: number;
  present: boolean;
}

interface AttendanceData {
  assignmentTitle: string;
  dateRange: string;
  participants: Participant[];
  records: AttendanceRecord[];
  lastSynced: string | null;
  needsSync: boolean;
}

export default function AttendanceScreen() {
  const router = useRouter();
  const [assignmentTitle, setAssignmentTitle] = useState('MTBD Chinchwad Internal Audit');
  const [dateRange, setDateRange] = useState('01 - 31 May, 2018');
  const [showNewParticipant, setShowNewParticipant] = useState(false);
  const [newParticipantName, setNewParticipantName] = useState('');
  const [needsSync, setNeedsSync] = useState(false);
  
  // Mock data - in real app, this would come from local database
  const [participants, setParticipants] = useState<Participant[]>([
    { id: '1', name: 'raj' }
  ]);

  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([
    { participantId: '1', day: 1, present: true },
    { participantId: '1', day: 2, present: true },
    { participantId: '1', day: 3, present: true },
  ]);

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const visibleDays = days.slice(0, 5); // Show first 5 days for mobile view

  const toggleAttendance = (participantId: string, day: number) => {
    setAttendanceRecords(prev => {
      const existingRecord = prev.find(
        r => r.participantId === participantId && r.day === day
      );

      if (existingRecord) {
        // Toggle existing record
        return prev.map(r =>
          r.participantId === participantId && r.day === day
            ? { ...r, present: !r.present }
            : r
        );
      } else {
        // Add new record
        return [...prev, { participantId, day, present: true }];
      }
    });
    setNeedsSync(true);
  };

  const isPresent = (participantId: string, day: number): boolean => {
    const record = attendanceRecords.find(
      r => r.participantId === participantId && r.day === day
    );
    return record?.present || false;
  };

  const addParticipant = () => {
    if (newParticipantName.trim()) {
      const newParticipant: Participant = {
        id: Date.now().toString(),
        name: newParticipantName.trim()
      };
      setParticipants(prev => [...prev, newParticipant]);
      setNewParticipantName('');
      setShowNewParticipant(false);
      setNeedsSync(true);
    }
  };

  const saveToLocalDatabase = () => {
    // Mock function - in real app, this would save to AsyncStorage or SQLite
    const attendanceData: AttendanceData = {
      assignmentTitle,
      dateRange,
      participants,
      records: attendanceRecords,
      lastSynced: null,
      needsSync: true
    };
    
    console.log('Saving to local database:', attendanceData);
    Alert.alert('Success', 'Attendance saved locally');
  };

  const syncToRemoteDatabase = () => {
    // Mock function - in real app, this would call API when network is available
    console.log('Syncing to remote database...');
    
    // Simulate network call
    setTimeout(() => {
      setNeedsSync(false);
      Alert.alert('Success', 'Attendance synced to remote database');
    }, 1000);
  };

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-[#17a2b8] pt-12 pb-4 px-4">
        <View className="flex-row items-center justify-between mb-3">
          <TouchableOpacity
            onPress={() => router.back()}
            className="p-2 active:opacity-70"
          >
            <ArrowLeft size={24} color="#FFFFFF" />
          </TouchableOpacity>
          
          <Text className="text-white text-lg font-bold flex-1 text-center mr-10">
            {assignmentTitle}
          </Text>
        </View>

        <Text className="text-white text-center text-base font-semibold">
          Date: {dateRange}
        </Text>
      </View>

      {/* Sync Status */}
      {needsSync && (
        <View className="bg-amber-100 px-4 py-2 border-b border-amber-200">
          <Text className="text-amber-800 text-sm text-center">
            Changes not synced. Tap save to sync when online.
          </Text>
        </View>
      )}

      {/* New Participant Button */}
      <View className="px-4 py-3 bg-white border-b border-gray-200">
        {!showNewParticipant ? (
          <TouchableOpacity
            onPress={() => setShowNewParticipant(true)}
            className="bg-[#5cb85c] rounded-full py-3 px-6 flex-row items-center justify-center active:opacity-80"
          >
            <UserPlus size={20} color="#FFFFFF" />
            <Text className="text-white font-semibold ml-2">New</Text>
          </TouchableOpacity>
        ) : (
          <View className="flex-row items-center gap-2">
            <TextInput
              value={newParticipantName}
              onChangeText={setNewParticipantName}
              placeholder="Enter participant name"
              className="flex-1 bg-gray-100 rounded-full px-4 py-3 text-gray-800"
              autoFocus
            />
            <TouchableOpacity
              onPress={addParticipant}
              className="bg-[#5cb85c] rounded-full p-3 active:opacity-80"
            >
              <Check size={20} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setShowNewParticipant(false);
                setNewParticipantName('');
              }}
              className="bg-gray-400 rounded-full p-3 active:opacity-80"
            >
              <X size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Attendance Table */}
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View className="p-4">
            {/* Table Header */}
            <View className="flex-row mb-2">
              <View className="w-40 bg-[#5cb85c] p-3 border-r border-white">
                <Text className="text-white font-semibold">Participants Name</Text>
              </View>
              {visibleDays.map(day => (
                <View key={day} className="w-16 bg-[#5cb85c] p-3 border-r border-white">
                  <Text className="text-white font-semibold text-center">D{day}</Text>
                </View>
              ))}
            </View>

            {/* Participant Rows */}
            {participants.map((participant, index) => (
              <View
                key={participant.id}
                className={`flex-row ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
              >
                <View className="w-40 p-3 border-r border-gray-200 justify-center">
                  <Text className="text-gray-800">{participant.name}</Text>
                </View>
                {visibleDays.map(day => (
                  <TouchableOpacity
                    key={day}
                    onPress={() => toggleAttendance(participant.id, day)}
                    className="w-16 p-3 border-r border-gray-200 items-center justify-center active:bg-blue-50"
                  >
                    {isPresent(participant.id, day) && (
                      <Check size={24} color="#2196F3" strokeWidth={3} />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            ))}

            {participants.length === 0 && (
              <View className="bg-white p-8 items-center">
                <Text className="text-gray-500">No participants added yet</Text>
              </View>
            )}
          </View>
        </ScrollView>
      </ScrollView>

      {/* Bottom Action Buttons */}
      <View className="bg-white border-t border-gray-200 p-4 flex-row gap-3">
        <TouchableOpacity
          onPress={saveToLocalDatabase}
          className="flex-1 bg-[#17a2b8] rounded-full py-4 flex-row items-center justify-center active:opacity-80"
        >
          <Save size={20} color="#FFFFFF" />
          <Text className="text-white font-semibold ml-2">Save Locally</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          onPress={syncToRemoteDatabase}
          disabled={!needsSync}
          className={`flex-1 rounded-full py-4 flex-row items-center justify-center active:opacity-80 ${
            needsSync ? 'bg-[#0d7a8a]' : 'bg-gray-300'
          }`}
        >
          <Save size={20} color="#FFFFFF" />
          <Text className="text-white font-semibold ml-2">Sync to Server</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}