import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../../constants/theme';

const mockPartners = [
  { id: '1', name: 'Sofia', nativeLanguages: ['Spanish'], learningLanguages: ['English'] },
  { id: '2', name: 'Rahul', nativeLanguages: ['English'], learningLanguages: ['Thai', 'French'] },
  { id: '3', name: 'Hiroshi', nativeLanguages: ['Japanese'], learningLanguages: ['German'] },
  { id: '4', name: 'Emma', nativeLanguages: ['French'], learningLanguages: ['Spanish'] },
];

export default function ConversationsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Find a Language Partner</Text>

      <FlatList
        data={mockPartners}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingTop: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.detail}>Native: {item.nativeLanguages.join(', ')}</Text>
            <Text style={styles.detail}>Learning: {item.learningLanguages.join(', ')}</Text>

            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Start Conversation</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 40, padding: 26, backgroundColor: Colors.light.background },
  title: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 12, color: Colors.light.tint },
  card: {
    backgroundColor: Colors.light.palette.yellow,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  name: { fontSize: 18, fontWeight: '600', color: Colors.light.text },
  detail: { fontSize: 14, color: Colors.light.text, marginTop: 4 },
  button: {
    marginTop: 10,
    backgroundColor: Colors.light.palette.blue,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: { color: Colors.light.palette.white, fontWeight: '600' },
});
