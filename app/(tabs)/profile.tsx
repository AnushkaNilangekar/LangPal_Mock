import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { Colors } from '../../constants/theme';

export default function ProfileScreen() {
  const user = {
    name: 'Alini Fernandez',
    avatar: 'https://cdn-icons-png.flaticon.com/512/147/147144.png',
    nativeLanguages: ['English', 'French'],
    learningLanguages: ['Spanish', 'German'],
    stats: {
      lessonsCompleted: 120,
      macawPoints: 350,
      streak: '14 days',
    },
    achievements: [
      { title: '100 Lessons Completed', date: '2025-01-15' },
      { title: 'Top Macaw Points Collector', date: '2025-03-10' },
      { title: '7-Day Streak', date: '2025-04-01' },
    ],
    badges: ['Beginner', 'Intermediate', 'Polyglot'],
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 20, paddingTop: 40 }}>
      <View style={styles.profileHeader}>
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{user.name}</Text>
      </View>

      {/* Languages */}
      <View style={styles.section}>
        <Text style={styles.label}>Native Languages</Text>
        <View style={styles.pillsContainer}>
          {user.nativeLanguages.map((lang, i) => (
            <View key={i} style={[styles.pill, { backgroundColor: Colors.light.palette.blue }]}>
              <Text style={styles.pillText}>{lang}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.label}>Learning Languages</Text>
        <View style={styles.pillsContainer}>
          {user.learningLanguages.map((lang, i) => (
            <View key={i} style={[styles.pill, { backgroundColor: Colors.light.palette.green }]}>
              <Text style={styles.pillText}>{lang}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Stats */}
      <View style={styles.section}>
        <Text style={styles.label}>Your Stats</Text>
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { backgroundColor: Colors.light.palette.cream }]}>
            <Text style={styles.statNumber}>{user.stats.lessonsCompleted}</Text>
            <Text style={styles.statLabel}>Lessons</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: Colors.light.palette.yellow }]}>
            <Text style={styles.statNumber}>{user.stats.macawPoints}</Text>
            <Text style={styles.statLabel}>Macaw Points</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: Colors.light.palette.red }]}>
            <Text style={styles.statNumber}>{user.stats.streak}</Text>
            <Text style={styles.statLabel}>Streak</Text>
          </View>
        </View>
      </View>

      {/* Achievements */}
      <View style={styles.section}>
        <Text style={styles.label}>Achievements</Text>
        {user.achievements.map((ach, index) => (
          <View
            key={index}
            style={[styles.achievementCard, { backgroundColor: Colors.light.palette.cream }]}
          >
            <Text style={styles.achievementTitle}>{ach.title}</Text>
            <Text style={styles.achievementDate}>{ach.date}</Text>
          </View>
        ))}
      </View>

      {/* Badges */}
      <View style={styles.section}>
        <Text style={styles.label}>Badges</Text>
        <View style={styles.pillsContainer}>
          {user.badges.map((badge, i) => (
            <View key={i} style={[styles.pill, { backgroundColor: Colors.light.palette.yellow }]}>
              <Text style={styles.pillText}>{badge}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Quick Features */}
      <View style={styles.section}>
        <Text style={styles.label}>Quick Actions</Text>
        <View style={styles.featuresContainer}>
          <View style={[styles.featureCard, { backgroundColor: Colors.light.palette.blue }]}>
            <Text style={styles.featureText}>Edit Profile</Text>
          </View>
          <View style={[styles.featureCard, { backgroundColor: Colors.light.palette.green }]}>
            <Text style={styles.featureText}>Settings</Text>
          </View>
          <View style={[styles.featureCard, { backgroundColor: Colors.light.palette.red }]}>
            <Text style={styles.featureText}>Help</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.light.background, padding: 20 },
  profileHeader: { alignItems: 'center', marginBottom: 20 },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 12 },
  name: { fontSize: 22, fontWeight: 'bold', color: Colors.light.text },

  section: { marginBottom: 20 },
  label: { fontSize: 16, fontWeight: '600', color: Colors.light.tint, marginBottom: 8 },

  pillsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pill: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20 },
  pillText: { color: Colors.light.palette.white, fontWeight: '600', fontSize: 14 },

  statsContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  statCard: { flex: 1, marginHorizontal: 4, padding: 12, borderRadius: 12, alignItems: 'center' },
  statNumber: { fontSize: 18, fontWeight: 'bold', color: Colors.light.text },
  statLabel: { fontSize: 14, color: Colors.light.text, textAlign: 'center' },

  achievementCard: { padding: 12, borderRadius: 12, marginBottom: 8 },
  achievementTitle: { fontSize: 16, fontWeight: '600', color: Colors.light.text },
  achievementDate: { fontSize: 12, color: Colors.light.text, marginTop: 2 },

  featuresContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  featureCard: { flexBasis: '30%', padding: 12, borderRadius: 12, alignItems: 'center', marginVertical: 6 },
  featureText: { color: Colors.light.palette.white, fontWeight: '600', textAlign: 'center' },
});
