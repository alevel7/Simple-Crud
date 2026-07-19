import { Button } from "@expo/ui";
import { Image } from 'expo-image';
import { Link, useRouter } from 'expo-router';
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.activeText}>Edit src/app/index.tsx to edit this screen..</Text>
      <Image source={{ uri: 'https://images.unsplash.com/photo-1773332611613-dbdc64f09807?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8' }} style={styles.image} />

      <ActivityIndicator size={'large'}/>

      <Link href="/about" style={{ marginTop: 20 }}>
        <Text style={{ color: 'blue' }}>Go to About</Text>
      </Link>

      <Button onPress={() => {
          router.push('/about');
      }}>
        <Text style={{ color: 'white' }}>Go to About</Text>
        </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  activeText:{
    color: 'blue',
  },
  image: {
    width: 200,
    height: 200,
    marginTop: 20,
  }
});
