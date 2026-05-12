import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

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

type Props = {
  item: Show;
};

export default function ShowCard({ item }: Props) {
  // al tocar la card mando los datos como params a la pantalla de detalle
  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/detail",
          params: {
            name: item.name,
            image: item.image?.original ?? "",
            rating: String(item.rating?.average ?? null),
            // genres es un array así que lo convierto a string para pasarlo
            genres: JSON.stringify(item.genres),
            summary: item.summary ?? "",
            status: item.status,
            premiered: item.premiered ?? "",
          },
        })
      }
    >
      <View style={styles.card}>
        {item.image?.medium ? (
          <Image source={{ uri: item.image.medium }} style={styles.image} />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.placeholderText}>🎬</Text>
          </View>
        )}

        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={1}>
            {item.name}
          </Text>

          <View style={styles.row}>
            <Text style={styles.rating}>
              ⭐ {item.rating?.average ?? "N/A"}
            </Text>
            {item.genres.length > 0 && (
              <Text style={styles.genre} numberOfLines={1}>
                {item.genres.slice(0, 2).join(" · ")}
              </Text>
            )}
          </View>

          <Text style={styles.status}>{item.status}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    backgroundColor: "#1A1A2E",
    borderRadius: 12,
    flexDirection: "row",
    overflow: "hidden",
  },
  image: {
    width: 90,
    height: 120,
  },
  imagePlaceholder: {
    width: 90,
    height: 120,
    backgroundColor: "#2D2D3E",
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderText: {
    fontSize: 30,
  },
  info: {
    flex: 1,
    padding: 10,
    justifyContent: "center",
    gap: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  rating: {
    fontSize: 13,
    color: "#FFD700",
  },
  genre: {
    fontSize: 12,
    color: "#B3B3B3",
    flex: 1,
  },
  status: {
    fontSize: 12,
    color: "#E50914",
    fontWeight: "600",
  },
});
