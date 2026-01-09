import useTheme from "@/hooks/useTheme";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const { toggleDarkMode } = useTheme();
  return (
    <View style={styles.container}>
      <Text style={styles.content}>Testing on simulator.</Text>
      <Pressable onPress={toggleDarkMode}>
        <Text>toggle mode</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    fontSize: 22,
  },
});
