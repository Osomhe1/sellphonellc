import { Text } from "react-native";
import ScreenWrapper from "../components/ScreenWrapper";
import AppHeader from "../components/AppHeader";

export default function AboutScreen() {
  return (
    <ScreenWrapper>
      <AppHeader title="About Sellphone LLC" />
      <Text>
        Sellphone LLC is a trusted retailer of premium smartphones and
        accessories. We focus on quality products, competitive pricing, and
        excellent customer service.
      </Text>
    </ScreenWrapper>
  );
}
