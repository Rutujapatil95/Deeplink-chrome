import React from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, Linking, Alert, StyleSheet } from 'react-native';

const App = () => {

  const openChrome = async () => {
    const url = 'https://www.google.com'; // your desired URL
    const chromeUrl = `googlechrome://navigate?url=${url}`; // deep link to open Chrome

    try {
      // Check if Chrome can be opened
      const supported = await Linking.canOpenURL(chromeUrl);
s
      if (supported) {
        await Linking.openURL(chromeUrl);
      } else {
        // If Chrome is not installed, open in default browser
        await Linking.openURL(url);
        Alert.alert('Info', 'Chrome not installed, opening in default browser.');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to open URL: ' + error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Open Chrome via Deep Link</Text>
      <TouchableOpacity style={styles.button} onPress={openChrome}>
        <Text style={styles.buttonText}>Open Chrome</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 22, marginBottom: 20 },
  button: { backgroundColor: '#4285F4', paddingVertical: 12, paddingHorizontal: 25, borderRadius: 8 },
  buttonText: { color: '#fff', fontSize: 18 },
});

export default App;
