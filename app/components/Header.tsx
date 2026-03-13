import { createHomeStyles } from "@/assets/styles/home.styles";
import { api } from "@/todo-app-dev/convex/_generated/api";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef, useState } from "react";
import { Animated, Easing, Text, View } from "react-native";
import useTheme from "../hooks/useTheme";

const Header = () => {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);

  const todos = useQuery(api.todos.getTodos);

  const completedTodosCount = todos
    ? todos.filter((todo) => todo.isCompleted).length
    : 0;
  const totalTodosCount = todos ? todos.length : 0;
  const progressPercentage =
    totalTodosCount > 0 ? (completedTodosCount / totalTodosCount) * 100 : 0;

  // Mesure en pixel du conteneur de la barre de progression
  const [containerWidth, setContainerWidth] = useState<number>(0);

  // Animated value pour la largeur en pixels
  const animatedWidth = useRef(new Animated.Value(0)).current;

  // Animer la largeur quand la progression ou la taille du container change
  useEffect(() => {
    if (!containerWidth) return;

    const toValue = (progressPercentage / 100) * containerWidth;

    Animated.timing(animatedWidth, {
      toValue,
      duration: 600,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false, // width n'est pas supporté par le native driver
    }).start();
  }, [progressPercentage, containerWidth, animatedWidth]);

  return (
    <View style={homeStyles.header}>
      <View style={homeStyles.titleContainer}>
        <LinearGradient
          colors={colors.gradients.primary}
          style={homeStyles.iconContainer}
        >
          <Ionicons name="flash-outline" size={28} color="#fff" />
        </LinearGradient>

        <View style={homeStyles.titleTextContainer}>
          <Text style={homeStyles.title}>{`Tâches du jour 🗓️`}</Text>
          <Text style={homeStyles.subtitle}>
            {completedTodosCount} sur {totalTodosCount} tâches complétées
          </Text>
        </View>
      </View>

      {totalTodosCount > 0 && (
        <View style={homeStyles.progressContainer}>
          <View style={homeStyles.progressBarContainer}>
            <View
              style={homeStyles.progressBar}
              onLayout={(e) => {
                const width = e.nativeEvent.layout.width;
                if (width && width !== containerWidth) {
                  setContainerWidth(width);
                }
              }}
            >
              {/* Animated fill: width animated in pixels based on measured container width */}
              <Animated.View
                style={{
                  width: animatedWidth,
                  height: "100%",
                  overflow: "hidden",
                  borderRadius: 6,
                }}
              >
                <LinearGradient
                  colors={colors.gradients.success}
                  style={{ flex: 1 }}
                />
              </Animated.View>
            </View>
            <Text style={homeStyles.progressText}>
              {Math.round(progressPercentage)}%
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

export default Header;
