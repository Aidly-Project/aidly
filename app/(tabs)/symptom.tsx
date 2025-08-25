  import React, { useState, useRef } from 'react';
  import { View, Text, StyleSheet, TouchableOpacity, Alert, Platform } from 'react-native';
  import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
  import { useTheme } from '@/contexts/ThemeContext';
  import { Camera, RotateCcw, X, Check, ArrowLeft } from 'lucide-react-native';
  import { Button } from '@/components/ui/Button';
  import * as Haptics from 'expo-haptics';

  export default function SymptomAnalysis() {
    const { colors } = useTheme();
    const [permission, requestPermission] = useCameraPermissions();
    const [facing, setFacing] = useState<CameraType>('back');
    const [showCamera, setShowCamera] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const cameraRef = useRef<CameraView>(null);

    const requestCameraPermission = async () => {
      const { granted } = await requestPermission();
      if (granted) {
        setShowCamera(true);
      } else {
        Alert.alert(
          'Camera Permission Required',
          'Please enable camera access to use symptom analysis.',
          [{ text: 'OK' }]
        );
      }
    };

    const takePicture = async () => {
      if (cameraRef.current) {
        try {
          if (Platform.OS !== 'web') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
          }
          
          setIsAnalyzing(true);
          
          // Simulate analysis process
          setTimeout(() => {
            setIsAnalyzing(false);
            setShowCamera(false);
            Alert.alert(
              'Analysis Complete',
              'Based on the image analysis, here are some observations. Please consult with a healthcare professional for accurate diagnosis.',
              [{ text: 'OK' }]
            );
          }, 3000);
        } catch (error) {
          console.error('Error taking picture:', error);
          setIsAnalyzing(false);
        }
      }
    };

    const toggleCameraFacing = () => {
      setFacing(current => (current === 'back' ? 'front' : 'back'));
    };

    if (!permission) {
      return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
          <Text style={[styles.loadingText, { color: colors.text }]}>
            Loading camera...
          </Text>
        </View>
      );
    }

    if (showCamera) {
      return (
        <View style={styles.cameraContainer}>
          <CameraView
            ref={cameraRef}
            style={styles.camera}
            facing={facing}
          >
            <View style={styles.cameraOverlay}>
              <View style={styles.topControls}>
                <TouchableOpacity
                  style={[styles.controlButton, { backgroundColor: colors.card }]}
                  onPress={() => setShowCamera(false)}
                >
                  <X size={20} color={colors.text} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.controlButton, { backgroundColor: colors.card }]}
                  onPress={toggleCameraFacing}
                >
                  <RotateCcw size={20} color={colors.text} />
                </TouchableOpacity>
              </View>

              <View style={styles.scanningFrame}>
                <View style={[styles.corner, styles.topLeft, { borderColor: colors.accent }]} />
                <View style={[styles.corner, styles.topRight, { borderColor: colors.accent }]} />
                <View style={[styles.corner, styles.bottomLeft, { borderColor: colors.accent }]} />
                <View style={[styles.corner, styles.bottomRight, { borderColor: colors.accent }]} />
                
                {isAnalyzing && (
                  <View style={styles.analyzingOverlay}>
                    <Text style={[styles.analyzingText, { color: colors.accent }]}>
                      Analyzing...
                    </Text>
                  </View>
                )}
              </View>

              <View style={styles.bottomControls}>
                <Text style={[styles.instructionText, { color: colors.text }]}>
                  Position the area of concern within the frame
                </Text>
                
                <TouchableOpacity
                  style={[styles.captureButton, { backgroundColor: colors.accent }]}
                  onPress={takePicture}
                  disabled={isAnalyzing}
                >
                  <Camera size={24} color="#ffffff" />
                </TouchableOpacity>
              </View>
            </View>
          </CameraView>
        </View>
      );
    }

    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.accent }]}>Symptom Analysis</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.infoContainer}>
            <Text style={[styles.subtitle, { color: colors.text }]}>
              AI-Powered Visual Health Assessment
            </Text>
            <Text style={[styles.description, { color: colors.textMuted }]}>
              Take a photo of the symptom area for AI analysis. Our advanced computer vision technology can help identify potential health concerns.
            </Text>
          </View>

          <View style={styles.featuresList}>
            <View style={styles.feature}>
              <Check size={20} color={colors.accent} />
              <Text style={[styles.featureText, { color: colors.text }]}>
                Instant analysis results
              </Text>
            </View>
            <View style={styles.feature}>
              <Check size={20} color={colors.accent} />
              <Text style={[styles.featureText, { color: colors.text }]}>
                Privacy-focused processing
              </Text>
            </View>
            <View style={styles.feature}>
              <Check size={20} color={colors.accent} />
              <Text style={[styles.featureText, { color: colors.text }]}>
                Professional recommendations
              </Text>
            </View>
          </View>

          <View style={styles.disclaimer}>
            <Text style={[styles.disclaimerText, { color: colors.textMuted }]}>
              This tool is for informational purposes only and should not replace professional medical advice.
            </Text>
          </View>

          <Button
            title="Start Camera Analysis"
            onPress={requestCameraPermission}
            size="large"
            style={styles.startButton}
          />
        </View>
      </View>
    );
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    header: {
      paddingHorizontal: 24,
      paddingTop: 60,
      paddingBottom: 20,
      alignItems: 'center',
    },
    title: {
      fontSize: 32,
      fontWeight: 'bold',
      fontFamily: 'Inter-Bold',
    },
    content: {
      flex: 1,
      paddingHorizontal: 24,
      justifyContent: 'center',
    },
    infoContainer: {
      marginBottom: 32,
    },
    subtitle: {
      fontSize: 24,
      fontWeight: '600',
      fontFamily: 'Inter-Medium',
      marginBottom: 16,
      textAlign: 'center',
    },
    description: {
      fontSize: 16,
      fontFamily: 'Inter-Regular',
      lineHeight: 24,
      textAlign: 'center',
    },
    featuresList: {
      marginBottom: 32,
      gap: 12,
    },
    feature: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    featureText: {
      fontSize: 16,
      fontFamily: 'Inter-Regular',
    },
    disclaimer: {
      marginBottom: 32,
      padding: 16,
      borderRadius: 8,
      backgroundColor: 'rgba(255, 51, 51, 0.1)',
    },
    disclaimerText: {
      fontSize: 12,
      fontFamily: 'Inter-Regular',
      textAlign: 'center',
      lineHeight: 18,
    },
    startButton: {
      width: '100%',
    },
    cameraContainer: {
      flex: 1,
    },
    camera: {
      flex: 1,
    },
    cameraOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.3)',
    },
    topControls: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 24,
      paddingTop: 60,
      paddingBottom: 20,
    },
    controlButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    scanningFrame: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
    },
    corner: {
      position: 'absolute',
      width: 30,
      height: 30,
      borderWidth: 3,
    },
    topLeft: {
      top: '25%',
      left: '25%',
      borderBottomWidth: 0,
      borderRightWidth: 0,
    },
    topRight: {
      top: '25%',
      right: '25%',
      borderBottomWidth: 0,
      borderLeftWidth: 0,
    },
    bottomLeft: {
      bottom: '25%',
      left: '25%',
      borderTopWidth: 0,
      borderRightWidth: 0,
    },
    bottomRight: {
      bottom: '25%',
      right: '25%',
      borderTopWidth: 0,
      borderLeftWidth: 0,
    },
    analyzingOverlay: {
      position: 'absolute',
      alignItems: 'center',
      justifyContent: 'center',
    },
    analyzingText: {
      fontSize: 18,
      fontWeight: '600',
      fontFamily: 'Inter-Medium',
    },
    bottomControls: {
      alignItems: 'center',
      paddingHorizontal: 24,
      paddingBottom: 50,
    },
    instructionText: {
      fontSize: 16,
      fontFamily: 'Inter-Regular',
      textAlign: 'center',
      marginBottom: 24,
    },
    captureButton: {
      width: 70,
      height: 70,
      borderRadius: 35,
      alignItems: 'center',
      justifyContent: 'center',
    },
    loadingText: {
      fontSize: 16,
      fontFamily: 'Inter-Regular',
      textAlign: 'center',
    },
  });