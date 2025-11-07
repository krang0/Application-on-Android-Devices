import 'react-native-gesture-handler';
import React from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfileCard from './Components/ProfileCard';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.inner}>
          <ProfileCard
            name="Fatih Terim"
            role="Coach"
            imageSource={require('./assets/fatih.jpg')}
          />
          <ProfileCard
            name="Arda Turan"
            role="Captain"
            imageSource={require('./assets/arda.webp')}
          />
          <ProfileCard
            name="Volkan Demirel"
            role="Goal Keeper"
            imageSource={require('./assets/volkan.jpg')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5' },
  scroll: { padding: 20 },
  inner: { paddingBottom: 40 },
});
