import { createHomeStyles } from "@/assets/styles/home.styles";
import { Doc, Id } from "@/convex/_generated/dataModel";
import useTheme from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, Text, View } from "react-native";

type Todo = Doc<"todos">;

export default function TodoItem({
  item,
  handleDeleteTodo,
  handleToggleTodo,
}: {
  item: Todo;
  handleToggleTodo: (id: Id<"todos">) => void;
  handleDeleteTodo: (id: Id<"todos">) => void;
}) {
  const { colors } = useTheme();
  const styles = createHomeStyles(colors);
  return (
    <View style={styles.todoItemWrapper}>
      <LinearGradient
        colors={colors.gradients.surface}
        style={styles.todoItem}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Pressable
          style={({ pressed }) => [
            { opacity: pressed ? 0.7 : 1, margin: 2 },
            styles.checkbox,
          ]}
          onPress={() => handleToggleTodo(item._id)}
        >
          <LinearGradient
            colors={
              item.isCompleted
                ? colors.gradients.success
                : colors.gradients.muted
            }
            style={[
              styles.checkboxInner,
              {
                borderColor: item.isCompleted ? "transparent" : colors.border,
              },
            ]}
          >
            {item.isCompleted && (
              <Ionicons name="checkmark" size={18} color="#fff" />
            )}
          </LinearGradient>
        </Pressable>
        <View style={styles.todoTextContainer}>
          <Text
            style={[
              styles.todoText,
              item.isCompleted && {
                textDecorationLine: "line-through",
                color: colors.textMuted,
                opacity: 0.6,
              },
            ]}
          >
            {item.text}
          </Text>
          <View style={styles.todoActions}>
            <Pressable
              onPress={() => null}
              style={({ pressed }) => [pressed ? { opacity: 0.8 } : {}]}
            >
              <LinearGradient
                colors={colors.gradients.warning}
                style={styles.actionButton}
              >
                <Ionicons name="pencil" size={14} color="#fff" />
              </LinearGradient>
            </Pressable>
            <Pressable
              onPress={() => handleDeleteTodo(item._id)}
              style={({ pressed }) => [pressed ? { opacity: 0.8 } : {}]}
            >
              <LinearGradient
                colors={colors.gradients.danger}
                style={styles.actionButton}
              >
                <Ionicons name="trash" size={14} color="#fff" />
              </LinearGradient>
            </Pressable>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}
