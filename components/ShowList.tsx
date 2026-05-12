import { FlatList } from "react-native";
import ShowCard from "./ShowCard";

export default function ShowList({ data }: { data: any[] }) {
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <ShowCard item={item} />}
      showsVerticalScrollIndicator={false}
    />
  );
}
