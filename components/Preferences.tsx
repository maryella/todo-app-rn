import { createSettingsStyles } from "@/assets/styles/settings.styles";
import useTheme from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Switch, Text, View } from "react-native";

export default function Preferences() {
  const { colors, isDarkMode, toggleDarkMode } = useTheme();
  const styles = createSettingsStyles(colors);

  return (
    <View>
      <LinearGradient colors={colors.gradients.surface} style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>

        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <LinearGradient
              colors={colors.gradients.primary}
              style={styles.settingIcon}
            >
              <Ionicons name="moon" size={18} color="#fff" />
            </LinearGradient>
            <Text style={styles.settingText}>Dark Mode</Text>
          </View>
          <Switch
            value={isDarkMode}
            onChange={toggleDarkMode}
            thumbColor="#fff"
            trackColor={{ false: colors.border, true: colors.primary }}
            ios_backgroundColor={colors.border}
          />
        </View>
      </LinearGradient>
    </View>
  );
}
