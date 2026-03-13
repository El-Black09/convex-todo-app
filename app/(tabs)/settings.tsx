import { createSettingsStyles } from "@/assets/styles/settings.styles";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Preferences from "../components/Preferences";
import ProgresStats from "../components/ProgresStats";
import useTheme from "../hooks/useTheme";
import DangerZone from "../components/DangerZone";

const Settings = () => {
  const { colors} = useTheme();
  const settingsStyles = createSettingsStyles(colors);

  return (
    <LinearGradient
      colors={colors.gradients.background}
      style={settingsStyles.container}
    >
      <SafeAreaView style={settingsStyles.safeArea}>
        <View style={settingsStyles.header}>
          <View style={settingsStyles.titleContainer}>
            <LinearGradient
              colors={colors.gradients.primary}
              style={settingsStyles.iconContainer}
            >
              <Ionicons name="settings-outline" size={28} color="#fff" />
            </LinearGradient>
            <Text style={settingsStyles.title}>Paramètres</Text>
          </View>
        </View>

        <ScrollView
          style={settingsStyles.scrollView}
          contentContainerStyle={settingsStyles.content}
          showsVerticalScrollIndicator={false}
        >
          <ProgresStats />

          <Preferences />

          <DangerZone/>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default Settings;

const styles = StyleSheet.create({});
