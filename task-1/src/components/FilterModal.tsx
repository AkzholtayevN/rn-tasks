import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
  Platform,
} from "react-native";
import { useFilterStore, StopsFilter } from "../store/filterStore";

interface Props {
  visible: boolean;
  onClose: () => void;
  availableAirlines: string[];
  totalCount: number;
  filteredCount: number;
}

const STOPS_OPTIONS: { value: StopsFilter; label: string }[] = [
  { value: 0, label: "Прямой" },
  { value: 1, label: "1 пересадка" },
  { value: 2, label: "2 и более" },
];

function CheckRow({
  label,
  checked,
  onPress,
}: {
  label: string;
  checked: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={styles.checkRow}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.checkbox, checked && styles.checkboxActive]}>
        {checked && <Text style={styles.checkmark}>✓</Text>}
      </View>
      <Text style={styles.checkLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

export function FilterModal({
  visible,
  onClose,
  availableAirlines,
  totalCount,
  filteredCount,
}: Props) {
  const {
    selectedStops,
    selectedAirlines,
    baggageOnly,
    toggleStop,
    toggleAirline,
    toggleBaggageOnly,
    resetFilters,
    hasActiveFilters,
  } = useFilterStore();

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={styles.closeTxt}>✕</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Фильтры</Text>
          {hasActiveFilters() ? (
            <TouchableOpacity onPress={resetFilters} style={styles.resetBtn}>
              <Text style={styles.resetTxt}>Сбросить</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.resetBtn} />
          )}
        </View>

        <ScrollView
          contentContainerStyle={styles.body}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Пересадки</Text>
            {STOPS_OPTIONS.map((opt) => (
              <CheckRow
                key={opt.value}
                label={opt.label}
                checked={selectedStops.includes(opt.value)}
                onPress={() => toggleStop(opt.value)}
              />
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Багаж</Text>
            <CheckRow
              label="Только с багажом"
              checked={baggageOnly}
              onPress={toggleBaggageOnly}
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Авиакомпании</Text>
            {availableAirlines.map((airline) => (
              <CheckRow
                key={airline}
                label={airline}
                checked={selectedAirlines.includes(airline)}
                onPress={() => toggleAirline(airline)}
              />
            ))}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.applyBtn}
            onPress={onClose}
            activeOpacity={0.85}
          >
            <Text style={styles.applyTxt}>
              Показать результаты{" "}
              {filteredCount !== totalCount
                ? `(${filteredCount} из ${totalCount})`
                : `(${totalCount})`}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f8fc",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "ios" ? 20 : 16,
    paddingBottom: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e8eaf6",
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    justifyContent: "center",
  },
  closeTxt: {
    fontSize: 16,
    color: "#546e7a",
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1a237e",
  },
  resetBtn: {
    width: 80,
    alignItems: "flex-end",
  },
  resetTxt: {
    color: "#ef5350",
    fontSize: 14,
    fontWeight: "600",
  },
  body: {
    padding: 20,
    gap: 8,
  },
  section: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    ...Platform.select({
      ios: {
        shadowColor: "#1a237e",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
      },
      android: { elevation: 2 },
    }),
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#78909c",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  checkRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f5f5f5",
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#c5cae9",
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxActive: {
    backgroundColor: "#3949ab",
    borderColor: "#3949ab",
  },
  checkmark: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "800",
  },
  checkLabel: {
    fontSize: 15,
    color: "#212121",
    flex: 1,
  },
  footer: {
    padding: 20,
    paddingBottom: Platform.OS === "ios" ? 34 : 20,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e8eaf6",
  },
  applyBtn: {
    backgroundColor: "#3949ab",
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
  },
  applyTxt: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
