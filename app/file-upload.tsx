import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import { Camera, FileText, Upload, X, Check } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

interface FileInfo {
  uri: string;
  type: string;
  name: string;
  size: number;
}

export default function FileUploadScreen() {
  const router = useRouter();
  const [selectedFile, setSelectedFile] = useState<FileInfo | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  // Mock function to simulate file size check and compression
  const processFile = (file: FileInfo) => {
    // Mock file processing
    if (file.size > 1048576) { // 1MB in bytes
      Alert.alert(
        "Large File Detected",
        "The file will be compressed before upload",
        [{ text: "OK" }]
      );
    }
    return file;
  };

  const handleCamera = async () => {
    Alert.alert(
      "Camera Feature",
      "This is a mock camera implementation. In a real app, this would open the camera.",
      [{ text: "OK" }]
    );
    
    // Mock a successful photo capture
    const mockPhotoFile: FileInfo = {
      uri: 'https://placeholder.co/400x400.png',
      type: 'image/png',
      name: `photo_${Date.now()}.png`,
      size: 500000, // 500KB
    };
    setSelectedFile(processFile(mockPhotoFile));
  };

  const handleFilePicker = async () => {
    Alert.alert(
      "File Picker",
      "This is a mock file picker implementation. In a real app, this would open the file picker.",
      [{ text: "OK" }]
    );
    
    // Mock a successful file selection
    const mockFile: FileInfo = {
      uri: 'https://placeholder.co/document.pdf',
      type: 'application/pdf',
      name: 'document.pdf',
      size: 750000, // 750KB
    };
    setSelectedFile(processFile(mockFile));
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    try {
      // Mock upload delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      Alert.alert(
        "Success",
        "File uploaded successfully!",
        [{ text: "OK", onPress: () => setSelectedFile(null) }]
      );
    } catch (error) {
      Alert.alert("Error", "Failed to upload file");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar style="dark" />
      <ScrollView className="flex-1">
        <View className="p-4">
          {/* Header */}
          <View className="mb-6">
            <Text className="text-2xl font-bold text-gray-800">File Upload</Text>
            <Text className="text-sm text-gray-600 mt-1">
              Upload PNG or PDF files (Max size: 1MB)
            </Text>
          </View>

          {/* Upload Options */}
          <View className="flex-row gap-4 mb-8">
            <TouchableOpacity
              onPress={handleCamera}
              className="flex-1 bg-white p-4 rounded-xl shadow-sm border border-gray-200"
            >
              <View className="items-center gap-2">
                <Camera size={24} color="#17a2b8" />
                <Text className="text-sm font-medium text-gray-700 text-center">
                  Take Photo
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleFilePicker}
              className="flex-1 bg-white p-4 rounded-xl shadow-sm border border-gray-200"
            >
              <View className="items-center gap-2">
                <FileText size={24} color="#17a2b8" />
                <Text className="text-sm font-medium text-gray-700 text-center">
                  Choose File
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Selected File Preview */}
          {selectedFile && (
            <View className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-6">
              <View className="flex-row items-center justify-between mb-3">
                <Text className="font-medium text-gray-800">Selected File</Text>
                <TouchableOpacity
                  onPress={() => setSelectedFile(null)}
                  className="p-1"
                >
                  <X size={20} color="#ef4444" />
                </TouchableOpacity>
              </View>

              <View className="flex-row items-center gap-3">
                {selectedFile.type.includes('image') ? (
                  <Image
                    source={{ uri: selectedFile.uri }}
                    className="w-16 h-16 rounded-lg"
                    resizeMode="cover"
                  />
                ) : (
                  <View className="w-16 h-16 bg-gray-100 rounded-lg items-center justify-center">
                    <FileText size={24} color="#17a2b8" />
                  </View>
                )}
                <View className="flex-1">
                  <Text className="font-medium text-gray-800 mb-1" numberOfLines={1}>
                    {selectedFile.name}
                  </Text>
                  <Text className="text-sm text-gray-600">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </Text>
                </View>
              </View>
            </View>
          )}

          {/* Upload Button */}
          <TouchableOpacity
            onPress={handleUpload}
            disabled={!selectedFile || isUploading}
            className={`rounded-xl p-4 ${
              selectedFile && !isUploading
                ? 'bg-[#17a2b8]'
                : 'bg-gray-300'
            }`}
          >
            <View className="flex-row items-center justify-center gap-2">
              {isUploading ? (
                <Text className="text-white font-medium">Uploading...</Text>
              ) : (
                <>
                  <Upload size={20} color="#fff" />
                  <Text className="text-white font-medium">Upload File</Text>
                </>
              )}
            </View>
          </TouchableOpacity>

          {/* File Requirements */}
          <View className="mt-8">
            <Text className="font-medium text-gray-800 mb-3">Requirements:</Text>
            <View className="gap-2">
              <View className="flex-row items-center gap-2">
                <Check size={16} color="#17a2b8" />
                <Text className="text-gray-600">Only PNG and PDF files allowed</Text>
              </View>
              <View className="flex-row items-center gap-2">
                <Check size={16} color="#17a2b8" />
                <Text className="text-gray-600">Maximum file size: 1 MB</Text>
              </View>
              <View className="flex-row items-center gap-2">
                <Check size={16} color="#17a2b8" />
                <Text className="text-gray-600">Images will be compressed if larger than 1 MB</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}