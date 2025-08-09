import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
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
} from "react-native";

/* ---------------------------
   Types / Interfaces
   --------------------------- */
interface ListItem {
  id: number;
  title: string;
  subtitle?: string;
}

/* ---------------------------
   Mock Data for FlatList
   --------------------------- */
const MOCK_DATA: ListItem[] = Array.from({ length: 8 }).map((_, i) => ({
  id: i + 1,
  title: `Item ${i + 1}`,
  subtitle: `This is subtitle for item ${i + 1}`,
}));

/* ---------------------------
   Responsive utilities
   --------------------------- */
const { width: SCREEN_WIDTH } = Dimensions.get("window");
const isSmallScreen = SCREEN_WIDTH < 360;

/* ---------------------------
   Root Component
   --------------------------- */
const Simple: React.FC = () => {
  // Example: StatusBar (top-level UI configuration)
  // Purpose: Show how to control status bar style per screen.
  const [counter, setCounter] = useState<number>(0);

  // TextInput controlled state
  const [text, setText] = useState<string>("");

  // Modal visibility for the summary
  const [summaryVisible, setSummaryVisible] = useState<boolean>(false);

  // Image load error state for fallback
  const [imgError, setImgError] = useState<boolean>(false);

  // Simulated loading state for ActivityIndicator demo
  const [loading, setLoading] = useState<boolean>(true);

  // Selected item from FlatList press
  const [selectedItem, setSelectedItem] = useState<ListItem | null>(null);

  // Demo of toggling a pressable "pressed" visual
  const [lastPressType, setLastPressType] = useState<string>("None");

  // Simulate loading with useEffect -> ActivityIndicator demo
  useEffect(() => {
    // simulate network / startup loading
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  // Simple handler to add counter
  const handleIncrement = () => setCounter((c) => c + 1);

  // Image URI - widely available placeholder
  const KITTY_URI = "https://placekitten.com/200/200";

  /* ---------------------------
     FlatList render item
     --------------------------- */
  const renderItem = ({ item }: { item: ListItem }) => {
    return (
      // TouchableOpacity example (older API) - demonstrates opacity feedback
      <TouchableOpacity
        style={styles.listItem}
        onPress={() => {
          setSelectedItem(item);
          setCounter((c) => c + 1); // increment counter as interactive feedback
          setLastPressType("TouchableOpacity");
        }}
        accessibilityLabel={`Open ${item.title}`}
      >
        <Text style={styles.listTitle}>{item.title}</Text>
        <Text style={styles.listSubtitle}>{item.subtitle}</Text>
      </TouchableOpacity>
    );
  };

  /* ---------------------------
     Summary content for Modal
     --------------------------- */
  const COMPONENT_SUMMARY: { name: string; tip: string }[] = [
    { name: "SafeAreaView", tip: "ใช้เพื่อป้องกันขอบหน้าจอ (notch/status bar)." },
    { name: "View", tip: "กล่อง layout เบื้องต้น — ใช้สำหรับจัดวางองค์ประกอบ." },
    { name: "Text", tip: "ใช้แสดงข้อความ — รองรับ styling และ accessibility." },
    { name: "ScrollView", tip: "เลื่อนแนวตั้ง/แนวนอนสำหรับเนื้อหาที่มาก." },
    { name: "FlatList", tip: "รายการที่มีประสิทธิภาพสำหรับข้อมูลจำนวนมาก." },
    { name: "Image", tip: "แสดงรูปจาก URI หรือไฟล์ในเครื่อง — จัดการ error." },
    { name: "TextInput", tip: "อินพุตข้อความที่ควบคุมด้วย state." },
    { name: "Button / TouchableOpacity", tip: "ปุ่มกด — ใช้ Touchable/Pressable เพื่อ feedback." },
    { name: "Pressable", tip: "API ใหม่สำหรับจัดการ pressed states และ interactions." },
    { name: "Modal", tip: "หน้าต่างชั่วคราว (overlay) สำหรับรายละเอียดหรือสรุป." },
    { name: "ActivityIndicator", tip: "แสดงสถานะกำลังโหลด." },
    { name: "StatusBar", tip: "จัดการสไตล์และ visibility ของ status bar." },
    { name: "KeyboardAvoidingView", tip: "เลื่อนเนื้อหาเมื่อ keyboard เปิด (iOS/Android)." },
    { name: "StyleSheet", tip: "รวม styles เพื่อประสิทธิภาพและความเป็นระเบียบ." },
  ];

  return (
    // SafeAreaView example
    // Purpose (on-screen): ป้องกันเนื้อหาถูกซ่อนโดย notch / status bar
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFB" />
      {/* KeyboardAvoidingView example
          Purpose: ป้องกัน TextInput ถูกบังโดยคีย์บอร์ด (iOS padding, Android height). */}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.h1}>React Native Component Playground</Text>
            <Text style={styles.sub}>
              ตัวอย่างสั้น ๆ แสดงคอมโพเนนต์สำคัญ (mix Thai / English)
            </Text>
          </View>

          {/* ActivityIndicator example */}
          <View style={styles.card}>
            {/* Heading on-screen + inline comment */}
            {/* ActivityIndicator: show loading UI while data or resources load */}
            <Text style={styles.cardTitle}>ActivityIndicator — Loading demo</Text>
            <Text style={styles.smallText}>
              {loading ? "กำลังโหลด... (simulated)" : "โหลดเสร็จแล้ว — ตัวอย่างแสดงสถานะ"}
            </Text>
            <View style={styles.row}>
              {loading ? (
                <ActivityIndicator size="large" />
              ) : (
                <Text style={styles.okText}>Ready ✓</Text>
              )}
              <Button
                title="Simulate Reload"
                onPress={() => {
                  setLoading(true);
                  setTimeout(() => setLoading(false), 1000);
                }}
              />
            </View>
          </View>

          {/* Image example */}
          <View style={styles.card}>
            {/* Image: remote URI with fallback handling */}
            <Text style={styles.cardTitle}>Image — รูปตัวอย่าง (with fallback)</Text>
            <Text style={styles.smallText}>หากโหลดรูปไม่สำเร็จ จะแสดงกล่องสีแทน</Text>
            <View style={styles.center}>
              {!imgError ? (
                <Image
                  source={{ uri: KITTY_URI }}
                  style={styles.image}
                  onError={() => setImgError(true)}
                />
              ) : (
                <View style={styles.imageFallback}>
                  <Text style={styles.fallbackText}>Image failed — fallback box</Text>
                </View>
              )}
              <View style={{ marginTop: 8 }}>
                <Button title="Reset Image" onPress={() => setImgError(false)} />
              </View>
            </View>
          </View>

          {/* TextInput example */}
          <View style={styles.card}>
            {/* TextInput: controlled component example */}
            <Text style={styles.cardTitle}>TextInput — Controlled input</Text>
            <Text style={styles.smallText}>พิมพ์ข้อความแล้วจะแสดงทันทีด้านล่าง</Text>
            <TextInput
              style={styles.input}
              placeholder="Type something..."
              value={text}
              onChangeText={setText}
              accessible
              accessibilityLabel="Text input example"
            />
            <Text style={styles.preview}>Preview: {text || "(empty)"}</Text>
          </View>

          {/* Button / TouchableOpacity / Pressable examples */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Buttons & Pressables — Press feedback</Text>
            <Text style={styles.smallText}>
              Button (native), TouchableOpacity (opacity feedback), Pressable (pressed state)
            </Text>

            <View style={styles.row}>
              <Button title="Native Button" onPress={handleIncrement} />
              <View style={{ width: 10 }} />
              <TouchableOpacity
                onPress={() => {
                  setCounter((c) => c + 1);
                  setLastPressType("TouchableOpacity");
                }}
                style={styles.touchableButton}
                accessibilityLabel="TouchableOpacity example"
              >
                <Text style={styles.touchableText}>TouchableOpacity</Text>
              </TouchableOpacity>
            </View>

            <View style={{ height: 10 }} />

            {/* Pressable with visual change when pressed */}
            <Pressable
              onPress={() => {
                setCounter((c) => c + 1);
                setLastPressType("Pressable");
              }}
              style={({ pressed }) => [
                styles.pressable,
                pressed && { transform: [{ scale: 0.98 }], opacity: 0.8 },
              ]}
              accessibilityLabel="Pressable example"
            >
              {({ pressed }) => (
                <Text style={styles.pressableText}>
                  {pressed ? "Pressing..." : "Pressable (try me)"}
                </Text>
              )}
            </Pressable>

            <Text style={styles.preview}>Counter: {counter}</Text>
            <Text style={styles.smallText}>Last press type: {lastPressType}</Text>
          </View>

          {/* FlatList example */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>FlatList — Efficient lists</Text>
            <Text style={styles.smallText}>ตัวอย่างรายการกดที่แต่ละรายการจะเพิ่ม counter</Text>

            <FlatList
              data={MOCK_DATA}
              keyExtractor={(item) => item.id.toString()}
              renderItem={renderItem}
              style={styles.list}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
              // small optimization: only initialNumToRender for demo
              initialNumToRender={5}
              accessibilityLabel="Demo FlatList"
            />

            {selectedItem ? (
              <View style={styles.selectedBox}>
                <Text>Selected: {selectedItem.title}</Text>
                <Text style={styles.smallText}>ID: {selectedItem.id}</Text>
              </View>
            ) : (
              <Text style={styles.smallText}>ยังไม่ได้เลือกไอเท็ม</Text>
            )}
          </View>

          {/* Modal summary (collapsible alternative) */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Modal — Summary (components & tips)</Text>
            <Text style={styles.smallText}>กดปุ่มเพื่อดูสรุปรายการ components ที่ใช้</Text>
            <View style={styles.row}>
              <Button title="Open Summary" onPress={() => setSummaryVisible(true)} />
              <View style={{ width: 10 }} />
              <Button
                title="Close (if open)"
                onPress={() => {
                  setSummaryVisible(false);
                }}
              />
            </View>
          </View>

          {/* Small responsive note demonstrating Dimensions / Platform */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Responsive / Platform utilities</Text>
            <Text style={styles.smallText}>
              SCREEN WIDTH: {Math.round(SCREEN_WIDTH)} px — {Platform.OS}
            </Text>
            <Text style={styles.smallText}>
              Note: isSmallScreen = {isSmallScreen ? "true" : "false"} — adjust styles as needed
            </Text>
          </View>

          {/* Footer / spacing */}
          <View style={{ height: 40 }} />
        </ScrollView>

        {/* Modal component (overlay) */}
        <Modal
          visible={summaryVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setSummaryVisible(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalContent}>
              <Text style={styles.h2}>Summary — Components used</Text>
              <ScrollView>
                {COMPONENT_SUMMARY.map((c) => (
                  <View key={c.name} style={styles.modalRow}>
                    <Text style={styles.modalName}>{c.name}</Text>
                    <Text style={styles.modalTip}>{c.tip}</Text>
                  </View>
                ))}
              </ScrollView>
              <View style={styles.modalButtons}>
                <Button title="Close" onPress={() => setSummaryVisible(false)} />
              </View>
            </View>
          </View>
        </Modal>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

/* ---------------------------
   Styles
   --------------------------- */
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F8FAFB",
  },
  flex: { flex: 1 },
  container: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 12,
  },
  h1: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
  },
  h2: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  sub: {
    fontSize: 13,
    color: "#334155",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
    color: "#0F172A",
  },
  smallText: {
    fontSize: 12,
    color: "#556174",
    marginBottom: 6,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8 as any,
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 8,
    backgroundColor: "#EEE",
  },
  imageFallback: {
    width: 120,
    height: 120,
    borderRadius: 8,
    backgroundColor: "#FFDCDC",
    alignItems: "center",
    justifyContent: "center",
  },
  fallbackText: {
    fontSize: 12,
    color: "#912D2D",
    textAlign: "center",
    padding: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E6E9EE",
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    backgroundColor: "#FFF",
  },
  preview: {
    marginTop: 8,
    fontSize: 13,
    color: "#0F172A",
  },
  touchableButton: {
    backgroundColor: "#0EA5A4",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  touchableText: {
    color: "#fff",
    fontWeight: "600",
  },
  pressable: {
    marginTop: 8,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 8,
    backgroundColor: "#6366F1",
  },
  pressableText: {
    color: "#fff",
    fontWeight: "700",
  },
  okText: {
    color: "#059669",
    fontWeight: "700",
    marginRight: 12,
  },
  list: {
    marginTop: 8,
    maxHeight: 240,
  },
  listItem: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    backgroundColor: "#F8FAFB",
    borderRadius: 8,
  },
  listTitle: {
    fontSize: 14,
    fontWeight: "600",
  },
  listSubtitle: {
    fontSize: 12,
    color: "#64748B",
  },
  separator: {
    height: 8,
  },
  selectedBox: {
    marginTop: 8,
    padding: 8,
    borderRadius: 8,
    backgroundColor: "#EEF2FF",
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(10,10,10,0.4)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    maxHeight: "70%",
  },
  modalRow: {
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E6E9EE",
  },
  modalName: {
    fontWeight: "700",
    fontSize: 14,
  },
  modalTip: {
    fontSize: 13,
    color: "#475569",
    marginTop: 4,
  },
  modalButtons: {
    marginTop: 12,
  },
});

export default Simple;
