import { Image, Pressable, StyleSheet, Text } from 'react-native';
import type { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={category.name}
      onPress={() => onPress(category)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <Image source={{ uri: category.image }} style={styles.image} resizeMode="cover" />
      <Text style={styles.name}>{category.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', backgroundColor: '#FFFCF5', borderWidth: 1, borderColor: '#D6D2C5' },
  pressed: { opacity: 0.75 },
  image: { width: '100%', aspectRatio: 1.6, backgroundColor: '#E1E5D8' },
  name: { color: '#183D32', fontWeight: '600', fontSize: 15, padding: 10 },
});
