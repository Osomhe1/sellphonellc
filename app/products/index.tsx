import { FlatList } from "react-native";
import ScreenWrapper from "../../components/ScreenWrapper";
import AppHeader from "../../components/AppHeader";
import ProductCard from "../../components/ProductCard";
import { PRODUCTS } from "../../constants/data";

export default function ProductsScreen() {
  return (
    <ScreenWrapper>
      <AppHeader title="Our Products" />
      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard product={item} />}
      />
    </ScreenWrapper>
  );
}
