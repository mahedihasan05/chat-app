import { GiftedChat } from "react-native-gifted-chat";
import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";

export default function ChatScreen({ route }) {
  const { user } = route.params;
  const [messages, setMessages] = useState([]);

  const chatId =
    auth.currentUser.uid < user.uid
      ? auth.currentUser.uid + user.uid
      : user.uid + auth.currentUser.uid;

  useEffect(() => {
    const q = query(
      collection(db, "chats", chatId, "messages"),
      orderBy("createdAt", "desc")
    );

    const unsub = onSnapshot(q, snap => {
      setMessages(
        snap.docs.map(d => ({
          _id: d.id,
          ...d.data(),
          createdAt: d.data().createdAt.toDate(),
        }))
      );
    });

    return unsub;
  }, []);

  const onSend = async (msgs = []) => {
    const m = msgs[0];
    await addDoc(collection(db, "chats", chatId, "messages"), {
      text: m.text,
      createdAt: new Date(),
      user: {
        _id: auth.currentUser.uid,
        name: "Me",
      },
    });
  };

  return (
    <GiftedChat
      messages={messages}
      onSend={msgs => onSend(msgs)}
      user={{ _id: auth.currentUser.uid }}
    />
  );
}


