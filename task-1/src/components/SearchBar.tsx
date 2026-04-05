import React from "react";
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
} from "react-native";
import { useFilterStore } from "../store/filterStore";

interface Props {
  onFilterPress: () => void;
  hasActiveFilters: boolean;
  filteredCount: number;
  totalCount: number;
}

export function SearchBar({
  onFilterPress,
  hasActiveFilters,
  filteredCount,
  totalCount,
}: Props) {
  const { searchQuery, setSearchQuery } = useFilterStore();

  return (
    <View style={styles.wrapper}>
      <View style={styles.inputRow}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.input}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Поиск рейсов, авиакомпаний..."
          placeholderTextColor="#adb5bd"
          returnKeyType="search"
          clearButtonMode="while-editing"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity
            onPress={() => setSearchQuery("")}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={styles.clearIcon}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity
        style={[styles.filterBtn, hasActiveFilters && styles.filterBtnActive]}
        onPress={onFilterPress}
        activeOpacity={0.8}
      >
        <Text style={styles.filterIcon}>⚙</Text>
        {hasActiveFilters && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{filteredCount}</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  inputRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 12,
    gap: 8,
    borderWidth: 1.5,
    borderColor: "#e8eaf6",
  },
  searchIcon: {
    fontSize: 16,
  },
  input: {
    flex: 1,
    height: 44,
    fontSize: 15,
    color: "#212121",
  },
  clearIcon: {
    fontSize: 14,
    color: "#adb5bd",
  },
  filterBtn: {
    width: 48,
    height: 48,
    backgroundColor: "#fff",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#e8eaf6",
  },
  filterBtnActive: {
    backgroundColor: "#3949ab",
    borderColor: "#3949ab",
  },
  filterIcon: {
    fontSize: 20,
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#ef5350",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
    borderWidth: 2,
    borderColor: "#f7f8fc",
  },
  badgeText: {
    fontSize: 10,
    color: "#fff",
    fontWeight: "800",
  },
});
