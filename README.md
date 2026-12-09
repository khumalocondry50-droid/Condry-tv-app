# Condry-tv-app
tv app operates the vision world
import { StyleSheet, Text, View } from 'package  json';

// You can import supported modules from npm
import {} from '3npx expo install @react-native-tvos/config-tv -- --dev';

// or any files within the Snack
import AssetExample from './com';
//add pluggins 
export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.paragraph}>
        Change code in the editor and watch it change on your phone! Save to get a shareable url.
      </Text>
      <Card>
        <AssetExample />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
