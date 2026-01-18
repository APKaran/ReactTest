import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { DollarSign, Calendar, User, CheckCircle, Clock, XCircle, Receipt, Plus } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { cssInterop } from 'nativewind';

// Configure LinearGradient for NativeWind
cssInterop(LinearGradient, {
  className: 'style',
});

const ExpenseListScreen = () => {
  const router = useRouter();
  const [expenses, setExpenses] = useState([
    {
      id: '1',
      title: 'Office Supplies',
      amount: 85.75,
      date: '2023-06-15',
      category: 'Supplies',
      status: 'approved',
      receipt: 'https://images.unsplash.com/photo-1556155092-490a1ba16284?w=900&auto=format&fit=crop&q=60',
      employee: 'John Smith'
    },
    {
      id: '2',
      title: 'Client Dinner',
      amount: 120.50,
      date: '2023-06-12',
      category: 'Meals',
      status: 'pending',
      receipt: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&auto=format&fit=crop&q=60',
      employee: 'Sarah Johnson'
    },
    {
      id: '3',
      title: 'Travel Expenses',
      amount: 340.25,
      date: '2023-06-10',
      category: 'Travel',
      status: 'rejected',
      receipt: 'https://images.unsplash.com/photo-1556155092-490a1ba16284?w=900&auto=format&fit=crop&q=60',
      employee: 'Michael Chen'
    },
    {
      id: '4',
      title: 'Software Subscription',
      amount: 49.99,
      date: '2023-06-08',
      category: 'Technology',
      status: 'approved',
      receipt: 'https://images.unsplash.com/photo-1556155092-490a1ba16284?w=900&auto=format&fit=crop&q=60',
      employee: 'Emily Davis'
    },
    {
      id: '5',
      title: 'Team Building Event',
      amount: 275.00,
      date: '2023-06-05',
      category: 'Events',
      status: 'pending',
      receipt: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&auto=format&fit=crop&q=60',
      employee: 'Robert Wilson'
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'text-green-500';
      case 'pending':
        return 'text-yellow-500';
      case 'rejected':
        return 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle size={16} color="#10B981" />;
      case 'pending':
        return <Clock size={16} color="#F59E0B" />;
      case 'rejected':
        return <XCircle size={16} color="#EF4444" />;
      default:
        return null;
    }
  };

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <LinearGradient 
        colors={['#17a2b8', '#138496']} 
        className="pt-12 pb-6 px-4 rounded-b-3xl shadow-lg"
      >
        <View className="flex-row justify-between items-center mb-6">
          <Text className="text-white text-2xl font-bold">Expense Reports</Text>
          <TouchableOpacity 
            className="bg-white/20 p-2 rounded-full"
            onPress={() => router.push('/dashboard')}
          >
            <User size={24} color="white" />
          </TouchableOpacity>
        </View>
        
        <View className="bg-white/20 rounded-2xl p-4">
          <Text className="text-white text-lg font-semibold">Total Expenses</Text>
          <Text className="text-white text-3xl font-bold mt-1">$871.50</Text>
          <Text className="text-white/80 text-sm mt-2">5 reports submitted this month</Text>
        </View>
      </LinearGradient>

      {/* Add Expense Button */}
      <View className="absolute top-40 right-4 z-10">
        <TouchableOpacity 
          className="bg-teal-500 p-3 rounded-full shadow-lg"
          onPress={() => router.push('/dashboard')}
        >
          <Plus size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView className="flex-1 px-4 mt-8">
        <View className="mb-6">
          <Text className="text-gray-700 text-lg font-semibold mb-4">Recent Expenses</Text>
          
          {expenses.map((expense) => (
            <TouchableOpacity 
              key={expense.id}
              className="bg-white rounded-xl p-4 mb-4 shadow-sm border border-gray-100"
              onPress={() => console.log('View expense details')}
            >
              <View className="flex-row justify-between items-start">
                <View className="flex-1">
                  <View className="flex-row items-center mb-2">
                    <Receipt size={16} color="#17a2b8" className="mr-2" />
                    <Text className="text-gray-900 font-semibold">{expense.title}</Text>
                  </View>
                  
                  <View className="flex-row items-center mb-1">
                    <DollarSign size={14} color="#6B7280" className="mr-1" />
                    <Text className="text-gray-700 font-bold">${expense.amount.toFixed(2)}</Text>
                  </View>
                  
                  <View className="flex-row items-center mb-1">
                    <Calendar size={14} color="#6B7280" className="mr-1" />
                    <Text className="text-gray-500 text-sm">{formatDate(expense.date)}</Text>
                  </View>
                  
                  <View className="flex-row items-center">
                    <User size={14} color="#6B7280" className="mr-1" />
                    <Text className="text-gray-500 text-sm">{expense.employee}</Text>
                  </View>
                </View>
                
                <View className="items-end">
                  <View className="flex-row items-center mb-2">
                    {getStatusIcon(expense.status)}
                    <Text className={`ml-1 text-sm font-medium ${getStatusColor(expense.status)}`}>
                      {expense.status.charAt(0).toUpperCase() + expense.status.slice(1)}
                    </Text>
                  </View>
                  
                  {expense.receipt && (
                    <Image 
                      source={{ uri: expense.receipt }} 
                      className="w-16 h-16 rounded-lg"
                    />
                  )}
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
        
        {/* Stats Section */}
        <View className="mb-6">
          <Text className="text-gray-700 text-lg font-semibold mb-4">Monthly Summary</Text>
          
          <View className="flex-row justify-between">
            <View className="bg-white rounded-xl p-4 flex-1 mr-2 shadow-sm">
              <Text className="text-gray-500 text-sm">Approved</Text>
              <Text className="text-green-500 text-xl font-bold mt-1">$456.00</Text>
            </View>
            
            <View className="bg-white rounded-xl p-4 flex-1 mx-2 shadow-sm">
              <Text className="text-gray-500 text-sm">Pending</Text>
              <Text className="text-yellow-500 text-xl font-bold mt-1">$400.00</Text>
            </View>
            
            <View className="bg-white rounded-xl p-4 flex-1 ml-2 shadow-sm">
              <Text className="text-gray-500 text-sm">Rejected</Text>
              <Text className="text-red-500 text-xl font-bold mt-1">$15.50</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default ExpenseListScreen;