/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import {
  SafeAreaView, // Ensures content is within the safe area boundaries of a device
  StatusBar,
  StyleSheet,
  Text, // Import the Text component
  useColorScheme,
  View,
} from 'react-native';

// If you were using the NewAppScreen component, you might replace it or modify it.
// For this example, let's create a simpler front page.

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  // const backgroundStyle = {
  //   backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
  //   flex: 1, // Make the view fill the entire screen
  //   justifyContent: 'center', // Center content vertically
  //   alignItems: 'center', // Center content horizontally
  // };

  return (
    <SafeAreaView>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
      />
      <View style={styles.contentContainer}>
        <Text style={styles.titleText}>This is Vivian's app!</Text>
        <Text style={styles.bodyText}>
          Idk this is random text
        </Text>
        <Text style={styles.bodyText}>
          And even more text :)
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    paddingHorizontal: 24, // Add some horizontal padding
    alignItems: 'center', // Center text within this container if it doesn't span full width
  },
  titleText: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 16, // Add some space below the title
    textAlign: 'center', // Center the title text
  },
  bodyText: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: '400',
    textAlign: 'center', // Center the body text
  },
});

export default App;
