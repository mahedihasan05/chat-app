import { View, Text, Button, ActivityIndicator, StyleSheet } from "react-native";
import { signInAnonymously } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";

export default function LoginScreen({ navigation }) {
  const login = async () => {
    const res = await signInAnonymously(auth);

    await setDoc(doc(db, "users", res.user.uid), {
      uid: res.user.uid,
      name: "User " + res.user.uid.substring(0, 5),
    });

    navigation.replace("Users");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Simple Chat App</Text>
      <Button
        title="Login"
        onPress={login}
        accessibilityLabel="Login Button"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, marginBottom: 20 },
});
