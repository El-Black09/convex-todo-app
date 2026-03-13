import { createSettingsStyles } from "@/assets/styles/settings.styles";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import { Switch, Text, View } from "react-native";
import useTheme from "../hooks/useTheme";

const Preferences = () => {
  const [isAutoSyncEnabled, setIsAutoSyncEnabled] = useState(true);
  const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(true);

  const { colors, isDarkMode, toggleDarkMode } = useTheme();
  const stylesSettings = createSettingsStyles(colors);

  return (
    <LinearGradient
      colors={colors.gradients.surface}
      style={stylesSettings.section}
    >
      <Text style={stylesSettings.sectionTitle}>Préférences</Text>
      <View style={stylesSettings.settingItem}>
        <View style={stylesSettings.settingLeft}>
          <LinearGradient
            colors={colors.gradients.primary}
            style={stylesSettings.settingIcon}
          >
            <Ionicons
              name={isDarkMode ? "moon" : "sunny"}
              size={20}
              color="#fff"
            />
          </LinearGradient>
          <Text style={stylesSettings.settingText}>
            {isDarkMode ? "Mode Sombre" : "Mode Clair"}
          </Text>
        </View>
        <Switch
          value={isDarkMode}
          onValueChange={toggleDarkMode}
          thumbColor={"#fff"}
          trackColor={{ false: colors.border, true: colors.primary }}
        />
      </View>

      <View style={stylesSettings.settingItem}>
        <View style={stylesSettings.settingLeft}>
          <LinearGradient
            colors={colors.gradients.warning}
            style={stylesSettings.settingIcon}
          >
            <Ionicons
              name="notifications"
              size={20}
              color="#fff"
            />
          </LinearGradient>
          <Text style={stylesSettings.settingText}>
            Notifications
          </Text>
        </View>
        <Switch
          value={isNotificationsEnabled}
          onValueChange={setIsNotificationsEnabled}
          thumbColor={"#fff"}
          trackColor={{ false: colors.border, true: colors.warning }}
        />
      </View>

      <View style={stylesSettings.settingItem}>
        <View style={stylesSettings.settingLeft}>
          <LinearGradient
            colors={colors.gradients.success}
            style={stylesSettings.settingIcon}
          >
            <Ionicons
              name="sync"
              size={20}
              color="#fff"
            />
          </LinearGradient>
          <Text style={stylesSettings.settingText}>
            Synchronisation
          </Text>
        </View>
        <Switch
          value={isAutoSyncEnabled}
          onValueChange={setIsAutoSyncEnabled}
          thumbColor={"#fff"}
          trackColor={{ false: colors.border, true: colors.success }}
        />
      </View>
    </LinearGradient>
  );
};

export default Preferences;
