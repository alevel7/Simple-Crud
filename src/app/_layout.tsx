import { Stack } from "expo-router";
import { StackScreen } from "expo-router/build/layouts/stack-utils";

export default function RootLayout() {
  return <Stack screenOptions={{
    headerShown:false,
    headerStyle:{
      backgroundColor:"cornflowerblue"
    },
    headerTintColor:"white",
    animation:"slide_from_bottom",
  }}>
    <StackScreen name="(tabs)"/>
  </Stack>;
}
