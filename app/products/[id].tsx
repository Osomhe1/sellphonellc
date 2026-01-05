import { Text, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";
import ScreenWrapper from "../../components/ScreenWrapper";
import { PRODUCTS } from "../../constants/data";
import { Colors } from "../../constants/colors";

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) return null;

  return (
    <ScreenWrapper>
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>{product.price}</Text>
      <Text style={styles.desc}>{product.description}</Text>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  name: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 8,
  },
  price: {
    fontSize: 20,
    color: Colors.secondary,
    marginBottom: 16,
  },
  desc: {
    fontSize: 16,
    color: Colors.muted,
  },
});
