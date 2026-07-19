import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.activeText}>This is the about screen</Text>

      <ActivityIndicator size={'large'}/>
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
