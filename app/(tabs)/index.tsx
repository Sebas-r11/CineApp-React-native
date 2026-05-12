import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import SearchBar from "../../components/SearchBar";
import ShowList from "../../components/ShowList";

type Show = {
  id: number;
  name: string;
  image: { medium: string; original: string } | null;
  rating: { average: number | null };
  genres: string[];
  summary: string | null;
  status: string;
  premiered: string | null;
};

export default function HomeScreen() {
  const [data, setData] = useState<Show[]>([]);
  const [filteredData, setFilteredData] = useState<Show[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // traigo los datos de la api al montar el componente
  useEffect(() => {
    fetch("https://api.tvmaze.com/shows")
      .then((res) => res.json())
      .then((json: Show[]) => {
        setData(json);
        setFilteredData(json);
      });
  }, []);

  // filtro el array por nombre según lo que escribió el usuario
  const handleSearch = () => {
    if (search.trim() === "") {
      setFilteredData(data);
      setPage(1);
      return;
    }

    const results = data.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase()),
    );

    setFilteredData(results);
    setPage(1);
  };

  // calculo qué slice del array mostrar según la página actual
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>CineApp 🎬</Text>
      <SearchBar value={search} onChange={setSearch} onSearch={handleSearch} />
      <ShowList data={paginatedData} />
      {filteredData.length === 0 && (
        <Text style={styles.noResults}>Serie o película no encontrada</Text>
      )}
      <View style={styles.pagination}>
        <Pressable
          style={[styles.button, page === 1 && styles.disabled]}
          disabled={page === 1}
          onPress={() => setPage(page - 1)}
        >
          <Text style={styles.buttonText}>Anterior</Text>
        </Pressable>

        <Text style={styles.pageText}>
          {page} / {totalPages || 1}
        </Text>

        <Pressable
          style={[styles.button, page === totalPages && styles.disabled]}
          disabled={page === totalPages}
          onPress={() => setPage(page + 1)}
        >
          <Text style={styles.buttonText}>Siguiente</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D1A",
    padding: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 12,
    letterSpacing: 1,
  },
  noResults: {
    textAlign: "center",
    color: "#B3B3B3",
    marginTop: 30,
    fontSize: 16,
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 5,
  },
  button: {
    backgroundColor: "#E50914",
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 8,
  },
  disabled: {
    backgroundColor: "#3D3D4E",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },
  pageText: {
    color: "#B3B3B3",
    fontSize: 14,
  },
});
