import { COLORS } from "@/constants/colors";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from "react-native";

type FormInputProps = TextInputProps & {
  label: string;
};

export default function FormInput({
  label,
  style,
  ...inputProps
}: FormInputProps) {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        style={[styles.input, style]}
        {...inputProps}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    color: COLORS.muted,
    fontSize: 12.5,
    fontWeight: "500",
    marginTop: 14,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    backgroundColor: COLORS.inputBackground,
    height: 44,
    paddingHorizontal: 15,
    borderRadius: 12,
  },
});
