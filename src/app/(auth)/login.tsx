import FormInput from "@/components/form-input";
import PrimaryButton from "@/components/primary-button";
import { COLORS } from "@/constants/colors";
import { useAuth } from "@/context/auth";
import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { Text, View, StyleSheet, ScrollView } from "react-native";

type LoginForm = { email: string; password: string };

export default function Login() {
  const { signIn } = useAuth();
  const [form, setForm] = useState<LoginForm>({
    email: __DEV__ ? (process.env.EXPO_PUBLIC_DEV_EMAIL ?? "") : "",
    password: __DEV__ ? (process.env.EXPO_PUBLIC_DEV_PASSWORD ?? "") : "",
  });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field: keyof LoginForm) => (text: string) =>
    setForm((prev) => ({ ...prev, [field]: text }));

  const handleSubmit = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError(null);
    try {
      await signIn(form);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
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
          <FormInput
            label="Email"
            placeholder="Enter your email"
            value={form.email}
            onChangeText={updateField("email")}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <FormInput
            label="Password"
            placeholder="Enter your password"
            value={form.password}
            onChangeText={updateField("password")}
          />

          <PrimaryButton
            label="Sign in"
            loading={isSubmitting}
            onPress={handleSubmit}
            style={{ marginTop: 18 }}
          />
        </View>
        {error && <Text style={{ color: "#B42318" }}>{error}</Text>}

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
    </ScrollView>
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
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
});
