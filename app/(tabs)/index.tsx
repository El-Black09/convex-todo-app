import { createHomeStyles } from "@/assets/styles/home.styles";
import { api } from "@/todo-app-dev/convex/_generated/api";
import { Doc } from "@/todo-app-dev/convex/_generated/dataModel";
import { Ionicons } from "@expo/vector-icons";
import { useMutation, useQuery } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  Alert,
  FlatList,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import EmptyState from "../components/EmptyState";
import Header from "../components/Header";
import LoadingSpinner from "../components/LoadingSpinner";
import TodoInput from "../components/TodoInput";
import useTheme from "../hooks/useTheme";

type Todo = Doc<"todos">;

export default function Index() {
  const { toggleDarkMode, colors } = useTheme();
  const homeStyles = createHomeStyles(colors);

  const [editingTodoId, setEditingTodoId] = useState<Todo["_id"] | null>(null);
  const [newTodoText, setNewTodoText] = useState("");

  const todos = useQuery(api.todos.getTodos);
  const toggleTodo = useMutation(api.todos.toggleTodo);
  const updateTodo = useMutation(api.todos.updateTodo);
  const deleteTodo = useMutation(api.todos.deleteTodo);

  const handleEditTodo = (todo: Todo) => {
    setEditingTodoId(todo._id);
    setNewTodoText(todo.text);
  };

  const handleCancelEdit = () => {
    setEditingTodoId(null);
    setNewTodoText("");
  };

  const handleUpdateTodo = async () => {
    if (editingTodoId) {
      try {
        await updateTodo({ id: editingTodoId, text: newTodoText.trim() });
        setEditingTodoId(null);
        setNewTodoText("");
      } catch (error) {
        console.error("Une erreur s'est produite", "Veuillez réessayer.");
        Alert.alert("Une erreur s'est produite", "Veuillez réessayer.");
      }
    }
  };

  const handleDeleteTodo = async (id: Todo["_id"]) => {
    try {
      Alert.alert(
        "Confirmer la suppression",
        "Êtes-vous sûr de vouloir supprimer cette tâche ?",
        [
          {
            text: "Annuler",
            style: "cancel",
          },
          {
            text: "Supprimer",
            style: "destructive",
            onPress: async () => {
              try {
                await deleteTodo({ id });
              } catch (err) {
                console.error(err);
                Alert.alert("Erreur", "Impossible de supprimer la tâche.");
              }
            },
          },
        ]
      );
    } catch (error) {
      console.error("Une erreur s'est produite", "Veuillez réessayer.");
      Alert.alert("Une erreur s'est produite", "Veuillez réessayer.");
    }
  };

  const handleToggleTodo = async (id: Todo["_id"]) => {
    try {
      await toggleTodo({ id });
    } catch (error) {
      console.error("Une erreur s'est produite", "Veuillez réessayer.");
      Alert.alert("Une erreur s'est produite", "Veuillez réessayer.");
    }
  };

  const renderTodoItem = ({ item }: { item: Todo }) => (
    <View style={homeStyles.todoItemWrapper}>
      <LinearGradient
        colors={colors.gradients.surface}
        style={homeStyles.todoItem}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <TouchableOpacity
          style={homeStyles.checkbox}
          activeOpacity={0.7}
          onPress={() => handleToggleTodo(item._id)}
        >
          <LinearGradient
            colors={
              item.isCompleted
                ? colors.gradients.success
                : colors.gradients.muted
            }
            style={[
              homeStyles.checkboxInner,
              {
                borderColor: item.isCompleted ? "transparent" : colors.border,
              },
            ]}
          >
            {item.isCompleted && (
              <Ionicons name="checkmark" size={16} color="#fff" />
            )}
          </LinearGradient>
        </TouchableOpacity>
        <View style={homeStyles.todoTextContainer}>
          <Text
            style={[
              homeStyles.todoText,
              item.isCompleted && {
                textDecorationLine: "line-through",
                color: colors.textMuted,
                opacity: 0.6,
              },
            ]}
          >
            {item.text}
          </Text>

          {editingTodoId === item._id ? (
            <View style={homeStyles.editContainer}>
              <TextInput
                autoFocus
                value={newTodoText}
                onChangeText={setNewTodoText}
                style={homeStyles.editInput}
                placeholder="Modifier la tâche..."
                placeholderTextColor={colors.textMuted}
              />
              <View style={homeStyles.editButtons}>
                <TouchableOpacity
                  onPress={handleUpdateTodo}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={colors.gradients.success}
                    style={homeStyles.editButton}
                  >
                    <Ionicons name="checkmark" size={20} color="#fff" />
                    <Text style={homeStyles.editButtonText}>Enregistrer</Text>
                  </LinearGradient>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleCancelEdit}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={colors.gradients.muted}
                    style={homeStyles.editButton}
                  >
                    <Ionicons name="close" size={20} color={colors.text} />
                    <Text style={homeStyles.editButtonText}>Annuler</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={homeStyles.todoActions}>
              <TouchableOpacity onPress={() => handleEditTodo(item)}>
                <LinearGradient
                  colors={colors.gradients.warning}
                  style={homeStyles.actionButton}
                >
                  <Ionicons name="pencil" size={20} color="#fff" />
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDeleteTodo(item._id)}>
                <LinearGradient
                  colors={colors.gradients.danger}
                  style={homeStyles.actionButton}
                >
                  <Ionicons name="trash" size={20} color="#fff" />
                </LinearGradient>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </LinearGradient>
    </View>
  );

  const isLoading = todos === undefined;

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <LinearGradient
      colors={colors.gradients.background}
      style={homeStyles.container}
    >
      <StatusBar barStyle={colors.statusBarStyle} />
      <SafeAreaView style={homeStyles.safeArea}>
        <Header />
        <TodoInput />

        <FlatList
          data={todos}
          renderItem={renderTodoItem}
          keyExtractor={(item) => item._id}
          style={homeStyles.todoList}
          contentContainerStyle={homeStyles.todoListContent}
          ListEmptyComponent={<EmptyState />}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}
