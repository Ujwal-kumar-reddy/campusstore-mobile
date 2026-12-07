import { useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import CategoryCard from '@/components/CategoryCard';
import { categories, type Category } from '@/data/categories';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const preview = searchQuery.trim();

  function selectCategory(category: Category) {
    const message = 'You selected ' + category.name + '.';
    if (Platform.OS === 'web') {
      window.alert(message);
    } else {
      Alert.alert('Shop by Category', message);
    }
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
      <View className="campus-store-screen-safe-area" style={styles.safeAreaContent}>
        <ScrollView
          style={styles.scrollView}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.screen}>
            <View style={styles.header}>
              <View style={styles.topRow}>
                <View style={styles.brandRow}>
                  <View style={styles.brandMark}>
                    <Text style={styles.brandMarkText}>C</Text>
                  </View>
                  <View style={styles.brandText}>
                    <Text style={styles.brandName}>CampusStore</Text>
                    <Text style={styles.brandCaption}>CAMPUS ESSENTIALS</Text>
                  </View>
                </View>
                <Text style={styles.studentLabel}>FOR STUDENTS</Text>
              </View>

              <Text style={styles.tagline}>Ready for your next class</Text>

              <View style={styles.locationRow}>
                <Text style={styles.locationMarker}>⌖</Text>
                <Text style={styles.locationText}>Electronic City, Bengaluru</Text>
              </View>
            </View>

            <View style={styles.mainContent}>
              <View style={styles.searchSection}>
                <Text style={styles.searchLabel}>FIND YOUR CAMPUS ESSENTIALS</Text>
                <View style={styles.searchBox}>
                  <Text style={styles.searchIcon}>⌕</Text>
                  <TextInput
                    style={styles.searchInput}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    placeholder="Search books, notes or snacks..."
                    placeholderTextColor="#77796F"
                    accessibilityLabel="Search campus essentials"
                    returnKeyType="search"
                  />
                  {searchQuery.length > 0 && (
                    <Pressable accessibilityRole="button" accessibilityLabel="Clear search"
                      onPress={() => setSearchQuery('')} style={styles.clearButton}>
                      <Text style={styles.clearLabel}>Clear</Text>
                    </Pressable>
                  )}
                </View>
                {preview.length > 0 && <Text style={styles.preview}>Searching for: {preview}</Text>}
              </View>

              <View style={styles.categorySection}>
                <Text style={styles.sectionEyebrow}>YOUR EVERYDAY CAMPUS SHOP</Text>
                <Text style={styles.sectionTitle}>Shop by Category</Text>
                <Text style={styles.sectionDescription}>
                  Find the little things that make long lectures, quick breaks and study sessions easier.
                </Text>
                <View style={styles.sectionRule} />
                <View style={styles.grid}>
                  {categories.map(category => (
                    <CategoryCard key={category.id} category={category} onPress={selectCategory} />
                  ))}
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F1E7',
  },
  safeAreaContent: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 112,
  },
  screen: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    flex: 1,
  },
  header: {
    backgroundColor: '#183D32',
    paddingHorizontal: 24,
    paddingTop: 22,
    paddingBottom: 28,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    gap: 11,
  },
  brandMark: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#B7C5A8',
  },
  brandMarkText: {
    color: '#F5F1E7',
    fontSize: 19,
    fontWeight: '700',
  },
  brandText: {
    flexShrink: 1,
  },
  brandName: {
    color: '#F5F1E7',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  brandCaption: {
    color: '#C5D0C1',
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.5,
    marginTop: 3,
  },
  studentLabel: {
    color: '#E5D8B8',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
  tagline: {
    color: '#FFF9EC',
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 37,
    marginTop: 29,
    maxWidth: 360,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 19,
    gap: 8,
  },
  locationMarker: {
    color: '#E5D8B8',
    fontSize: 19,
  },
  locationText: {
    color: '#E1E5D8',
    fontSize: 13,
    letterSpacing: 0.2,
  },
  mainContent: {
    paddingHorizontal: 22,
  },
  searchSection: {
    paddingTop: 26,
  },
  searchLabel: {
    color: '#62675B',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.15,
    marginBottom: 10,
  },
  searchBox: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: '#D6D2C5',
    backgroundColor: '#FFFCF5',
    paddingHorizontal: 14,
  },
  searchIcon: {
    color: '#466253',
    fontSize: 25,
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    color: '#272B27',
    fontSize: 14,
    paddingVertical: 12,
  },
  categorySection: {
    paddingTop: 36,
  },
  sectionEyebrow: {
    color: '#667563',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.3,
  },
  sectionTitle: {
    color: '#252B27',
    fontSize: 25,
    fontWeight: '700',
    marginTop: 8,
  },
  sectionDescription: {
    color: '#5F625B',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 10,
    maxWidth: 440,
  },
  sectionRule: {
    height: 1,
    backgroundColor: '#D8D2C3',
    marginTop: 24,
  },
  clearButton: { minHeight: 44, minWidth: 44, justifyContent: 'center', alignItems: 'center' },
  clearLabel: { color: '#183D32', fontWeight: '600' },
  preview: { color: '#466253', marginTop: 8 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
    marginTop: 14,
  },
});
