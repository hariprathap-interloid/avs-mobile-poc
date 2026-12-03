import FormInput from "@/components/form-input";
import PrimaryButton from "@/components/primary-button";
import { COLORS } from "@/constants/colors";
import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { Text, View, StyleSheet } from "react-native";

type LoginForm = { userId: string; site: string };

export default function Login() {
  const [form, setForm] = useState<LoginForm>({ userId: "", site: "" });
  const updateField = (field: keyof LoginForm) => (text: string) =>
    setForm((prev) => ({ ...prev, [field]: text }));
  const handleSubmit = () => {
    console.log("form", form);
  };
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
        <FormInput
          label="User ID"
          placeholder="Enter your user ID"
          value={form.userId}
          onChangeText={updateField("userId")}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <FormInput
          label="Site"
          placeholder="Enter your site"
          value={form.site}
          onChangeText={updateField("site")}
        />

        <PrimaryButton
          label="Sign in"
          onPress={handleSubmit}
          style={{ marginTop: 18 }}
        />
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
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
});
