import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import IMCForm from "./components/IMCForm";
import IMCResult from "./components/IMCResult";
import { IMCProvider } from "./context/IMCContext";

export default function App() {
  return (
    <IMCProvider>
      <View style={styles.container}>
        <IMCForm />
        <IMCResult />
      </View>
    </IMCProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
});
