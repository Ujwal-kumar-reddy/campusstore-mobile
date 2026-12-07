import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
      <View className="campus-store-screen-safe-area" style={styles.safeAreaContent}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.content}>
            <Text style={styles.eyebrow}>CAMPUSSTORE</Text>
            <Text style={styles.title}>Explore</Text>
            <Text style={styles.description}>
              Your campus essentials will be easy to discover here. Start on Home to see the CampusStore introduction.
            </Text>
            <View style={styles.rule} />
            <Text style={styles.note}>Electronic City, Bengaluru</Text>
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
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 112,
  },
  content: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingTop: 38,
  },
  eyebrow: {
    color: '#466253',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  title: {
    color: '#252B27',
    fontSize: 32,
    fontWeight: '700',
    marginTop: 10,
  },
  description: {
    color: '#5F625B',
    fontSize: 16,
    lineHeight: 24,
    marginTop: 12,
    maxWidth: 440,
  },
  rule: {
    height: 1,
    backgroundColor: '#D8D2C3',
    marginTop: 25,
  },
  note: {
    color: '#667563',
    fontSize: 13,
    marginTop: 16,
  },
});
