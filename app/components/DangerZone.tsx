import { createSettingsStyles } from "@/assets/styles/settings.styles";
import { api } from "@/todo-app-dev/convex/_generated/api";
import { Ionicons } from "@expo/vector-icons";
import { useMutation } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import useTheme from "../hooks/useTheme";

const DangerZone = () => {
  const { colors } = useTheme();
  const settingsStyles = createSettingsStyles(colors);

  const deleteAllTodos = useMutation(api.todos.deleteAllTodos);

  const handleDeleteAllTodos = async () => {
    try {
      Alert.alert(
        "Confirmer la suppression",
        "Êtes-vous sûr de vouloir supprimer toutes les tâches ? Cette action est irréversible.",
        [
          { text: "Annuler", style: "cancel" },
          {
            text: "Tout Supprimer",
            style: "destructive",
            onPress: async () => {
              try {
                await deleteAllTodos();
                Alert.alert(
                  "Succès",
                  `Toutes les tâches ont été supprimées.`
                );
              } catch (error) {
                Alert.alert("Une erreur s'est produite", "Veuillez réessayer.");
                console.log(
                  "Erreur lors de la suppression de toutes les tâches :",
                  error
                );
              }
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert("Une erreur s'est produite", "Veuillez réessayer.");
      console.error(
        "Erreur lors de la suppression de toutes les tâches :",
        error
      );
    }
  };
  return (
    <LinearGradient
      colors={colors.gradients.surface}
      style={settingsStyles.section}
    >
      <Text style={settingsStyles.sectionTitleDanger}>Zone dangereuse</Text>

      <TouchableOpacity
        onPress={handleDeleteAllTodos}
        activeOpacity={0.7}
        style={settingsStyles.actionButton}
      >
        <View style={settingsStyles.actionLeft}>
          <LinearGradient
            colors={colors.gradients.danger}
            style={settingsStyles.actionIcon}
          >
            <Ionicons name="trash-outline" size={20} color="#fff" />
          </LinearGradient>
          <Text style={settingsStyles.actionTextDanger}>Reset</Text>
        </View>

        <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default DangerZone;
