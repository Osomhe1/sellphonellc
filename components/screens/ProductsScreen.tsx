import { FlatList } from "react-native";
import ScreenWrapper from "../ScreenWrapper";
import AppHeader from "../AppHeader";
import ProductCard from "../ProductCard";

// Dummy products data
const products = [
  { id: 1, name: "iPhone 15", price: "$999", description: "Latest iPhone" },
  { id: 2, name: "Samsung Galaxy S24", price: "$899", description: "Android Flagship" },
  { id: 3, name: "Pixel 8", price: "$799", description: "Google Pixel" },
];

export default function ProductsScreen() {
  return (
    <ScreenWrapper>
      <AppHeader title="Products" />
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ProductCard product={item} />}
      />
    </ScreenWrapper>
  );
}
