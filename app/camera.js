import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CameraScreen() {
  const router = useRouter();

  const simulatePhotoCapture = () => {
    console.log('Photo capture button clicked!');
    // Show photo captured message
    Alert.alert(
      '📸 Photo Captured!', 
      'Analyzing artwork...',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Continue', onPress: () => {
          // Show analysis results after delay
          setTimeout(() => {
            Alert.alert(
              '🎨 Artwork Identified!', 
              'We found: "Composition II in Red, Blue, and Yellow" by Piet Mondrian\n\nLet\'s see if you could create this yourself!',
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Start Challenge', onPress: () => {
                  router.push({ pathname: "/artwork", params: { id: "1" } });
                }}
              ]
            );
          }, 1500);
        }}
      ]
    );
  };

  const simulateGalleryUpload = () => {
    // Show photo selected message
    Alert.alert(
      '📸 Photo Selected!', 
      'Analyzing artwork...',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Continue', onPress: () => {
          // Show analysis results after delay
          setTimeout(() => {
            Alert.alert(
              '🎨 Artwork Identified!', 
              'We found: "Number 1, 1950 (Lavender Mist)" by Jackson Pollock\n\nLet\'s see if you could create this yourself!',
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Start Challenge', onPress: () => {
                  router.push({ pathname: "/artwork", params: { id: "4" } });
                }}
              ]
            );
          }, 1500);
        }}
      ]
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <Text style={styles.title}>📷 Museum Scanner</Text>
          <Text style={styles.subtitle}>Scan any artwork to start the challenge</Text>
          
          <View style={styles.cameraPlaceholder}>
            <Text style={styles.cameraText}>🏛️ Museum Mode</Text>
            <Text style={styles.cameraSubtext}>
              Point your camera at any artwork in the museum
            </Text>
          </View>
          
          <TouchableOpacity 
            style={styles.scanButton}
            onPress={simulatePhotoCapture}
          >
            <Text style={styles.scanButtonText}>📸 Scan Artwork</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.galleryButton}
            onPress={simulateGalleryUpload}
          >
            <Text style={styles.galleryButtonText}>🖼️ Upload Photo</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.push("/")}
          >
            <Text style={styles.backButtonText}>← Back to Home</Text>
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
    alignItems: 'center', 
    justifyContent: 'center',
    padding: 30 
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
    marginBottom: 40
  },
  cameraPlaceholder: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    padding: 40,
    marginBottom: 30,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
    borderStyle: 'dashed'
  },
  cameraText: {
    fontSize: 24,
    color: 'white',
    marginBottom: 10
  },
  cameraSubtext: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center'
  },
  scanButton: {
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
  scanButtonText: {
    color: '#667eea',
    fontSize: 18,
    fontWeight: 'bold'
  },
  galleryButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)'
  },
  galleryButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold'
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