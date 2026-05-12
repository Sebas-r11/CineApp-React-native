import { useLocalSearchParams } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// la api devuelve el summary con etiquetas html, con esto las quito
function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").trim();
}

export default function DetailScreen() {
  const { name, image, rating, genres, summary, status, premiered } =
    useLocalSearchParams<{
      name: string;
      image: string;
      rating: string;
      genres: string;
      summary: string;
      status: string;
      premiered: string;
    }>();

  const genreList = genres ? (JSON.parse(genres) as string[]) : [];
  const cleanSummary = summary
    ? stripHtml(summary)
    : "Sin descripción disponible.";

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {image ? (
          <Image source={{ uri: image }} style={styles.image} />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.imagePlaceholderText}>Sin imagen</Text>
          </View>
        )}

        <Text style={styles.title}>{name}</Text>

        <View style={styles.row}>
          <Text style={styles.label}>⭐ Calificación:</Text>
          <Text style={styles.value}>
            {rating && rating !== "null" ? `${rating} / 10` : "N/A"}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>📺 Estado:</Text>
          <Text style={styles.value}>{status || "—"}</Text>
        </View>

        {premiered && premiered !== "null" && (
          <View style={styles.row}>
            <Text style={styles.label}>📅 Estreno:</Text>
            <Text style={styles.value}>{premiered}</Text>
          </View>
        )}

        {genreList.length > 0 && (
          <View style={styles.genreContainer}>
            {genreList.map((g) => (
              <Text key={g} style={styles.genre}>
                {g}
              </Text>
            ))}
          </View>
        )}

        <Text style={styles.summaryTitle}>Sinopsis</Text>
        <Text style={styles.summary}>{cleanSummary}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D1A",
    padding: 16,
  },
  image: {
    width: "100%",
    height: 280,
    borderRadius: 12,
    marginBottom: 16,
  },
  imagePlaceholder: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    backgroundColor: "#1A1A2E",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  imagePlaceholderText: {
    color: "#B3B3B3",
    fontSize: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 6,
  },
  label: {
    color: "#B3B3B3",
    fontSize: 14,
  },
  value: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  genreContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginVertical: 10,
  },
  genre: {
    backgroundColor: "#E50914",
    color: "#FFFFFF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    fontSize: 12,
    fontWeight: "600",
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 10,
    marginBottom: 6,
  },
  summary: {
    color: "#B3B3B3",
    fontSize: 14,
    lineHeight: 22,
  },
});
