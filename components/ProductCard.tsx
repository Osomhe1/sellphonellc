import { View, Text, StyleSheet, Pressable } from "react-native";
import { Colors } from "../constants/colors";
import { useRouter } from "expo-router";

export default function ProductCard({ product }: any) {
  const router = useRouter();

  return (
    <Pressable
      style={styles.card}
      onPress={() => router.push(`/products/${product.id}`)}
    >
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>{product.price}</Text>
      <Text style={styles.desc}>{product.description}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.text,
  },
  price: {
    fontSize: 16,
    color: Colors.secondary,
    marginVertical: 4,
  },
  desc: {
    color: Colors.muted,
  },
});
