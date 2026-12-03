import { Link, Redirect } from "expo-router";
import { Text, View, StyleSheet } from "react-native";

export default function Index() {
  const isLoggedIn = false;
  if (!isLoggedIn) return <Redirect href="/login" />;
  return (
    <View style={styles.container}>
      <Text>Home</Text>
      <Link href={"/login"}>Login</Link>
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
