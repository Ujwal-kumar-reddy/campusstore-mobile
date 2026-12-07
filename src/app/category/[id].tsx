import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, Platform, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';
import ProductCard from '@/components/ProductCard';

function handleAdd(product: Product) {
  const message = `Cart functionality for ${product.name} is coming soon.`;
  if (Platform.OS === 'web') {
    window.alert(message);
  } else {
    Alert.alert('Coming soon', message);
  }
}

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find(item => item.id === id);
  const categoryProducts = products.filter(product => product.categoryId === id);

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          {category?.name ?? 'Category not found'}
        </Text>
        {category ? categoryProducts.map(product => (
          <ProductCard key={product.id} product={product} onAdd={handleAdd} />
        )) : (
          <Text style={styles.description}>Return to Home to choose a campus category.</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F5F1E7' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 24, gap: 10 },
  title: { color: '#183D32', fontSize: 28, fontWeight: '700' },
  description: { color: '#454B45', fontSize: 16, lineHeight: 24 },
});
