import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type Props = {
  value: string;
  onChange: (text: string) => void;
  onSearch: () => void;
};

export default function SearchBar({ value, onChange, onSearch }: Props) {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Buscar serie o película..."
        placeholderTextColor="#666680"
        value={value}
        onChangeText={onChange}
        style={styles.input}
      />

      <Pressable style={styles.button} onPress={onSearch}>
        <Text style={styles.buttonText}>Buscar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginBottom: 10,
    gap: 6,
  },
  input: {
    flex: 1,
    backgroundColor: "#1A1A2E",
    padding: 10,
    borderRadius: 8,
    color: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#2D2D3E",
  },
  button: {
    backgroundColor: "#E50914",
    paddingHorizontal: 15,
    justifyContent: "center",
    borderRadius: 8,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
