import { View, Text, TouchableOpacity, Image, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '../../constants/theme';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={{ alignItems: 'center', paddingBottom: 20, paddingTop: 40 }}
    >
      <Image 
        source={require('../../assets/LangPal_Logo.png')} 
        style={styles.logo} 
      />
      <Text style={styles.title}>Welcome to LangPal</Text>
      <Text style={styles.subtitle}>
        Practice languages, track your progress, and earn Macaw Points!
      </Text>

      {/* Buttons / Features */}
      <View style={styles.featuresContainer}>
        <TouchableOpacity style={[styles.horizontalCard, { backgroundColor: Colors.light.palette.blue }]}>
          <Text style={styles.featureText}>Lessons</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.horizontalCard, { backgroundColor: Colors.light.palette.red }]}>
          <Text style={styles.featureText}>Roadmap</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.horizontalCard, { backgroundColor: Colors.light.palette.green }]}>
          <Text style={styles.featureText}>Macaw Points</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.horizontalCard, { backgroundColor: Colors.light.palette.cream }]}>
          <Text style={[styles.featureText, { color: Colors.light.text }]}>Languages</Text>
        </TouchableOpacity>
        
        <View style={styles.bottomRow}>
          <TouchableOpacity style={[styles.wideCard, { backgroundColor: Colors.light.palette.yellow }]}>
            <Text style={[styles.featureText, { color: Colors.light.text }]}>Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.wideCard, { backgroundColor: Colors.light.palette.red }]}>
            <Text style={styles.featureText}>Achievements</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: Colors.light.tint }]}
        onPress={() => router.push('/(tabs)/conversations')}
      >
        <Text style={styles.buttonText}>Find a Partner</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.light.background, padding: 20 },
  logo: { width: 120, height: 120, marginBottom: 20, borderRadius: 60, borderWidth: 2, overflow: 'hidden' },
  title: { fontSize: 24, fontWeight: 'bold', color: Colors.light.text, textAlign: 'center' },
  subtitle: { fontSize: 16, textAlign: 'center', color: Colors.light.text, marginVertical: 12 },

  featuresContainer: { 
    width: '100%',
    marginTop: 20,
    gap: 10,
  },
  horizontalCard: {
    width: '100%',
    height: 80,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
  },
  bottomRow: {
    flexDirection: 'row',
    gap: 10,
    height: 100,
  },
  wideCard: {
    flex: 1,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
  },
  featureText: { 
    color: Colors.light.palette.white, 
    fontWeight: '600', 
    fontSize: 16, 
    textAlign: 'center', 
  },

  button: { 
    padding: 12, 
    borderRadius: 8, 
    marginTop: 30, 
    alignItems: 'center',
    width: '100%',
  },
  buttonText: { 
    color: Colors.light.palette.white, 
    fontWeight: '600', 
    fontSize: 16 
  },
});