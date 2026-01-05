import { Text } from "react-native";
import ScreenWrapper from "../components/ScreenWrapper";
import AppHeader from "../components/AppHeader";

export default function ContactScreen() {
  return (
    <ScreenWrapper>
      <AppHeader title="Contact Us" />
      <Text>Email: support@sellphonellc.com</Text>
      <Text>Phone: +1 (555) 123-4567</Text>
    </ScreenWrapper>
  );
}
