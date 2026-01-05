import { Stack } from "expo-router";

export default function ProductsLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#0F172A" },
        headerTintColor: "#FFFFFF",
        headerTitleStyle: { fontWeight: "600" },
      }}
    >
      {/* index.tsx is automatically included */}
      {/* [id].tsx is automatically included as a stack screen */}
    </Stack>
  );
}
