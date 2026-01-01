import 'react-native-gesture-handler';
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./screens/LoginScreen";
import UsersListScreen from "./screens/UsersListScreen";
import ChatScreen from "./screens/ChatScreen";
import RecentChatsScreen from "./screens/RecentChatsScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Users" component={UsersListScreen} />
        <Stack.Screen name="Chat" component={ChatScreen} />
        <Stack.Screen name="Recent" component={RecentChatsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
