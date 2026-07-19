import { StyleSheet, Text, View } from "react-native";

export default function Profile() {
  return (
    <View style={styles.container}>
      <Text style={styles.activeText}>This is the profile page</Text>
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
