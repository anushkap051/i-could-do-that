import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import artworks from '../data/artworks.json';

export default function ResultScreen() {
  const router = useRouter();
  const { id, choice } = useLocalSearchParams();
  const artwork = artworks.find(a => a.id == id) || artworks[0];
  const isYes = choice === 'yes';

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={isYes ? ['#27ae60', '#2ecc71'] : ['#e74c3c', '#c0392b']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.emoji}>{isYes ? '🤔' : '🎯'}</Text>
            <Text style={styles.title}>
              {isYes ? 'Think Again!' : 'You\'re Right!'}
            </Text>
            <Text style={styles.subtitle}>
              {artwork.title} by {artwork.artist}
            </Text>
          </View>
          
              <View style={styles.responseContainer}>
                <Text style={styles.response}>
                  {isYes ? artwork.yesResponse : artwork.noResponse}
                </Text>
                
                <View style={styles.percentageContainer}>
                  <Text style={styles.percentageTitle}>How others voted:</Text>
                  <View style={styles.percentageBar}>
                    <View style={[styles.percentageFill, { 
                      width: `${artwork.yesPercentage}%`,
                      backgroundColor: '#27ae60'
                    }]} />
                    <View style={[styles.percentageFill, { 
                      width: `${artwork.noPercentage}%`,
                      backgroundColor: '#e74c3c'
                    }]} />
                  </View>
                  <View style={styles.percentageLabels}>
                    <Text style={styles.percentageLabel}>
                      ✅ {artwork.yesPercentage}% said "I could do that"
                    </Text>
                    <Text style={styles.percentageLabel}>
                      ❌ {artwork.noPercentage}% said "No way"
                    </Text>
                  </View>
                </View>
              </View>
          
          {isYes && (
            <View style={styles.tutorialContainer}>
              <Text style={styles.tutorialTitle}>Want to try it?</Text>
              <Text style={styles.tutorialText}>
                Get step-by-step instructions to create your own version!
              </Text>
              <TouchableOpacity 
                style={styles.tutorialButton}
                onPress={() => router.push({ pathname: "/tutorial", params: { id: artwork.id } })}
              >
                <Text style={styles.tutorialButtonText}>📚 Show me how</Text>
              </TouchableOpacity>
            </View>
          )}
          
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => {
                // Get a random artwork that's different from the current one
                const otherArtworks = artworks.filter(a => a.id !== artwork.id);
                const randomIndex = Math.floor(Math.random() * otherArtworks.length);
                const next = otherArtworks[randomIndex];
                router.push({ pathname: "/artwork", params: { id: next.id } });
              }}
            >
              <Text style={styles.primaryButtonText}>Try Another Artwork</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.secondaryButton}
              onPress={() => router.push("/")}
            >
              <Text style={styles.secondaryButtonText}>🏠 Back to Home</Text>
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
    alignItems: 'center', 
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
    fontSize: 32, 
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
    textAlign: 'center',
    fontStyle: 'italic'
  },
  responseContainer: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 20,
    padding: 25,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5
  },
  response: { 
    fontSize: 18, 
    textAlign: 'center', 
    lineHeight: 26,
    color: '#2c3e50',
    marginBottom: 20
  },
  percentageContainer: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)'
  },
  percentageTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 15
  },
  percentageBar: {
    flexDirection: 'row',
    height: 20,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 15
  },
  percentageFill: {
    height: '100%'
  },
  percentageLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  percentageLabel: {
    fontSize: 14,
    color: '#2c3e50',
    fontWeight: '600'
  },
  tutorialContainer: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)'
  },
  tutorialTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8
  },
  tutorialText: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginBottom: 15,
    lineHeight: 22
  },
  tutorialButton: {
    backgroundColor: 'white',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 20
  },
  tutorialButtonText: {
    color: '#27ae60',
    fontSize: 16,
    fontWeight: 'bold'
  },
  buttonContainer: {
    width: '100%',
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
    color: '#2c3e50',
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
