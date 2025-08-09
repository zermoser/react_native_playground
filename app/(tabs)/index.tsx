import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Button,
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

/* ===================================================================
   📱 REACT NATIVE + TYPESCRIPT COMPLETE LEARNING GUIDE
   - ปรับแก้เพื่อลบการ nested VirtualizedLists (FlatList) ภายใน ScrollView
   =================================================================== */

interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
  isActive: boolean;
}

interface ListItem {
  id: string;
  title: string;
  subtitle?: string;
  category: "work" | "personal" | "other";
  priority: number;
  createdAt: Date;
}

const MOCK_USERS: User[] = [
  {
    id: 1,
    name: "สมชาย ใจดี",
    email: "somchai@example.com",
    avatar: "https://picsum.photos/100/100?random=1",
    isActive: true,
  },
  {
    id: 2,
    name: "สมหญิง ใจงาม",
    email: "somying@example.com",
    isActive: false,
  },
];

const MOCK_ITEMS: ListItem[] = Array.from({ length: 12 }, (_, index) => ({
  id: `item-${index + 1}`,
  title: `Task ${index + 1}`,
  subtitle: `Description for task ${index + 1}`,
  category: ["work", "personal", "other"][index % 3] as ListItem["category"],
  priority: Math.floor(Math.random() * 5) + 1,
  createdAt: new Date(),
}));

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

const BREAKPOINTS = {
  small: 360,
  medium: 768,
  large: 1024,
} as const;

const isSmallDevice = SCREEN_WIDTH < BREAKPOINTS.small;
const isTablet = SCREEN_WIDTH >= BREAKPOINTS.medium;

const useDebounce = (value: string, delay: number) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

const ReactNativeLearningGuide: React.FC = () => {
  const [counter, setCounter] = useState<number>(0);
  const [textInput, setTextInput] = useState<string>("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ListItem["category"]>("work");

  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [imageError, setImageError] = useState<boolean>(false);

  const [error, setError] = useState<string | null>(null);

  const debouncedSearch = useDebounce(textInput, 300);

  const filteredItems = useMemo(() => {
    return MOCK_ITEMS.filter(
      (item) =>
        item.category === selectedCategory &&
        (debouncedSearch === "" || item.title.toLowerCase().includes(debouncedSearch.toLowerCase()))
    );
  }, [selectedCategory, debouncedSearch]);

  const statistics = useMemo(
    () => ({
      totalItems: MOCK_ITEMS.length,
      workItems: MOCK_ITEMS.filter((item) => item.category === "work").length,
      personalItems: MOCK_ITEMS.filter((item) => item.category === "personal").length,
      highPriorityItems: MOCK_ITEMS.filter((item) => item.priority >= 4).length,
    }),
    []
  );

  const handleIncrement = useCallback(() => {
    setCounter((prev) => prev + 1);
  }, []);

  const handleUserSelect = useCallback((user: User) => {
    setSelectedUser(user);
    setCounter((prev) => prev + 1);
  }, []);

  const handleCategoryChange = useCallback((category: ListItem["category"]) => {
    setSelectedCategory(category);
  }, []);

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setError(null);
    } catch (error: unknown) {
      console.error('Refresh failed:', error);
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('Failed to refresh data');
      }
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  const simulateError = useCallback(() => {
    Alert.alert("Error Simulation", "This demonstrates error handling in React Native", [
      { text: "Cancel", style: "cancel" },
      {
        text: "OK",
        onPress: () => setError("Simulated error occurred"),
      },
    ]);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  useEffect(() => {
    let mounted = true;

    const initializeApp = async () => {
      try {
        if (mounted) setIsLoading(true);

        // จำลอง API / init
        await new Promise((resolve) => setTimeout(resolve, 2000));

        if (mounted) setError(null);
      } catch (error: unknown) {
        // log ข้อผิดพลาดเพื่อช่วย debug
        console.error("initializeApp failed:", error);

        if (mounted) {
          setError(error instanceof Error ? error.message : "Failed to initialize app");
        }
      } finally {
        if (mounted) setIsLoading(false);
      }
    };

    initializeApp();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (debouncedSearch) {
      console.log(`Searching for: ${debouncedSearch}`);
    }
  }, [debouncedSearch]);

  const renderUserItem = useCallback(
    ({ item }: { item: User }) => (
      <TouchableOpacity
        style={styles.userCard}
        onPress={() => handleUserSelect(item)}
        accessibilityLabel={`Select user ${item.name}`}
        accessibilityHint="Tap to select this user"
      >
        <View style={styles.userInfo}>
          <View
            style={[
              styles.avatar,
              { backgroundColor: item.isActive ? "#10B981" : "#6B7280" },
            ]}
          >
            <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
          </View>
          <View style={styles.userDetails}>
            <Text style={styles.userName}>{item.name}</Text>
            <Text style={styles.userEmail}>{item.email}</Text>
            <Text
              style={[
                styles.userStatus,
                { color: item.isActive ? "#10B981" : "#6B7280" },
              ]}
            >
              {item.isActive ? "🟢 Active" : "🔴 Inactive"}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    ),
    [handleUserSelect]
  );

  const renderListItem = useCallback(
    ({ item }: { item: ListItem }) => (
      <Pressable
        style={({ pressed }) => [styles.listItem, pressed && styles.listItemPressed]}
        onPress={() => {
          Alert.alert(item.title, `Category: ${item.category}\nPriority: ${item.priority}/5`, [
            { text: "OK" },
          ]);
        }}
      >
        <View style={styles.listItemHeader}>
          <Text style={styles.listItemTitle}>{item.title}</Text>
          <View
            style={[
              styles.priorityBadge,
              { backgroundColor: item.priority >= 4 ? "#EF4444" : "#6B7280" },
            ]}
          >
            <Text style={styles.priorityText}>{item.priority}</Text>
          </View>
        </View>
        {item.subtitle && <Text style={styles.listItemSubtitle}>{item.subtitle}</Text>}
        <Text style={styles.listItemCategory}>📂 {item.category.toUpperCase()}</Text>
      </Pressable>
    ),
    []
  );

  const renderCategoryButton = (category: ListItem["category"], icon: string) => (
    <Pressable
      key={category}
      style={[
        styles.categoryButton,
        selectedCategory === category && styles.categoryButtonActive,
      ]}
      onPress={() => handleCategoryChange(category)}
    >
      <Text
        style={[
          styles.categoryButtonText,
          selectedCategory === category && styles.categoryButtonTextActive,
        ]}
      >
        {icon} {category.toUpperCase()}
      </Text>
    </Pressable>
  );

  const renderErrorCard = () => (
    <View style={styles.errorCard}>
      <Text style={styles.errorTitle}>❌ Error Occurred</Text>
      <Text style={styles.errorMessage}>{error}</Text>
      <View style={styles.errorActions}>
        <View style={styles.errorActionButton}>
          <Button title="Clear Error" onPress={clearError} />
        </View>
        <View style={styles.errorActionButton}>
          <Button title="Retry" onPress={handleRefresh} />
        </View>
      </View>
    </View>
  );

  const renderStatistics = () => (
    <View style={styles.statsContainer}>
      <Text style={styles.statsTitle}>📊 Statistics</Text>
      <View style={styles.statsGrid}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{statistics.totalItems}</Text>
          <Text style={styles.statLabel}>Total Items</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{statistics.workItems}</Text>
          <Text style={styles.statLabel}>Work</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{statistics.personalItems}</Text>
          <Text style={styles.statLabel}>Personal</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{statistics.highPriorityItems}</Text>
          <Text style={styles.statLabel}>High Priority</Text>
        </View>
      </View>
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.loadingText}>Loading React Native Guide...</Text>
        <Text style={styles.loadingSubtext}>
          Initializing components and setting up examples
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" translucent={false} />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardAvoidingView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              colors={["#3B82F6"]}
              tintColor="#3B82F6"
            />
          }
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>📱 React Native + TypeScript Guide</Text>
            <Text style={styles.subtitle}>Complete learning resource with real examples</Text>
            <Text style={styles.deviceInfo}>
              📟 Device: {Platform.OS} • {Math.round(SCREEN_WIDTH)}×{Math.round(SCREEN_HEIGHT)}
              {isSmallDevice && " • Small Device"}
              {isTablet && " • Tablet"}
            </Text>
          </View>

          {/* Error Display */}
          {error && renderErrorCard()}

          {/* Statistics */}
          {renderStatistics()}

          {/* Interactive Counter */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>🔢 State Management Example</Text>
            <Text style={styles.sectionDescription}>
              Demonstrates useState, useCallback, and event handling
            </Text>

            <View style={styles.counterContainer}>
              <Text style={styles.counterText}>Count: {counter}</Text>
              <View style={styles.buttonRow}>
                <View style={styles.buttonWrap}>
                  <Button title="Increment" onPress={handleIncrement} />
                </View>
                <View style={styles.buttonWrap}>
                  <Button title="Reset" onPress={() => setCounter(0)} color="#EF4444" />
                </View>
                <View style={styles.buttonWrap}>
                  <Button title="Add 10" onPress={() => setCounter((prev) => prev + 10)} color="#10B981" />
                </View>
              </View>
            </View>
          </View>

          {/* TextInput Example */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>⌨️ TextInput & Debouncing</Text>
            <Text style={styles.sectionDescription}>Controlled input with debounced search (300ms delay)</Text>

            <TextInput
              style={styles.textInput}
              placeholder="Type to search items..."
              value={textInput}
              onChangeText={setTextInput}
              autoCapitalize="none"
              autoCorrect={false}
              accessibilityLabel="Search input"
            />

            <View style={styles.searchInfo}>
              <Text style={styles.inputPreview}>{`Current: "${textInput}"`}</Text>
              <Text style={styles.inputPreview}>{`Debounced: "${debouncedSearch}"`}</Text>
            </View>
          </View>

          {/* User List (converted from FlatList -> mapped Views to avoid nested VirtualizedLists) */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>👥 User List (TouchableOpacity)</Text>
            <Text style={styles.sectionDescription}>User data and selection handling</Text>

            <View>
              {MOCK_USERS.map((u) => (
                <View key={u.id} style={{ marginBottom: 12 }}>
                  {renderUserItem({ item: u })}
                </View>
              ))}
            </View>

            {selectedUser && (
              <View style={styles.selectedUserInfo}>
                <Text style={styles.selectedUserText}>Selected: {selectedUser.name}</Text>
              </View>
            )}
          </View>

          {/* Category Filter */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>🏷️ Category Filter (Pressable)</Text>
            <Text style={styles.sectionDescription}>Pressable buttons with visual feedback</Text>

            <View style={styles.categoryContainer}>
              {renderCategoryButton("work", "💼")}
              {renderCategoryButton("personal", "🏠")}
              {renderCategoryButton("other", "📋")}
            </View>
          </View>

          {/* Filtered Items List (converted from FlatList -> mapped Views) */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📝 Filtered Items ({filteredItems.length} items)</Text>
            <Text style={styles.sectionDescription}>Memoized filtering based on category and search</Text>

            <View>
              {filteredItems.length === 0 ? (
                <Text style={styles.emptyStateText}>
                  {`No items found for "${selectedCategory}"`}
                </Text>
              ) : (
                filteredItems.map((it) => (
                  <View key={it.id} style={{ marginBottom: 12 }}>
                    {renderListItem({ item: it })}
                  </View>
                ))
              )}
            </View>
          </View>

          {/* Image Example */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>🖼️ Image with Error Handling</Text>
            <Text style={styles.sectionDescription}>Remote image loading with fallback UI</Text>

            <View style={styles.imageContainer}>
              {!imageError ? (
                <Image
                  source={{ uri: "https://picsum.photos/200/200?random=42" }}
                  style={styles.sampleImage}
                  onError={() => setImageError(true)}
                />
              ) : (
                <View style={styles.imageFallback}>
                  <Text style={styles.fallbackText}>🚫 Image Failed</Text>
                  <Text style={styles.fallbackSubtext}>Click to retry</Text>
                </View>
              )}

              <TouchableOpacity style={styles.imageButton} onPress={() => setImageError((prev) => !prev)}>
                <Text style={styles.imageButtonText}>{imageError ? "Retry Image" : "Simulate Error"}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>⚡ Actions & Modal</Text>

            <View style={styles.actionGrid}>
              <TouchableOpacity style={styles.actionButton} onPress={() => setIsModalVisible(true)}>
                <Text style={styles.actionButtonText}>📋 Open Guide</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.actionButton, styles.dangerButton]} onPress={simulateError}>
                <Text style={styles.actionButtonText}>❌ Test Error</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionButton, styles.successButton]}
                onPress={() => Alert.alert("Success!", "This is a success message")}
              >
                <Text style={styles.actionButtonText}>✅ Show Alert</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton} onPress={handleRefresh}>
                <Text style={styles.actionButtonText}>🔄 Refresh</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.bottomSpacer} />
        </ScrollView>

        {/* Modal */}
        <Modal visible={isModalVisible} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setIsModalVisible(false)}>
          <SafeAreaView style={styles.modalContainer}>
            <ScrollView contentContainerStyle={styles.modalContent}>
              <Text style={styles.modalTitle}>📖 React Native Learning Guide</Text>

              <Text style={styles.modalSection}>🏗️ Architecture Best Practices:</Text>
              <Text style={styles.modalText}>
                • Use TypeScript interfaces for type safety{'\n'}
                • Implement proper error handling{'\n'}
                • Optimize with useCallback and useMemo{'\n'}
                • Handle loading and empty states{'\n'}
                • Make components accessible
              </Text>

              <Text style={styles.modalSection}>⚡ Performance Tips:</Text>
              <Text style={styles.modalText}>
                • Use FlatList for large lists{'\n'}
                • Implement debouncing for search{'\n'}
                • Memoize expensive calculations{'\n'}
                • Optimize images and assets{'\n'}
                • Use KeyboardAvoidingView properly
              </Text>

              <Text style={styles.modalSection}>🎯 Components Demonstrated:</Text>
              <Text style={styles.modalText}>
                ✅ SafeAreaView - Safe area handling{'\n'}
                ✅ ScrollView - Scrollable content{'\n'}
                ✅ FlatList - Efficient lists{'\n'}
                ✅ TextInput - User input{'\n'}
                ✅ Image - Image display with fallback{'\n'}
                ✅ TouchableOpacity - Touch feedback{'\n'}
                ✅ Pressable - Modern touch handling{'\n'}
                ✅ Modal - Overlay content{'\n'}
                ✅ ActivityIndicator - Loading states{'\n'}
                ✅ StatusBar - Status bar control{'\n'}
                ✅ KeyboardAvoidingView - Keyboard handling{'\n'}
                ✅ RefreshControl - Pull to refresh
              </Text>

              <View style={styles.modalActions}>
                <TouchableOpacity style={styles.closeButton} onPress={() => setIsModalVisible(false)}>
                  <Text style={styles.closeButtonText}>Close Guide</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </SafeAreaView>
        </Modal>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  // Container Styles
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
  },

  // Header Styles
  header: {
    marginBottom: 24,
    alignItems: "center",
  },
  title: {
    fontSize: isSmallDevice ? 20 : 24,
    fontWeight: "800",
    color: "#1F2937",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 4,
  },
  deviceInfo: {
    fontSize: 12,
    color: "#9CA3AF",
    textAlign: "center",
  },

  // Section Styles
  section: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },
  sectionDescription: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 16,
    lineHeight: 20,
  },

  // Loading Styles
  loadingText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginTop: 16,
  },
  loadingSubtext: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 8,
    textAlign: "center",
  },

  // Error Styles
  errorCard: {
    backgroundColor: "#FEF2F2",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#FECACA",
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#DC2626",
    marginBottom: 8,
  },
  errorMessage: {
    fontSize: 14,
    color: "#991B1B",
    marginBottom: 12,
  },
  errorActions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  errorActionButton: {
    flex: 1,
    marginHorizontal: 6,
  },

  // Statistics Styles
  statsContainer: {
    backgroundColor: "#F0F9FF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1E40AF",
    marginBottom: 12,
    textAlign: "center",
  },
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1E40AF",
  },
  statLabel: {
    fontSize: 12,
    color: "#3B82F6",
    marginTop: 4,
  },

  // Counter Styles
  counterContainer: {
    alignItems: "center",
  },
  counterText: {
    fontSize: 32,
    fontWeight: "800",
    color: "#1F2937",
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  buttonWrap: {
    flex: 1,
    marginHorizontal: 6,
  },

  // Input Styles
  textInput: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    backgroundColor: "#FFFFFF",
    marginBottom: 12,
  },
  searchInfo: {
    backgroundColor: "#F3F4F6",
    borderRadius: 8,
    padding: 12,
  },
  inputPreview: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 4,
  },

  // User Card Styles
  userCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
  },
  userEmail: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 2,
  },
  userStatus: {
    fontSize: 12,
    fontWeight: "500",
    marginTop: 4,
  },
  selectedUserInfo: {
    backgroundColor: "#EEF2FF",
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
  },
  selectedUserText: {
    fontSize: 14,
    color: "#3B82F6",
    fontWeight: "600",
  },

  // Category Styles
  categoryContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  categoryButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginHorizontal: 6,
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E6EEF8",
  },
  categoryButtonActive: {
    backgroundColor: "#DBEAFE",
    borderColor: "#BFDBFE",
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
  },
  categoryButtonTextActive: {
    color: "#1E40AF",
  },

  separator: {
    height: 12,
  },

  // ListItem Styles
  listItem: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  listItemPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.997 }],
  },
  listItemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  listItemTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  priorityText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  listItemSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 6,
  },
  listItemCategory: {
    fontSize: 12,
    color: "#9CA3AF",
  },

  emptyState: {
    padding: 16,
    alignItems: "center",
  },
  emptyStateText: {
    color: "#6B7280",
  },

  // Image Styles
  imageContainer: {
    alignItems: "center",
  },
  sampleImage: {
    width: 200,
    height: 200,
    borderRadius: 12,
    marginBottom: 12,
  },
  imageFallback: {
    width: 200,
    height: 200,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  fallbackText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#6B7280",
  },
  fallbackSubtext: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  imageButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#E6EEF8",
  },
  imageButtonText: {
    fontWeight: "700",
    color: "#1E40AF",
  },

  // Actions
  actionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  actionButton: {
    flexBasis: "48%",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: "#EEF2FF",
    marginBottom: 8,
    alignItems: "center",
  },
  dangerButton: {
    backgroundColor: "#FEE2E2",
  },
  successButton: {
    backgroundColor: "#ECFDF5",
  },
  actionButtonText: {
    fontWeight: "700",
    color: "#0F172A",
  },

  // Modal
  modalContainer: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  modalContent: {
    padding: 20,
    paddingBottom: 40,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 12,
    textAlign: "center",
  },
  modalSection: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 12,
  },
  modalText: {
    fontSize: 14,
    color: "#374151",
    marginTop: 8,
    lineHeight: 20,
  },
  modalActions: {
    marginTop: 24,
    alignItems: "center",
  },
  closeButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: "#1E40AF",
  },
  closeButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  bottomSpacer: {
    height: 40,
  },
});

export default ReactNativeLearningGuide;
