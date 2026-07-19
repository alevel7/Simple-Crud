import { FontAwesome5 } from "@react-native-vector-icons/fontawesome5";
import { Tabs } from "expo-router";

export default function TabsLayout() {
    return (
        <Tabs>
            <Tabs.Screen name="index" options={{
                title: 'Home',
                tabBarIcon: ({ color, size, focused }) => <FontAwesome5 name="home" iconStyle="solid" color={color} size={size} />
            }} />
            <Tabs.Screen name="about" options={{ 
                title: 'About Us', 
                tabBarIcon: ({ color, size, focused }) => <FontAwesome5 name="info-circle" iconStyle="solid" color={color} size={size} /> }} />
            <Tabs.Screen name="profile" options={{ 
                title: 'Profile', 
                tabBarIcon: ({ color, size, focused }) => <FontAwesome5 name="user" iconStyle="solid" color={color} size={size} /> }} />
        </Tabs>
    )
}
