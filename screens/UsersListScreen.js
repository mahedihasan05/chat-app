import { View, FlatList, Text, TouchableOpacity } from "react-native";
import { collection, onSnapshot } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useEffect, useState } from "react";

export default function UsersListScreen({ navigation }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "users"), snap => {
      setUsers(
        snap.docs
          .map(d => d.data())
          .filter(u => u.uid !== auth.currentUser.uid)
      );
    });
    return unsub;
  }, []);

  return (
    <FlatList
      data={users}
      keyExtractor={item => item.uid}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => navigation.navigate("Chat", { user: item })}
        >
          <Text style={{ padding: 15 }}>{item.name}</Text>
        </TouchableOpacity>
      )}
    />
  );
}


