import { createSettingsStyles } from "@/assets/styles/settings.styles";
import { api } from "@/todo-app-dev/convex/_generated/api";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Text, View } from "react-native";
import useTheme from "../hooks/useTheme";

const ProgresStats = () => {
  const { colors } = useTheme();
  const settingsStyle = createSettingsStyles(colors);

  const todos = useQuery(api.todos.getTodos);
  const completedTodosCount = todos
    ? todos.filter((todo) => todo.isCompleted).length
    : 0;
  const totalTodosCount = todos ? todos.length : 0;
  const unCompletedTodosCount = totalTodosCount - completedTodosCount;

  return (
    <LinearGradient
      colors={colors.gradients.surface}
      style={settingsStyle.section}
    >
      <Text style={settingsStyle.sectionTitle}>Statistiques des tâches</Text>

      <View style={settingsStyle.statsContainer}>
        <LinearGradient
          colors={colors.gradients.background}
          style={[settingsStyle.statCard, { borderLeftColor: colors.primary }]}
        >
          <View style={settingsStyle.statIconContainer}>
            <LinearGradient
              colors={colors.gradients.primary}
              style={settingsStyle.statIcon}
            >
              <Ionicons name="list" size={20} color="#fff" />
            </LinearGradient>
          </View>

          <View>
            <Text style={settingsStyle.statNumber}>{totalTodosCount}</Text>
            <Text style={settingsStyle.statLabel}>Tâches totales</Text>
          </View>
        </LinearGradient>

        <LinearGradient
          colors={colors.gradients.background}
          style={[settingsStyle.statCard, { borderLeftColor: colors.success }]}
        >
          <View style={settingsStyle.statIconContainer}>
            <LinearGradient
              colors={colors.gradients.success}
              style={settingsStyle.statIcon}
            >
              <Ionicons name="checkmark-done" size={20} color="#fff" />
            </LinearGradient>
          </View>

          <View>
            <Text style={settingsStyle.statNumber}>{completedTodosCount}</Text>
            <Text style={settingsStyle.statLabel}>Tâches terminées</Text>
          </View>
        </LinearGradient>

        <LinearGradient
          colors={colors.gradients.background}
          style={[settingsStyle.statCard, { borderLeftColor: colors.warning }]}
        >
          <View style={settingsStyle.statIconContainer}>
            <LinearGradient
              colors={colors.gradients.warning}
              style={settingsStyle.statIcon}
            >
              <Ionicons name="timer-outline" size={20} color="#fff" />
            </LinearGradient>
          </View>

          <View>
            <Text style={settingsStyle.statNumber}>
              {unCompletedTodosCount}
            </Text>
            <Text style={settingsStyle.statLabel}>Tâches en cours</Text>
          </View>
        </LinearGradient>
      </View>
    </LinearGradient>
  );
};

export default ProgresStats;
