import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Platform,
  TouchableOpacity,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { WagonMap } from "./src/components/WagonMap";
import { SelectedSeatsPanel } from "./src/components/SelectedSeatsPanel";
import { useWagonStore } from "./src/store/wagonStore";

function TrainInfo() {
  const { carriage } = useWagonStore();
  return (
    <View style={styles.trainInfo}>
      <View>
        <Text style={styles.trainRoute}>Алматы → Астана</Text>
        <Text style={styles.trainMeta}>
          Поезд 006А · Вагон {carriage.number} · Плацкарт
        </Text>
      </View>
      <View style={styles.depBadge}>
        <Text style={styles.depTime}>08:30</Text>
        <Text style={styles.depDate}>15 авг</Text>
      </View>
    </View>
  );
}

function HintBanner() {
  return (
    <View style={styles.hint}>
      <Text style={styles.hintText}>
        👆 Нажмите на место для выбора · 🤏 Сведите/разведите пальцы для зума ·
        До 4 мест
      </Text>
    </View>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.safe}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Выбор мест</Text>
          <View style={styles.headerBadge}>
            <Text style={styles.headerBadgeText}>🚂</Text>
          </View>
        </View>

        {/* Train info */}
        <TrainInfo />

        {/* Hint */}
        <HintBanner />

        {/* Wagon map — full remaining space */}
        <View style={styles.mapArea}>
          <WagonMap />
        </View>

        {/* Selected seats + booking panel */}
        <SelectedSeatsPanel />
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f7f8fc",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "android" ? 16 : 8,
    paddingBottom: 12,
    backgroundColor: "#1a237e",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: -0.5,
  },
  headerBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerBadgeText: {
    fontSize: 20,
  },
  trainInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#1a237e",
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  trainRoute: {
    fontSize: 17,
    fontWeight: "700",
    color: "#fff",
  },
  trainMeta: {
    fontSize: 12,
    color: "#9fa8da",
    marginTop: 2,
  },
  depBadge: {
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  depTime: {
    fontSize: 18,
    fontWeight: "800",
    color: "#fff",
  },
  depDate: {
    fontSize: 11,
    color: "#9fa8da",
  },
  hint: {
    backgroundColor: "#e8eaf6",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#c5cae9",
  },
  hintText: {
    fontSize: 11,
    color: "#5c6bc0",
    textAlign: "center",
    fontWeight: "500",
  },
  mapArea: {
    flex: 1,
    backgroundColor: "#f0f2fa",
  },
});
