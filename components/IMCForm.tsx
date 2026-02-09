import React, { useContext } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { IMCContext } from "../context/IMCContext";

export default function IMCForm() {
  const { peso, setPeso, altura, setAltura } = useContext(IMCContext);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Peso: {peso} kg</Text>
      <View style={styles.row}>
        <Button title="+1 KG" onPress={() => setPeso(peso + 1)} />
        <Button title="-1 KG" onPress={() => setPeso(peso - 1)} />
      </View>

      <Text style={styles.text}>Altura: {altura.toFixed(2)} m</Text>
      <View style={styles.row}>
        <Button title="+1 CM" onPress={() => setAltura(altura + 0.01)} />
        <Button title="-1 CM" onPress={() => setAltura(altura - 0.01)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 5,
  },
  text: { fontSize: 16, marginVertical: 5 },
});