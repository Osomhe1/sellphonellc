import { View, Text, StyleSheet, Pressable } from "react-native";
import ScreenWrapper from "../components/ScreenWrapper";
import AppHeader from "../components/AppHeader";
import { Colors } from "../constants/colors";
import { useRouter } from "expo-router";



export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScreenWrapper>
      <AppHeader title="Sellphone LLC" />

      <Text style={styles.subtitle}>
        Premium smartphones, accessories, and trusted service.
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push("/products")}
      >
        <Text style={styles.buttonText}>Browse Products</Text>
      </Pressable>

      
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  subtitle: {
    fontSize: 16,
    color: Colors.muted,
    marginBottom: 24,
  },
  button: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
