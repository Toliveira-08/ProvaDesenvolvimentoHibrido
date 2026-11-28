import { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text } from 'react-native';
import { listarProdutos } from '../api';
import { useFavoritos } from '../context/FavoritosContext';

export default function ListaScreen({ navigation }) {
  const [produtos, setProdutos] = useState([]);
  const { favoritos, alternarFavorito } = useFavoritos();
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    listarProdutos()
      .then(setProdutos)
      .catch((e) => {
        console.error(e);
        setErro('Não foi possível carregar os produtos. Verifique sua conexão.');
      })
      .finally(() => setCarregando(false));
  }, []);

  if (carregando) return <Text style={styles.aviso}>Carregando...</Text>;
  if (erro) return <Text style={styles.aviso}>{erro}</Text>;

  return (
    <FlatList
      data={produtos}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <Pressable style={styles.item} onPress={() => navigation.navigate('Detalhe', { produtoId: item.id })}>
          <Text style={styles.titulo}>{item.title}</Text>
          <Text>R$ {item.price}</Text>
          <Pressable onPress={() => alternarFavorito(item.id)}>
            <Text>{favoritos.includes(item.id) ? '★ Favorito' : '☆ Favoritar'}</Text>
          </Pressable>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  aviso: { padding: 16, textAlign: 'center' },
  item: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  titulo: { fontSize: 16, fontWeight: 'bold' },
});
