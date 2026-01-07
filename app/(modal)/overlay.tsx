import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const overlay = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#000",
      }}
    >
      {/* <Text>overlay</Text> */}
      <MaterialCommunityIcons
        name="rocket-launch-outline"
        size={100}
        color="white"
      ></MaterialCommunityIcons>
    </View>
  );
};

export default overlay;

const styles = StyleSheet.create({});
