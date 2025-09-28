import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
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

const { width } = Dimensions.get('window');

export default function GalleryScreen() {
  const router = useRouter();
  const [loadingStates, setLoadingStates] = useState({});
  const [errorStates, setErrorStates] = useState({});

  const handleImageLoad = (artworkId) => {
    setLoadingStates(prev => ({ ...prev, [artworkId]: false }));
    setErrorStates(prev => ({ ...prev, [artworkId]: false }));
  };

  const handleImageError = (artworkId) => {
    setLoadingStates(prev => ({ ...prev, [artworkId]: false }));
    setErrorStates(prev => ({ ...prev, [artworkId]: true }));
  };

  const selectArtwork = (artwork) => {
    router.push({ pathname: "/artwork", params: { id: artwork.id } });
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <Text style={styles.title}>🖼️ Art Gallery</Text>
          <Text style={styles.subtitle}>Choose an artwork to challenge yourself</Text>
          
          <View style={styles.galleryGrid}>
            {artworks.map((artwork) => (
              <TouchableOpacity
                key={artwork.id}
                style={styles.artworkCard}
                onPress={() => selectArtwork(artwork)}
              >
                <View style={styles.imageContainer}>
                  {loadingStates[artwork.id] && (
                    <View style={styles.loadingContainer}>
                      <ActivityIndicator size="small" color="#667eea" />
                    </View>
                  )}
                  {errorStates[artwork.id] && (
                    <View style={[styles.artworkPlaceholder, { backgroundColor: artworkColors[artwork.imageUrl] }]}>
                      <Text style={styles.placeholderText}>🎨</Text>
                    </View>
                  )}
                  <Image
                    source={{ uri: artworkImages[artwork.imageUrl] }}
                    style={[styles.artworkImage, { opacity: loadingStates[artwork.id] ? 0 : 1 }]}
                    resizeMode="cover"
                    onLoad={() => handleImageLoad(artwork.id)}
                    onError={() => handleImageError(artwork.id)}
                  />
                </View>
                <View style={styles.artworkInfo}>
                  <Text style={styles.artworkTitle}>{artwork.title}</Text>
                  <Text style={styles.artworkArtist}>by {artwork.artist}</Text>
                </View>
              </TouchableOpacity>
            ))}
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
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginBottom: 30
  },
  galleryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 30
  },
  artworkCard: {
    width: (width - 60) / 2,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5
  },
  imageContainer: {
    height: 120,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    overflow: 'hidden',
    position: 'relative'
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa'
  },
  artworkImage: {
    width: '100%',
    height: '100%'
  },
  artworkPlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  placeholderText: {
    fontSize: 24
  },
  artworkInfo: {
    padding: 15
  },
  artworkTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
    textAlign: 'center'
  },
  artworkArtist: {
    fontSize: 12,
    color: '#7f8c8d',
    fontStyle: 'italic',
    textAlign: 'center'
  },
  backButton: {
    paddingVertical: 12,
    paddingHorizontal: 20
  },
  backButtonText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 16
  }
});
