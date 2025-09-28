import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import artworks from '../data/artworks.json';

// Simple, reliable artwork image URLs
const artworkImages = {
  'artwork-1': 'https://picsum.photos/400/400?random=1', // Mondrian placeholder
  'artwork-2': 'https://picsum.photos/400/400?random=2', // Black Square placeholder  
  'artwork-3': 'https://picsum.photos/400/400?random=3', // Warhol placeholder
  'artwork-4': 'https://picsum.photos/400/400?random=4', // Pollock placeholder
  'artwork-5': 'https://picsum.photos/400/400?random=5', // Hirst placeholder
};

// Fallback colors for when images fail to load
const artworkColors = {
  'artwork-1': '#ff0000', // Mondrian - Red
  'artwork-2': '#000000', // Black Square - Black
  'artwork-3': '#ff6b6b', // Warhol - Pink
  'artwork-4': '#8e44ad', // Pollock - Purple
  'artwork-5': '#2c3e50', // Hirst - Dark Blue
};

const { width, height } = Dimensions.get('window');

export default function ArtworkScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const artwork = artworks.find(a => a.id == id) || artworks[0];
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#f8f9fa', '#e9ecef']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>{artwork.title}</Text>
            <Text style={styles.artist}>by {artwork.artist}</Text>
          </View>
          
          <View style={styles.imageContainer}>
            {imageLoading && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#667eea" />
                <Text style={styles.loadingText}>Loading artwork...</Text>
              </View>
            )}
            {imageError && (
              <View style={[styles.artworkPlaceholder, { backgroundColor: artworkColors[artwork.imageUrl] }]}>
                <Text style={styles.artworkPlaceholderText}>{artwork.title}</Text>
                <Text style={styles.artworkPlaceholderSubtext}>by {artwork.artist}</Text>
              </View>
            )}
            <Image
              source={{ uri: artworkImages[artwork.imageUrl] }}
              style={[styles.artworkImage, { opacity: imageLoading ? 0 : 1 }]}
              resizeMode="contain"
              onLoad={() => {
                setImageLoading(false);
                setImageError(false);
              }}
              onError={() => {
                console.log('Image failed to load:', artwork.imageUrl);
                setImageLoading(false);
                setImageError(true);
              }}
            />
          </View>
          
          <View style={styles.questionContainer}>
            <Text style={styles.question}>Could you create this?</Text>
            <Text style={styles.subQuestion}>Be honest with yourself...</Text>
          </View>
          
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.yesButton]}
              onPress={() =>
                router.push({ pathname: "/result", params: { id: artwork.id, choice: "yes" } })
              }
            >
              <Text style={styles.yesButtonText}>✅ I could do that</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.button, styles.noButton]}
              onPress={() =>
                router.push({ pathname: "/result", params: { id: artwork.id, choice: "no" } })
              }
            >
              <Text style={styles.noButtonText}>❌ No way</Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.push("/")}
          >
            <Text style={styles.backButtonText}>← Back to Home</Text>
          </TouchableOpacity>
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
    padding: 20,
    paddingTop: 60
  },
  header: {
    alignItems: 'center',
    marginBottom: 30
  },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2c3e50',
    marginBottom: 8
  },
  artist: { 
    fontSize: 18, 
    color: '#7f8c8d',
    fontStyle: 'italic'
  },
  imageContainer: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5
  },
  loadingContainer: {
    width: width * 0.7,
    height: width * 0.7,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 15
  },
  loadingText: {
    marginTop: 10,
    color: '#667eea',
    fontSize: 16
  },
  artworkImage: {
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: 15
  },
  artworkPlaceholder: {
    width: width * 0.7,
    height: width * 0.7,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5
  },
  artworkPlaceholderText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2
  },
  artworkPlaceholderSubtext: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    fontStyle: 'italic',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2
  },
  questionContainer: {
    alignItems: 'center',
    marginBottom: 30
  },
  question: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 8
  },
  subQuestion: {
    fontSize: 16,
    color: '#7f8c8d',
    fontStyle: 'italic'
  },
  buttonContainer: {
    width: '100%',
    gap: 15,
    marginBottom: 30
  },
  button: {
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  yesButton: {
    backgroundColor: '#27ae60'
  },
  noButton: {
    backgroundColor: '#e74c3c'
  },
  yesButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold'
  },
  noButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold'
  },
  backButton: {
    paddingVertical: 12,
    paddingHorizontal: 20
  },
  backButtonText: {
    color: '#7f8c8d',
    fontSize: 16
  }
});
