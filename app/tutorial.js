import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import artworks from '../data/artworks.json';

export default function TutorialScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const artwork = artworks.find(a => a.id == id) || artworks[0];

  const getTutorialSteps = (artworkId) => {
    const tutorials = {
      1: { // Mondrian
        title: "Create Your Own Mondrian",
        steps: [
          "1. Get a canvas and white paint",
          "2. Paint the entire canvas white",
          "3. Use painter's tape to create straight lines",
          "4. Paint sections with red, blue, and yellow",
          "5. Remove tape carefully",
          "6. Study the balance - is it harmonious?"
        ],
        materials: ["Canvas", "White paint", "Red, blue, yellow paint", "Painter's tape", "Brushes"]
      },
      2: { // Duchamp
        title: "Make Your Own Readymade",
        steps: [
          "1. Find an everyday object",
          "2. Think about its meaning in a new context",
          "3. Sign it with a pseudonym",
          "4. Present it as art",
          "5. Consider: what makes it art?"
        ],
        materials: ["Any everyday object", "Marker or pen", "Imagination"]
      },
      3: { // Malevich
        title: "Paint a Black Square",
        steps: [
          "1. Get a white canvas",
          "2. Use a ruler to measure a perfect square",
          "3. Paint the square black with smooth edges",
          "4. Consider the negative space",
          "5. Think about what the square represents"
        ],
        materials: ["White canvas", "Black paint", "Ruler", "Fine brush"]
      }
    };
    return tutorials[artworkId] || tutorials[1];
  };

  const tutorial = getTutorialSteps(artwork.id);

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#27ae60', '#2ecc71']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.emoji}>📚</Text>
            <Text style={styles.title}>{tutorial.title}</Text>
            <Text style={styles.subtitle}>
              Inspired by {artwork.title} by {artwork.artist}
            </Text>
          </View>
          
          <View style={styles.materialsContainer}>
            <Text style={styles.sectionTitle}>Materials You'll Need:</Text>
            {tutorial.materials.map((material, index) => (
              <Text key={index} style={styles.material}>• {material}</Text>
            ))}
          </View>
          
          <View style={styles.stepsContainer}>
            <Text style={styles.sectionTitle}>Step-by-Step Instructions:</Text>
            {tutorial.steps.map((step, index) => (
              <View key={index} style={styles.stepContainer}>
                <Text style={styles.stepNumber}>{index + 1}</Text>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>
          
          <View style={styles.tipContainer}>
            <Text style={styles.tipTitle}>💡 Pro Tip:</Text>
            <Text style={styles.tipText}>
              The hardest part isn't the technique—it's understanding the artist's intention. 
              What were they trying to say? What emotions were they exploring?
            </Text>
          </View>
          
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => router.push("/")}
            >
              <Text style={styles.primaryButtonText}>🏠 Back to Home</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.secondaryButton}
              onPress={() => router.push({ pathname: "/artwork", params: { id: artwork.id } })}
            >
              <Text style={styles.secondaryButtonText}>← Back to Artwork</Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  content: { 
    flex: 1, 
    padding: 30,
    paddingTop: 60
  },
  header: {
    alignItems: 'center',
    marginBottom: 30
  },
  emoji: {
    fontSize: 60,
    marginBottom: 15
  },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    fontStyle: 'italic'
  },
  materialsContainer: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10
  },
  material: {
    fontSize: 16,
    color: '#2c3e50',
    marginBottom: 5,
    lineHeight: 22
  },
  stepsContainer: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  stepContainer: {
    flexDirection: 'row',
    marginBottom: 15,
    alignItems: 'flex-start'
  },
  stepNumber: {
    backgroundColor: '#27ae60',
    color: 'white',
    borderRadius: 15,
    width: 30,
    height: 30,
    textAlign: 'center',
    lineHeight: 30,
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 15,
    marginTop: 2
  },
  stepText: {
    flex: 1,
    fontSize: 16,
    color: '#2c3e50',
    lineHeight: 22
  },
  tipContainer: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)'
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10
  },
  tipText: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    lineHeight: 22
  },
  buttonContainer: {
    gap: 15
  },
  primaryButton: {
    backgroundColor: 'white',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3
  },
  primaryButtonText: {
    color: '#27ae60',
    fontSize: 18,
    fontWeight: 'bold'
  },
  secondaryButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)'
  },
  secondaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600'
  }
});
