import ProductCard from "@/components/ProductCard";
import { categories } from "@/data/categories";
import { products, type Product } from "@/data/products";
import { Stack, useLocalSearchParams } from "expo-router";
import {
  Alert,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function handleAdd(product: Product) {
  const message = `Cart functionality for ${product.name} is coming soon.`;
  if (Platform.OS === "web") {
    window.alert(message);
  } else {
    Alert.alert("Coming soon", message);
  }
}

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter(
    (product) => product.categoryId === id,
  );

  return (
    <SafeAreaView style={styles.screen} edges={["left", "right", "bottom"]}>
      <Stack.Screen options={{ title: category?.name ?? "Category" }} />
      {category ? (
        <FlatList
          data={categoryProducts}
          renderItem={({ item }) => (
            <ProductCard product={item} onAdd={handleAdd} />
          )}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.content}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text accessibilityRole="header" style={styles.title}>
                {category.name}
              </Text>
              <Text style={styles.description}>
                {categoryProducts.length}{" "}
                {categoryProducts.length === 1 ? "product" : "products"}
              </Text>
            </View>
          }
          ListEmptyComponent={
            <Text style={styles.description}>
              No products available in this category yet.
            </Text>
          }
        />
      ) : (
        <View style={styles.content}>
          <Text accessibilityRole="header" style={styles.title}>
            Category not found
          </Text>
          <Text style={styles.description}>
            Return to Home to choose a campus category.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F5F1E7" },
  content: {
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
    padding: 16,
    gap: 12,
  },
  row: { justifyContent: "space-between", marginBottom: 12 },
  header: { gap: 4, paddingBottom: 12 },
  title: { color: "#183D32", fontSize: 28, fontWeight: "700" },
  description: { color: "#454B45", fontSize: 16, lineHeight: 24 },
});
