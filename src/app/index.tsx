import { Text, View, StyleSheet, Pressable } from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <View style={styles.container}>
        <Link href="/profile" asChild>
          <Pressable>
            <Text>
              Profile
            </Text>
          </Pressable>
        </Link>
        <Link href="/students">
          <Pressable>
            <Text>
              Student
            </Text>
          </Pressable>
        </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});