import { View, Text, Image, StyleSheet } from 'react-native';

export default function Home() {
  return (
    <View style={styles.container}>

      <View style={styles.card}>

        <Image
  source={require('../../assets/images/perfil.jpeg')}
  style={styles.foto}
/>

        <Text style={styles.nome}>Guilherme Araujo</Text>

        <Text style={styles.profissao}>Criador de Conteúdo</Text>

        <Text style={styles.descricao}>
          Gosto de Tecnologia e Jogos.
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#1e1e1e',
    justifyContent: 'center',
    alignItems: 'center'
  },

  card: {
    backgroundColor: '#ffffff',
    width: 300,
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5
  },

  foto: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15
  },

  nome: {
    fontSize: 22,
    fontWeight: 'bold'
  },

  profissao: {
    fontSize: 16,
    color: 'gray',
    marginBottom: 10
  },

  descricao: {
    fontSize: 14,
    textAlign: 'center'
  }

});