import FormInput from "@/components/form-input";
import { Redirect } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { Text, View, StyleSheet, Pressable } from "react-native";

const COLORS = {
  primary: "#14532D",
  white: "#FFFFFF",
  muted: "#5E6B66",
  inputBorder: "#E1E7E4",
  inputBackground: "#F8FAF9",
};

export default function Login() {
  const isLoggedIn = true;
  if (!isLoggedIn) return <Redirect href="/login" />;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.logo}>
          <SymbolView
            name={{ ios: "tag.circle", android: "sell", web: "sell" }}
            size={20}
            tintColor={COLORS.white}
          />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.heading}>Asset Verification</Text>
          <Text style={styles.subHeading}>
            Sign in to see the assets assigned to your site.
          </Text>
        </View>
      </View>

      <View>
        <FormInput label="User ID" placeholder="Enter your user ID" />
        <FormInput label="Site" placeholder="Enter your site" />
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.submitButton,
            pressed && styles.submitButtonPressed,
          ]}
        >
          <Text style={styles.submitText}>Sign in</Text>
        </Pressable>
      </View>

      <View style={styles.footer}>
        <SymbolView
          name={{ ios: "lock", android: "lock", web: "lock" }}
          size={16}
          tintColor={COLORS.muted}
        />
        <Text style={styles.subHeading}>
          Access is limited to your assigned site
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    gap: 20,
    padding: 30,
    backgroundColor: COLORS.white,
  },
  header: {
    gap: 20,
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 13,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  headerText: {
    gap: 5,
  },
  heading: {
    fontSize: 24,
    fontWeight: "700",
  },
  subHeading: {
    fontSize: 14,
    color: COLORS.muted,
  },
  label: {
    marginTop: 14,
    marginBottom: 6,
    fontSize: 12.5,
    fontWeight: "500",
    color: COLORS.muted,
  },
  input: {
    height: 44,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderRadius: 12,
    borderColor: COLORS.inputBorder,
    backgroundColor: COLORS.inputBackground,
  },
  submitButton: {
    height: 48,
    marginTop: 18,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.primary,
  },
  submitButtonPressed: {
    opacity: 0.8,
  },
  submitText: {
    fontSize: 14,
    lineHeight: 20.3,
    fontWeight: "800",
    color: COLORS.white,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
});
