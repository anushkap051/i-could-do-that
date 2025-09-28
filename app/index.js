import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import artworks from '../data/artworks.json';

const { width, height } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const firstArtwork = artworks[0];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <Text style={styles.title}>I Could Do That</Text>
              <Text style={styles.subtitle}>🏛️ Museum Art Challenge</Text>
              <Text style={styles.description}>
                Scan any artwork in the museum and discover if you could create it yourself. 
                Challenge your assumptions about art and creativity.
              </Text>
          
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => router.push({ pathname: "/artwork", params: { id: firstArtwork.id } })}
          >
                <Text style={styles.buttonText}>🎨 Try Sample Artworks</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.galleryButton}
                onPress={() => router.push("/gallery")}
              >
                <Text style={styles.galleryButtonText}>🖼️ View All Artworks</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.secondaryButton}
                onPress={() => router.push("/scanner")}
              >
                <Text style={styles.secondaryButtonText}>📷 Scan Museum Art</Text>
              </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  content: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 30 
  },
  title: { 
    fontSize: 42, 
    fontWeight: 'bold', 
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4
  },
  subtitle: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 20,
    textAlign: 'center'
  },
  description: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
    paddingHorizontal: 20
  },
  primaryButton: {
    backgroundColor: 'white',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8
  },
  buttonText: {
    color: '#667eea',
    fontSize: 18,
    fontWeight: 'bold'
  },
  galleryButton: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 35,
    paddingVertical: 12,
    borderRadius: 25,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4
  },
  galleryButtonText: {
    color: '#667eea',
    fontSize: 16,
    fontWeight: 'bold'
  },
  secondaryButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)'
  },
  secondaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600'
  }
});
