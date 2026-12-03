import { COLORS } from "@/constants/colors";
import {
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";

// Replace Pressable's style type (object OR function) with "style object only"
type PrimaryButtonProps = Omit<PressableProps, "style"> & {
  label: string;
  style?: StyleProp<ViewStyle>;
};

const PrimaryButton = ({
  label,
  style,
  ...buttonProps
}: PrimaryButtonProps) => (
  <Pressable
    accessibilityRole="button"
    style={({ pressed }) => [
      styles.button,
      pressed && styles.buttonPressed,
      style,
    ]}
    {...buttonProps}
  >
    <Text style={styles.label}>{label}</Text>
  </Pressable>
);

export default PrimaryButton;

const styles = StyleSheet.create({
  button: {
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.primary,
  },
  buttonPressed: {
    backgroundColor: COLORS.primaryPressed,
  },
  label: {
    fontSize: 14,
    lineHeight: 20.3,
    fontWeight: "800",
    color: COLORS.white,
  },
});
