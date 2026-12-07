import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain"
        accessibilityLabel={product.name} />
      <View style={styles.details}>
        <Text numberOfLines={2} style={styles.name}>{product.name}</Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
        <View style={styles.actions}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable accessibilityRole="button" accessibilityLabel={`Add ${product.name}`}
            onPress={() => onAdd(product)}
            style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
            <Text style={styles.buttonText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFFCF5', borderColor: '#D6D2C5', borderWidth: 1, flexDirection: 'row' },
  image: { width: '32%', backgroundColor: '#E9E6DC', minHeight: 130 },
  details: { flex: 1, minWidth: 0, padding: 12, gap: 6 },
  name: { fontSize: 17, fontWeight: '600', color: '#183D32' },
  quantity: { color: '#55594F', fontSize: 14 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 6 },
  price: { fontSize: 16, fontWeight: '600', color: '#252B27' },
  button: { backgroundColor: '#183D32', minHeight: 44, justifyContent: 'center', paddingHorizontal: 14 },
  buttonText: { color: '#FFF9EC', fontWeight: '700' },
  pressed: { opacity: 0.75 },
});
