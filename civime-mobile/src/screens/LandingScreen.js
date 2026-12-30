import React, { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Poppins_400Regular,
  Poppins_600SemiBold,
  Poppins_700Bold,
  Poppins_800ExtraBold,
  useFonts,
} from '@expo-google-fonts/poppins';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

const slides = [
  { id: '1', image: require('../../assets/landing-bg.png') },
  { id: '2', image: require('../../assets/landing-slide-2.png') },
  { id: '3', image: require('../../assets/landing-slide-3.png') },
];

const features = [
  { title: 'Connect', subtitle: 'with Expert', icon: 'hard-hat' },
  { title: 'Discover', subtitle: 'Opportunity', icon: 'briefcase' },
  { title: 'Track', subtitle: 'Every Project', icon: 'chart-line' },
  { title: 'Build Smarter', subtitle: 'with AI', icon: 'robot' },
];

function CivimeLogo() {
  return (
    <View style={styles.logoContainer}>
      <Image
        source={require('../../assets/civime-logo.png')}
        style={styles.logoImage}
        resizeMode="contain"
      />
      <Text style={styles.logoText}>CIVIME</Text>
    </View>
  );
}

export default function LandingScreen({ onContinue }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef(null);
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
    Poppins_800ExtraBold,
  });

  if (!fontsLoaded) return <View style={styles.loading} />;

  const handleSkip = () => {
    const lastIndex = slides.length - 1;
    flatListRef.current?.scrollToIndex({ index: lastIndex, animated: true });
    setActiveIndex(lastIndex);
  };

  const renderSlide = ({ item }) => (
    <View style={styles.slide}>
      <View style={styles.background}>
        <Image
          source={item.image}
          style={[StyleSheet.absoluteFill, { width, height }]}
          resizeMode="cover"
        />
        <LinearGradient
          colors={[
            'rgba(7, 25, 42, 0.10)',
            'rgba(7, 25, 42, 0.04)',
            'rgba(0, 0, 0, 0.40)',
            'rgba(0, 0, 0, 0.88)',
          ]}
          locations={[0, 0.35, 0.68, 1]}
          style={StyleSheet.absoluteFill}
        />

        <View style={styles.topSection}>
          <CivimeLogo />
          <TouchableOpacity
            style={styles.skipButton}
            onPress={handleSkip}
            activeOpacity={0.8}
          >
            <Text style={styles.skipText}>Skip</Text>
            <Feather name="arrow-right" size={15} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.heroContent}>
          <Text style={styles.heading}>Build Better,</Text>
          <Text style={styles.highlight}>Together</Text>
          <Text style={styles.description}>
            Connect with skilled civil engineers and trusted customers across India.
          </Text>
        </View>

        <View style={styles.bottomSection}>
          <View style={styles.featureContainer}>
            {features.map((feature, index) => (
              <View key={`${feature.title}-${index}`} style={styles.featureItem}>
                <MaterialCommunityIcons
                  name={feature.icon}
                  size={23}
                  color="#E95B24"
                />
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureSubtitle}>{feature.subtitle}</Text>
              </View>
            ))}
          </View>

          <View style={styles.pagination}>
            {slides.map((slide, index) => (
              <TouchableOpacity
                key={slide.id}
                onPress={() => {
                  flatListRef.current?.scrollToIndex({ index, animated: true });
                  setActiveIndex(index);
                }}
                style={[styles.dot, activeIndex === index && styles.activeDot]}
              />
            ))}
          </View>

          <TouchableOpacity
            style={styles.getStartedButton}
            onPress={onContinue}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={['#FF8A35', '#F4511E']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonGradient}
            >
              <Text style={styles.buttonText}>Get Started</Text>
              <Feather name="arrow-right" size={20} color="#FFFFFF" />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#102A27"
        translucent={Platform.OS === 'android'}
      />
      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event) => {
          setActiveIndex(Math.round(event.nativeEvent.contentOffset.x / width));
        }}
        scrollEventThrottle={16}
        bounces={false}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#102A27' },
  loading: { flex: 1, backgroundColor: '#F7F2E9' },
  slide: { width, height },
  background: { width, height, overflow: 'hidden' },
  topSection: {
    position: 'absolute',
    top: Platform.OS === 'android' ? 28 : 48,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoContainer: { flexDirection: 'row', alignItems: 'center' },
  logoImage: { width: 48, height: 48 },
  logoText: {
    fontSize: 22,
    color: '#102A27',
    fontFamily: 'Poppins_800ExtraBold',
    marginLeft: 7,
  },
  skipButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: 'rgba(255,255,255,0.20)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 25,
  },
  skipText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontFamily: 'Poppins_600SemiBold',
  },
  heroContent: {
    position: 'absolute',
    top: height * 0.18,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
  },
  heading: {
    fontSize: 35,
    color: '#101728',
    fontFamily: 'Poppins_800ExtraBold',
    lineHeight: 42,
  },
  highlight: {
    fontSize: 37,
    color: '#F15A24',
    fontFamily: 'Poppins_800ExtraBold',
    lineHeight: 44,
  },
  description: {
    color: '#101728',
    fontSize: 13,
    lineHeight: 19,
    fontFamily: 'Poppins_600SemiBold',
    marginTop: 10,
    maxWidth: 300,
  },
  bottomSection: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: Platform.OS === 'ios' ? 24 : 16,
    paddingHorizontal: 18,
  },
  featureContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.83)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.7)',
    borderRadius: 20,
    minHeight: 96,
    paddingVertical: 12,
    paddingHorizontal: 4,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  featureItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTitle: {
    fontSize: 9,
    color: '#172D27',
    fontFamily: 'Poppins_700Bold',
    marginTop: 5,
    textAlign: 'center',
  },
  featureSubtitle: {
    fontSize: 8,
    color: '#26342E',
    fontFamily: 'Poppins_400Regular',
    textAlign: 'center',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 14,
    gap: 8,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.55)',
  },
  activeDot: { width: 22, backgroundColor: '#F15A24' },
  getStartedButton: {
    borderRadius: 35,
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#F15A24',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
  },
  buttonGradient: {
    height: 54,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  buttonText: {
    fontSize: 15,
    color: '#FFFFFF',
    fontFamily: 'Poppins_700Bold',
  },
});
