import React, { useContext } from "react";
import { View, Text, StyleSheet } from "react-native";
import { IMCContext } from "../context/IMCContext";

export default function IMCResult() {
  const { imc, categoria } = useContext(IMCContext);

  return (
    <View style={styles.container}>
      <Text style={styles.imc}>IMC: {imc}</Text>
      <Text style={styles.category}>Categoría: {categoria}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", marginTop: 20 },
  imc: { fontSize: 20, fontWeight: "bold" },
  category: { fontSize: 18 },
});
