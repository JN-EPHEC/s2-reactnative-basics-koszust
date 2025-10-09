import { StyleSheet, Text, View } from "react-native";

const TodoItem = ({ text }) => {
  return (
    <View style={styles.itemContainer}>
      <Text style={styles.itemText}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    backgroundColor: "#f2f2f2",
    padding: 10,
    marginBottom: 5,
    borderRadius: 2,
  },
  itemText: {
    fontSize: 15,
  },

});

export default TodoItem;