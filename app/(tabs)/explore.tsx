import { StyleSheet } from "react-native";

import { ExternalLink } from "@/components/external-link";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Collapsible } from "@/components/ui/collapsible";
import { IconSymbol } from "@/components/ui/icon-symbol";

export default function ExploreScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#1A1A2E", dark: "#0D0D1A" }}
      headerImage={
        <IconSymbol
          size={280}
          color="#E50914"
          name="film"
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Acerca de CineApp</ThemedText>
      </ThemedView>

      <ThemedText>
        CineApp es una app para explorar series y películas usando la API
        gratuita de TVMaze.
      </ThemedText>

      <Collapsible title="¿De dónde vienen los datos?">
        <ThemedText>
          Los datos provienen de{" "}
          <ThemedText type="defaultSemiBold">TVMaze API</ThemedText>, una API
          pública y gratuita con información sobre miles de series de
          televisión.
        </ThemedText>
        <ExternalLink href="https://www.tvmaze.com/api">
          <ThemedText type="link">Ver documentación de TVMaze</ThemedText>
        </ExternalLink>
      </Collapsible>

      <Collapsible title="Funcionalidades">
        <ThemedText>
          • Listado de series con imagen, calificación y géneros.{"\n"}•
          Búsqueda por nombre en tiempo real.{"\n"}• Paginación de 10 elementos
          por página.{"\n"}• Vista de detalle con sinopsis completa.
        </ThemedText>
      </Collapsible>

      <Collapsible title="Tecnologías usadas">
        <ThemedText>
          Este proyecto está construido con{" "}
          <ThemedText type="defaultSemiBold">React Native</ThemedText>,{" "}
          <ThemedText type="defaultSemiBold">Expo Router</ThemedText> y{" "}
          <ThemedText type="defaultSemiBold">TypeScript</ThemedText>.
        </ThemedText>
        <ExternalLink href="https://expo.dev">
          <ThemedText type="link">Más sobre Expo</ThemedText>
        </ExternalLink>
      </Collapsible>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    bottom: -50,
    left: "50%",
    marginLeft: -140,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
});
