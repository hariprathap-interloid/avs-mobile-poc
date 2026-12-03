import { Redirect, Stack } from "expo-router";

export default function AuthLayout() {
  const isLoggedIn = false;
  if (isLoggedIn) return <Redirect href="/" />;

  return <Stack screenOptions={{ headerShown: false }} />;
}
