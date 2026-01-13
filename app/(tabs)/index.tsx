import { createHomeStyles } from "@/assets/styles/home.styles";
import EmptyState from "@/components/EmptyState";
import Header from "@/components/Header";
import LoadingSpinner from "@/components/LoadingSpinner";
import TodoInput from "@/components/TodoInput";
import TodoItem, { Todo } from "@/components/TodoItem";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import useTheme from "@/hooks/useTheme";
import { useMutation, useQuery } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { Alert, FlatList, Pressable, StatusBar, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const { colors, toggleDarkMode } = useTheme();
  const styles = createHomeStyles(colors);

  const todos = useQuery(api.todos.getTodos);
  const isLoading = todos === undefined;
  const clearAllTodos = useMutation(api.todos.deleteAllTodos);
  const toggleTodo = useMutation(api.todos.toggleTodo);
  const updateTodo = useMutation(api.todos.editTodo);
  const deleteTodo = useMutation(api.todos.deleteTodo);

  async function handleToggleTodo(id: Id<"todos">) {
    try {
      await toggleTodo({ id });
    } catch (error) {
      console.log("Error toggling Todo", error);
      Alert.alert("Error toggling Todo");
    }
  }

  async function handleDeleteTodo(id: Id<"todos">) {
    Alert.alert("Delete Todo", "Are you sure you want to delete this item?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteTodo({ id });
          } catch (error) {
            console.log("Error deleting Todo", error);
            Alert.alert("Error deleting Todo");
          }
        },
      },
    ]);
  }

  async function saveEditTodoText(todo: Todo) {
    try {
      await updateTodo({ text: todo.text, id: todo._id });
    } catch (error) {
      console.log("Error updating Todo text", error);
      Alert.alert("Error updating Todo text");
    }
  }

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <LinearGradient
      colors={colors.gradients.background}
      style={styles.container}
    >
      <StatusBar barStyle={colors.statusBarStyle} />
      <SafeAreaView style={styles.safeArea}>
        <Header />
        <TodoInput />
        <FlatList
          data={todos}
          renderItem={({ item }) => (
            <TodoItem
              item={item}
              handleToggleTodo={handleToggleTodo}
              handleDeleteTodo={handleDeleteTodo}
              saveEditTodoText={saveEditTodoText}
            />
          )}
          keyExtractor={(item) => item._id}
          style={styles.todoList}
          contentContainerStyle={styles.todoListContent}
          ListEmptyComponent={<EmptyState />}
        />
        <Pressable onPress={toggleDarkMode}>
          <Text>toggle mode0</Text>
        </Pressable>

        <Pressable onPress={() => clearAllTodos()}>
          <Text>Clear all todos</Text>
        </Pressable>
      </SafeAreaView>
    </LinearGradient>
  );
}
