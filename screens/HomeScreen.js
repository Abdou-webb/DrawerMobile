import { View, Text, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Accueil</Text>
        <Text style={styles.subtitle}>Bienvenue sur l écran d accueil</Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.description}>
          Ceci est l ecran d accueil de votre application avec navigation par tiroir.
        </Text>
        <View style={styles.buttonContainer}>
          <Button
            title="Aller au Profil"
            onPress={() => navigation.navigate('Profile')}
            color="#007AFF"
          />
        </View>
        <View style={styles.buttonContainer}>
          <Button
            title="Aller aux Paramètres"
            onPress={() => navigation.navigate('Settings')}
            color="#34C759"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    paddingTop: 40,
    paddingBottom: 30,
    paddingHorizontal: 20,
    backgroundColor: '#007AFF',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#E8E8E8',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'flex-start',
  },
  description: {
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
    marginBottom: 30,
    textAlign: 'center',
  },
  buttonContainer: {
    marginVertical: 10,
    borderRadius: 8,
    overflow: 'hidden',
  },
});
