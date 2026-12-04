import PrimaryButton from "@/components/primary-button";
import { useAuth } from "@/context/auth";
import { Link } from "expo-router";
import { Text, View, StyleSheet } from "react-native";

export default function Index() {
  const { signOut } = useAuth();
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 15, fontWeight: "700", marginVertical: 5 }}>
        Home
      </Text>
      <PrimaryButton label="Sign Out" onPress={signOut} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
