import React, { useState } from 'react';

import Entypo from '@expo/vector-icons/Entypo';
import Feather from '@expo/vector-icons/Feather';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

export default function App() {
  const [seguindo, setSeguindo] = useState(false);
  const [seguidores, setSeguidores] = useState(614);

  function alternarSeguir() {
    setSeguindo(!seguindo);

    setSeguidores((atual) =>
      seguindo ? atual - 1 : atual + 1
    );
  }

  return (
    <ScrollView>
      <View style={styles.container}>

        {/* NAVBAR */}
        <View style={styles.navbar}>
          <TouchableOpacity>
            <Feather name="arrow-left" size={20} color="black" />
          </TouchableOpacity>

          <View style={styles.titulo}>
            <Text style={styles.titlePerfil}>
              CarlosEduardo
            </Text>
            <MaterialIcons
              name="verified"
              size={14}
              color="#44AEF2"
            />
          </View>

          <TouchableOpacity>
            <Entypo
              name="dots-three-vertical"
              size={16}
              color="black"
            />
          </TouchableOpacity>
        </View>

        {/* INFORMACOES DO PERFIL */}
        <View style={styles.informacoes}>
          <View style={styles.bordadafoto}>
            <TouchableOpacity>
              <Image
                source={require('./assets/fotoperfil.jpeg')}
                style={styles.fotoPrincipal}
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.estatistica}>
            <Text style={styles.publicacoes}>
              12
              {'\n'}
              <Text style={styles.descricao}>
                Publicações
              </Text>
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.estatistica}>
            <Text style={styles.publicacoes}>
              {seguidores}
              {'\n'}
              <Text style={styles.descricao}>
                Seguidores
              </Text>
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.estatistica}>
            <Text style={styles.publicacoes}>
              67
              {'\n'}
              <Text style={styles.descricao}>
                Seguindo
              </Text>
            </Text>
          </TouchableOpacity>
        </View>

        {/* BIOGRAFIA */}
        <View style={styles.hobbies}>
          <Text style={styles.nome}>Cadu Valeriano</Text>
          <Text style={styles.nom}>I'm 16 years old 🤘</Text>
          <Text style={styles.nom}>Studying... 🤓</Text>
          <Text style={styles.nom}>Studying... 🤓</Text>
          <Text style={styles.nom}>01</Text>
        </View>

        {/* BOTOES */}
        <View style={styles.botoes}>
          <TouchableOpacity
            style={[
              styles.buttonseguir,
              seguindo && styles.buttonseguindo,
            ]}
            onPress={alternarSeguir}
          >
            <Text
              style={[
                styles.textoseguir,
                seguindo && styles.textoseguindo,
              ]}
            >
              {seguindo ? 'Seguindo' : 'Seguir'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttons}>
            <Text style={styles.texto}>Mensagem</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttons}>
            <Text style={styles.texto}>Contato</Text>
          </TouchableOpacity>
        </View>

        {/* DESTAQUES */}
        <View style={styles.storys}>
          <View style={styles.imagens}>
            <TouchableOpacity>
              <Image
                source={require('./assets/Viagem.jpeg')}
                style={styles.fotostory}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.imagens}>
            <TouchableOpacity>
              <Image
                source={require('./assets/eu1.jpeg')}
                style={styles.fotostory}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.imagens}>
            <TouchableOpacity>
              <Image
                source={require('./assets/volei.jpg')}
                style={styles.fotostory}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.imagens}>
            <TouchableOpacity>
              <Image
                source={require('./assets/imagem_Teste.jpg')}
                style={styles.fotostory}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* PUBLICACOES */}
        <View style={styles.fotos}>
          <View style={styles.postagens}>
            <Image
              source={require('./assets/meusgatos1.jpeg')}
              style={styles.posts}
            />
          </View>

          <View style={styles.postagens}>
            <Image
              source={require('./assets/Meugatos2.jpeg')}
              style={styles.posts}
            />
          </View>

          <View style={styles.postagens}>
            <Image
              source={require('./assets/meusgatos3.jpeg')}
              style={styles.posts}
            />
          </View>
        </View>

        <View style={styles.fotos}>
          <View style={styles.postagens}>
            <Image
              source={require('./assets/meusgatos5.jpeg')}
              style={styles.posts}
            />
          </View>

          <View style={styles.postagens}>
            <Image
              source={require('./assets/euvolei.jpeg')}
              style={styles.posts}
            />
          </View>

          <View style={styles.postagens}>
            <Image
              source={require('./assets/eu2.jpeg')}
              style={styles.posts}
            />
          </View>
        </View>

        <View style={styles.fotos}>
          <View style={styles.postagens}>
            <Image
              source={require('./assets/eu3.jpeg')}
              style={styles.posts}
            />
          </View>

          <View style={styles.postagens}>
            <Image
              source={require('./assets/meusgatos8.jpeg')}
              style={styles.posts}
            />
          </View>

          <View style={styles.postagens}>
            <Image
              source={require('./assets/minhagata9.jpeg')}
              style={styles.posts}
            />
          </View>
        </View>

        <View style={styles.fotos}>
          <View style={styles.postagens}>
            <Image
              source={require('./assets/praia.jpeg')}
              style={styles.posts}
            />
          </View>

          <View style={styles.postagens}>
            <Image
              source={require('./assets/marvelTomandoSol.jpeg')}
              style={styles.posts}
            />
          </View>

          <View style={styles.postagens}>
            <Image
              source={require('./assets/testedeedicao.jpeg')}
              style={styles.posts}
            />
          </View>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  navbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    margin: 15,
  },

  titulo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  titlePerfil: {
    textAlign: 'center',
    fontWeight: 'bold',
  },

  fotoPrincipal: {
    width: 90,
    height: 90,
    borderRadius: 100,
  },

  bordadafoto: {
    borderColor: '#dd2a7b',
    padding: 2,
    borderRadius: 100,
    borderWidth: 2,
  },

  informacoes: {
    margin: 20,
    flexDirection: 'row',
    gap: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 0,
  },

  estatistica: {
    alignItems: 'center',
  },

  publicacoes: {
    fontWeight: '700',
    textAlign: 'center',
  },

  descricao: {
    fontWeight: '400',
    fontSize: 12,
  },

  hobbies: {
    marginTop: 10,
    marginLeft: 20,
    marginBottom: 30,
  },

  nome: {
    fontSize: 14,
    fontWeight: '600',
  },

  nom: {
    fontWeight: '600',
    fontSize: 13,
  },

  botoes: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
    marginBottom: 15,
  },

  buttonseguir: {
    height: 35,
    flex: 1,
    maxWidth: 120,
    backgroundColor: '#44AEF2',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonseguindo: {
    backgroundColor: '#efefef',
    borderWidth: 1,
    borderColor: '#ccc',
  },

  buttons: {
    borderColor: 'gray',
    borderWidth: 1,
    height: 35,
    flex: 1,
    maxWidth: 120,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  texto: {
    textAlign: 'center',
    fontWeight: '500',
  },

  textoseguir: {
    textAlign: 'center',
    fontWeight: '500',
    color: 'white',
  },

  textoseguindo: {
    color: 'black',
  },

  storys: {
    flexDirection: 'row',
    gap: 20,
    justifyContent: 'center',
    marginBottom: 15,
  },

  imagens: {
    borderColor: 'gray',
    padding: 2,
    borderRadius: 100,
    borderWidth: 1,
  },

  fotostory: {
    width: 60,
    height: 60,
    borderRadius: 100,
  },

  fotos: {
    flexDirection: 'row',
  },

  postagens: {
    flex: 1,
  },

  posts: {
    width: '100%',
    height: 160,
    marginBottom: 1,
    borderWidth: 0.5,
    borderColor: '#fff',
  },
});