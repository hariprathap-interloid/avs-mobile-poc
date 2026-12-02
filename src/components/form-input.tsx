import { StyleSheet, Text, TextInput, View } from "react-native";

type FormInputProps = {
  label: string;
  placeholder: string;
};
export default function FormInput({ label, placeholder }: FormInputProps) {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={styles.input} placeholder={placeholder} />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    color: "#5E6B66",
    fontSize: 12.5,
    fontWeight: 500,
    marginTop: 14,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E1E7E4",
    backgroundColor: "#F8FAF9",
    height: 44,
    paddingHorizontal: 15,
    borderRadius: 12,
  },
});
