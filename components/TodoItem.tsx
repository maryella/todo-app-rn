import { createHomeStyles } from "@/assets/styles/home.styles";
import { Doc, Id } from "@/convex/_generated/dataModel";
import useTheme from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

export type Todo = Doc<"todos">;

export default function TodoItem({
  item,
  handleDeleteTodo,
  handleToggleTodo,
  saveEditTodoText,
}: {
  item: Todo;
  handleToggleTodo: (id: Id<"todos">) => void;
  handleDeleteTodo: (id: Id<"todos">) => void;

  saveEditTodoText: (todo: Todo) => void;
}) {
  const { colors } = useTheme();
  const styles = createHomeStyles(colors);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(item.text);

  function handleEditTodoText() {
    setIsEditing(true);
  }

  function handleCancelEditTodoText() {
    setIsEditing(false);
    setEditText(item.text);
  }

  function handleSaveEditTodoText() {
    if (isEditing && editText) {
      saveEditTodoText({
        ...item,
        text: editText.trim(),
      });
      setIsEditing(false);
    }
  }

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
        {isEditing ? (
          <View style={styles.editContainer}>
            <TextInput
              style={styles.editInput}
              value={editText}
              onChangeText={setEditText}
              autoFocus
              placeholderTextColor={colors.textMuted}
            />
            <View style={styles.editButtons}>
              <Pressable
                onPress={handleSaveEditTodoText}
                style={({ pressed }) => [
                  { opacity: pressed ? 0.7 : 1, margin: 2 },
                ]}
              >
                <LinearGradient
                  colors={colors.gradients.success}
                  style={styles.editButton}
                >
                  <Ionicons name="checkmark" size={16} color="#fff" />
                  <Text style={styles.editButtonText}>Save</Text>
                </LinearGradient>
              </Pressable>
              <Pressable
                onPress={handleCancelEditTodoText}
                style={({ pressed }) => [
                  { opacity: pressed ? 0.7 : 1, margin: 2 },
                ]}
              >
                <LinearGradient
                  colors={colors.gradients.muted}
                  style={styles.editButton}
                >
                  <Ionicons name="close" size={16} color="#fff" />
                  <Text style={styles.editButtonText}>Cancel</Text>
                </LinearGradient>
              </Pressable>
            </View>
          </View>
        ) : (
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
                onPress={handleEditTodoText}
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
        )}
      </LinearGradient>
    </View>
  );
}
