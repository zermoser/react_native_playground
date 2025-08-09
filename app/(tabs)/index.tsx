/**
 * Home.tsx - Essential React Native Components Teaching Example
 * Demonstrates all core React Native components a beginner must know
 * Interactive examples with TypeScript for learning purposes
 */

import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Button,
  Dimensions,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

// TypeScript interfaces
interface ListItem {
  id: string;
  title: string;
  description: string;
}

interface ComponentTip {
  name: string;
  tip: string;
}

const Home: React.FC = () => {
  // State management with hooks
  const [counter, setCounter] = useState<number>(0);
  const [textInput, setTextInput] = useState<string>('');
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [imageError, setImageError] = useState<boolean>(false);
  const [tipsModalVisible, setTipsModalVisible] = useState<boolean>(false);

  // Mock data for FlatList
  const mockData: ListItem[] = [
    { id: '1', title: 'React Native', description: 'Cross-platform mobile development' },
    { id: '2', title: 'TypeScript', description: 'Type-safe JavaScript superset' },
    { id: '3', title: 'Expo', description: 'Development platform for React Native' },
  ];

  // Component tips data
  const componentTips: ComponentTip[] = [
    { name: 'SafeAreaView', tip: 'Handles device notches and status bars automatically' },
    { name: 'ScrollView', tip: 'Use for small lists; FlatList for large datasets' },
    { name: 'FlatList', tip: 'Optimized for large lists with lazy rendering' },
    { name: 'TextInput', tip: 'Always use controlled components with state' },
    { name: 'TouchableOpacity', tip: 'Provides visual feedback on press' },
    { name: 'Modal', tip: 'Use sparingly; consider navigation instead' },
    { name: 'KeyboardAvoidingView', tip: 'Essential for forms on mobile' },
  ];

  // Simulate loading
  const simulateLoading = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  useEffect(() => {
    // StatusBar configuration on mount
    console.log('Home component mounted');
  }, []);

  // FlatList render item
  const renderItem = ({ item }: { item: ListItem }) => (
    <View style={styles.listItem}>
      <Text style={styles.listTitle}>{item.title}</Text>
      <Text style={styles.listDescription}>{item.description}</Text>
    </View>
  );

  const screenWidth = Dimensions.get('window').width;
  const isAndroid = Platform.OS === 'android';

  return (
    <SafeAreaView style={styles.container}>
      {/* StatusBar - Controls the app's status bar appearance */}
      <StatusBar barStyle="dark-content" backgroundColor="#f0f0f0" />
      
      <KeyboardAvoidingView 
        style={styles.flex}
        behavior={isAndroid ? 'height' : 'padding'}
        keyboardVerticalOffset={isAndroid ? 0 : 64}
      >
        {/* ScrollView - Scrollable container for content that might overflow */}
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>React Native Essentials</Text>
            <TouchableOpacity 
              style={styles.tipsButton}
              onPress={() => setTipsModalVisible(true)}
            >
              <Text style={styles.tipsButtonText}>💡 Tips</Text>
            </TouchableOpacity>
          </View>

          {/* View - Basic container component, like a div in HTML */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>View & Text Components</Text>
            <View style={[styles.colorBox, { backgroundColor: '#4A90E2' }]}>
              <Text style={styles.whiteText}>This is a View with colored background</Text>
            </View>
          </View>

          {/* TextInput - Input field for user text entry */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>TextInput - Controlled Input</Text>
            <TextInput
              style={styles.textInput}
              placeholder="Type something here..."
              value={textInput}
              onChangeText={setTextInput}
              multiline={false}
            />
            <Text style={styles.inputDisplay}>You typed: {textInput || 'Nothing yet'}</Text>
          </View>

          {/* Button & TouchableOpacity - Pressable elements */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Button & TouchableOpacity</Text>
            <Button 
              title={`Counter: ${counter}`}
              onPress={() => setCounter(prev => prev + 1)}
              color="#4A90E2"
            />
            <TouchableOpacity 
              style={styles.customButton}
              onPress={() => setCounter(0)}
              activeOpacity={0.7}
            >
              <Text style={styles.customButtonText}>Reset Counter (TouchableOpacity)</Text>
            </TouchableOpacity>
          </View>

          {/* Pressable - Modern pressable component with more control */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Pressable - Modern Touch Handler</Text>
            <Pressable
              style={({ pressed }) => [
                styles.pressableButton,
                { opacity: pressed ? 0.5 : 1 }
              ]}
              onPress={() => Alert.alert('Pressable', 'Modern touch component pressed!')}
            >
              <Text style={styles.pressableButtonText}>Press Me (Pressable)</Text>
            </Pressable>
          </View>

          {/* Image - Display images from URI or local assets */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Image - Remote & Fallback</Text>
            {!imageError ? (
              <Image
                source={{ uri: 'https://placekitten.com/200/200' }}
                style={styles.image}
                onError={() => setImageError(true)}
                resizeMode="cover"
              />
            ) : (
              <View style={[styles.image, styles.imageFallback]}>
                <Text>🖼️ Image failed to load</Text>
              </View>
            )}
          </View>

          {/* FlatList - Optimized list component for large datasets */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>FlatList - Optimized List Rendering</Text>
            <FlatList
              data={mockData}
              renderItem={renderItem}
              keyExtractor={(item) => item.id}
              style={styles.flatList}
              scrollEnabled={false} // Disable scroll since we're in ScrollView
            />
          </View>

          {/* Modal trigger and ActivityIndicator */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Modal & ActivityIndicator</Text>
            <TouchableOpacity 
              style={styles.modalButton}
              onPress={() => setModalVisible(true)}
            >
              <Text style={styles.modalButtonText}>Open Modal</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.loadingButton}
              onPress={simulateLoading}
              disabled={loading}
            >
              <Text style={styles.loadingButtonText}>
                {loading ? 'Loading...' : 'Simulate Loading'}
              </Text>
            </TouchableOpacity>
            
            {loading && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#4A90E2" />
                <Text style={styles.loadingText}>Loading data...</Text>
              </View>
            )}
          </View>

          {/* Platform and Dimensions info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Platform & Dimensions</Text>
            <Text style={styles.infoText}>Platform: {Platform.OS}</Text>
            <Text style={styles.infoText}>Screen Width: {screenWidth.toFixed(0)}px</Text>
            <Text style={styles.infoText}>Android Specific: {isAndroid ? 'Yes' : 'No'}</Text>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>

      {/* Modal - Overlay component for dialogs and overlays */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Example Modal</Text>
            <Text style={styles.modalText}>
              This is a Modal component. It overlays the main content and can be dismissed.
            </Text>
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>Close Modal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Tips Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={tipsModalVisible}
        onRequestClose={() => setTipsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Component Tips</Text>
            <FlatList
              data={componentTips}
              keyExtractor={(item) => item.name}
              renderItem={({ item }) => (
                <View style={styles.tipItem}>
                  <Text style={styles.tipName}>{item.name}:</Text>
                  <Text style={styles.tipText}>{item.tip}</Text>
                </View>
              )}
              style={styles.tipsList}
            />
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setTipsModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>Got it!</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

// StyleSheet - Centralized styling (similar to CSS)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  flex: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  tipsButton: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  tipsButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  section: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  colorBox: {
    padding: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  whiteText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  inputDisplay: {
    marginTop: 8,
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  customButton: {
    backgroundColor: '#FF6B6B',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  customButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  pressableButton: {
    backgroundColor: '#50C878',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  pressableButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 8,
    alignSelf: 'center',
  },
  imageFallback: {
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderStyle: 'dashed',
  },
  flatList: {
    maxHeight: 200,
  },
  listItem: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 6,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#4A90E2',
  },
  listTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  listDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  modalButton: {
    backgroundColor: '#9B59B6',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  modalButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingButton: {
    backgroundColor: '#F39C12',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  loadingButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    alignItems: 'center',
    marginTop: 16,
  },
  loadingText: {
    marginTop: 8,
    fontSize: 14,
    color: '#666',
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 12,
    padding: 20,
    minWidth: 300,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
    color: '#333',
  },
  modalText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  closeButton: {
    backgroundColor: '#4A90E2',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  tipsList: {
    maxHeight: 300,
    marginBottom: 16,
  },
  tipItem: {
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  tipName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4A90E2',
    marginBottom: 4,
  },
  tipText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
});

export default Home;