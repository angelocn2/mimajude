import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  TextInput,
  Image,
  ActivityIndicator
} from 'react-native';
import { db, auth } from './src/lib/firebase';
import { collection, query, orderBy, onSnapshot, addDoc, doc, updateDoc, getDoc } from 'firebase/firestore';
import { onAuthStateChanged, signInAnonymously } from 'firebase/auth';

interface Ajuda {
  id: string;
  titulo: string;
  mensagem: { texto: string };
  usuario: { nome: string; imagem: string | null };
  abracos: number;
  concluido: boolean;
}

export default function App() {
  const [posts, setPosts] = useState<Ajuda[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [newHelp, setNewHelp] = useState('');

  useEffect(() => {
    // Auth Listener
    const unsubAuth = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });

    // Posts Listener
    const q = query(collection(db, 'ajudas'), orderBy('data', 'desc'));
    const unsubPosts = onSnapshot(q, (snapshot) => {
      const fetched = snapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
      })) as Ajuda[];
      setPosts(fetched);
      setLoading(false);
    });

    return () => {
      unsubAuth();
      unsubPosts();
    };
  }, []);

  const handleCreateHelp = async () => {
    if (!newHelp.trim()) return;
    try {
      if (!user) {
        // Simple anonymous login for demo if not logged in
        await signInAnonymously(auth);
      }
      await addDoc(collection(db, 'ajudas'), {
        titulo: 'Nova Solicitação',
        data: new Date().toISOString(),
        mensagem: { texto: newHelp },
        ajudinhas: [],
        abracos: 0,
        bocejos: 0,
        concluido: false,
        usuario: {
          id: user?.uid || 'anon',
          nome: user?.displayName || 'Anônimo',
          imagem: user?.photoURL || null
        }
      });
      setNewHelp('');
    } catch (e) {
      console.error(e);
    }
  };

  const embracePost = async (id: string) => {
    const postRef = doc(db, 'ajudas', id);
    const snap = await getDoc(postRef);
    if (snap.exists()) {
      await updateDoc(postRef, { abracos: (snap.data().abracos || 0) + 1 });
    }
  };

  const renderItem = ({ item }: { item: Ajuda }) => (
    <View style={[styles.card, item.concluido && styles.concludedCard]}>
      <View style={styles.cardHeader}>
        <Image
          source={{ uri: item.usuario.imagem || 'https://i.pravatar.cc/100' }}
          style={styles.avatar}
        />
        <Text style={styles.author}>{item.usuario.nome}</Text>
      </View>
      <Text style={styles.title}>{item.titulo}</Text>
      <Text style={styles.message}>{item.mensagem.texto}</Text>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn} onPress={() => embracePost(item.id)}>
          <Text>🫂 Abraçar {item.abracos}</Text>
        </TouchableOpacity>
        {item.concluido && <Text style={styles.concludedBadge}>CONCLUÍDO</Text>}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.logo}>"Mim" Ajude Mobile</Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Como podemos te ajudar hoje?"
          value={newHelp}
          onChangeText={setNewHelp}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={handleCreateHelp}>
          <Text style={styles.sendBtnText}>Pedir</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#4f46e5" style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<Text style={styles.empty}>Nenhuma ajuda solicitada ainda.</Text>}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  logo: {
    fontSize: 24,
    fontWeight: '900',
    color: '#4f46e5',
  },
  inputContainer: {
    padding: 15,
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  sendBtn: {
    backgroundColor: '#4f46e5',
    borderRadius: 12,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  sendBtnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  list: {
    padding: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  concludedCard: {
    opacity: 0.7,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  author: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 5,
  },
  message: {
    fontSize: 16,
    color: '#475569',
    lineHeight: 22,
    marginBottom: 15,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 10,
  },
  actionBtn: {
    backgroundColor: '#f1f5f9',
    padding: 8,
    borderRadius: 8,
  },
  concludedBadge: {
    color: '#10b981',
    fontWeight: 'bold',
    fontSize: 12,
  },
  empty: {
    textAlign: 'center',
    marginTop: 50,
    color: '#64748b',
  }
});
