import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find(item => item.id === id);

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <View style={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          {category?.name ?? 'Category not found'}
        </Text>
        <Text style={styles.description}>
          {category ? 'Products coming next.' : 'Return to Home to choose a campus category.'}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F5F1E7' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 24, gap: 10 },
  title: { color: '#183D32', fontSize: 28, fontWeight: '700' },
  description: { color: '#454B45', fontSize: 16, lineHeight: 24 },
});
