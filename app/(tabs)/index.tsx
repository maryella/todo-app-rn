import { createHomeStyles } from "@/assets/styles/home.styles";
import Header from "@/components/Header";
import TodoInput from "@/components/TodoInput";
import { api } from "@/convex/_generated/api";
import useTheme from "@/hooks/useTheme";
import { useMutation } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, StatusBar, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const { colors, toggleDarkMode } = useTheme();
  const styles = createHomeStyles(colors);

  const clearAllTodos = useMutation(api.todos.deleteAllTodos);

  return (
    <LinearGradient
      colors={colors.gradients.background}
      style={styles.container}
    >
      <StatusBar barStyle={colors.statusBarStyle} />
      <SafeAreaView style={styles.safeArea}>
        <Header />
        <TodoInput />
        <Pressable onPress={toggleDarkMode}>
          <Text>toggle mode2</Text>
        </Pressable>

        <Pressable onPress={() => clearAllTodos()}>
          <Text>Clear all todos</Text>
        </Pressable>
      </SafeAreaView>
    </LinearGradient>
  );
}
