"use client";

import { useState, useCallback, useEffect } from 'react';
import { Usuario, Ajuda, Ajudinha } from '@/types';
import { MOCK_POSTS } from '@/types/mocks';
import {
    collection,
    addDoc,
    onSnapshot,
    query,
    orderBy,
    updateDoc,
    doc,
    deleteDoc,
    arrayUnion,
    arrayRemove,
    setDoc,
    getDoc
} from 'firebase/firestore';
import { db } from './firebase';
import { useAuth } from './AuthContext';

export function useMimAjude() {
    const { user } = useAuth();
    const [currentUser, setCurrentUser] = useState<Usuario | null>(null);
    const [posts, setPosts] = useState<Ajuda[]>(MOCK_POSTS); // Start with mocks
    const [loading, setLoading] = useState(true);

    // Sync User Data with Firestore
    useEffect(() => {
        if (!user) {
            setCurrentUser(null);
            return;
        }

        const userRef = doc(db, 'usuarios', user.uid);

        const syncUser = async () => {
            try {
                const docSnap = await getDoc(userRef);
                if (docSnap.exists()) {
                    setCurrentUser(docSnap.data() as Usuario);
                } else {
                    const newUser: Usuario = {
                        id: user.uid,
                        nome: user.displayName || 'Novo Usuário',
                        dataNascimento: '',
                        ajudAmigos: [],
                        status: 'Ativo',
                        imagem: user.photoURL,
                        ajudaFrase: 'Olá! Estou no Mim Ajude.',
                        authId: user.uid
                    };
                    await setDoc(userRef, newUser);
                    setCurrentUser(newUser);
                }
            } catch (e) {
                console.warn("Firebase not configured or error. Using mock user for demo.");
            }
        };

        syncUser();

        const unsub = onSnapshot(userRef, (snap) => {
            if (snap.exists()) setCurrentUser(snap.data() as Usuario);
        }, (err) => console.warn("Firestore snapshot error:", err));

        return () => unsub();
    }, [user]);

    // Sync Posts from Firestore and Merge with Mocks
    useEffect(() => {
        try {
            const q = query(collection(db, 'ajudas'), orderBy('data', 'desc'));
            const unsub = onSnapshot(q, (snapshot) => {
                const fetchedPosts = snapshot.docs.map(doc => ({
                    ...doc.data(),
                    id: doc.id
                })) as Ajuda[];

                // Combine fetched posts with mocks (ensuring no duplicates if mocks are ever saved to DB)
                const combined = [...fetchedPosts, ...MOCK_POSTS.filter(m => !fetchedPosts.find(p => p.id === m.id))];
                setPosts(combined);
                setLoading(false);
            }, (err) => {
                console.warn("Firestore collection error. Showing only mocks.", err);
                setPosts(MOCK_POSTS);
                setLoading(false);
            });

            return () => unsub();
        } catch (e) {
            setPosts(MOCK_POSTS);
            setLoading(false);
        }
    }, []);

    // User Functions (with try/catch for demo)
    const toggleStatus = useCallback(async () => {
        if (!currentUser) return;
        try {
            const userRef = doc(db, 'usuarios', currentUser.id);
            await updateDoc(userRef, {
                status: currentUser.status === 'Ativo' ? 'Pausado' : 'Ativo'
            });
        } catch {
            setCurrentUser(prev => prev ? { ...prev, status: prev.status === 'Ativo' ? 'Pausado' : 'Ativo' } : null);
        }
    }, [currentUser]);

    const updateProfileImage = useCallback(async (url: string | null) => {
        if (!currentUser) return;
        try {
            const userRef = doc(db, 'usuarios', currentUser.id);
            await updateDoc(userRef, { imagem: url });
        } catch {
            setCurrentUser(prev => prev ? { ...prev, imagem: url } : null);
        }
    }, [currentUser]);

    const updateHelpPhrase = useCallback(async (phrase: string | null) => {
        if (!currentUser) return;
        try {
            const userRef = doc(db, 'usuarios', currentUser.id);
            await updateDoc(userRef, { ajudaFrase: phrase });
        } catch {
            setCurrentUser(prev => prev ? { ...prev, ajudaFrase: phrase } : null);
        }
    }, [currentUser]);

    // Help Functions (with fallback for demo)
    const createHelpPost = useCallback(async (titulo: string, texto: string, imagem?: string) => {
        const freshPost: Ajuda = {
            id: Date.now().toString(),
            titulo,
            data: new Date().toISOString(),
            mensagem: { id: Date.now().toString(), texto, imagem: imagem || (undefined as any) },
            ajudinhas: [],
            abracos: 0,
            bocejos: 0,
            concluido: false,
            usuario: currentUser ? {
                id: currentUser.id,
                nome: currentUser.nome,
                imagem: currentUser.imagem
            } : { id: 'demo', nome: 'Demo User', imagem: null }
        };

        try {
            await addDoc(collection(db, 'ajudas'), freshPost);
        } catch {
            setPosts(prev => [freshPost, ...prev]);
        }
    }, [currentUser]);

    const embracePost = useCallback(async (postId: string) => {
        try {
            const postRef = doc(db, 'ajudas', postId);
            const postSnap = await getDoc(postRef);
            if (postSnap.exists()) {
                await updateDoc(postRef, { abracos: (postSnap.data().abracos || 0) + 1 });
            }
        } catch {
            setPosts(prev => prev.map(p => p.id === postId ? { ...p, abracos: p.abracos + 1 } : p));
        }
    }, []);

    const yawnPost = useCallback(async (postId: string) => {
        try {
            const postRef = doc(db, 'ajudas', postId);
            const postSnap = await getDoc(postRef);
            if (postSnap.exists()) {
                await updateDoc(postRef, { bocejos: (postSnap.data().bocejos || 0) + 1 });
            }
        } catch {
            setPosts(prev => prev.map(p => p.id === postId ? { ...p, bocejos: p.bocejos + 1 } : p));
        }
    }, []);

    const concludePost = useCallback(async (postId: string) => {
        try {
            const postRef = doc(db, 'ajudas', postId);
            await updateDoc(postRef, { concluido: true });
        } catch {
            setPosts(prev => prev.map(p => p.id === postId ? { ...p, concluido: true } : p));
        }
    }, []);

    const deletePost = useCallback(async (postId: string) => {
        try {
            const postRef = doc(db, 'ajudas', postId);
            await deleteDoc(postRef);
        } catch {
            setPosts(prev => prev.filter(p => p.id !== postId));
        }
    }, []);

    const addAjudinha = useCallback(async (postId: string, texto: string) => {
        const newComment: Ajudinha = {
            id: Math.random().toString(36).substr(2, 9),
            data: new Date().toISOString(),
            mensagem: { id: Date.now().toString(), texto },
            usuario: currentUser ? {
                id: currentUser.id,
                nome: currentUser.nome,
                imagem: currentUser.imagem
            } : { id: 'demo', nome: 'Demo User', imagem: null }
        };

        try {
            const postRef = doc(db, 'ajudas', postId);
            await updateDoc(postRef, {
                ajudinhas: arrayUnion(newComment)
            });
        } catch {
            setPosts(prev => prev.map(p => p.id === postId ? { ...p, ajudinhas: [...p.ajudinhas, newComment] } : p));
        }
    }, [currentUser]);

    const updateBirthDate = useCallback(async (date: string) => {
        if (!currentUser) return;
        try {
            const userRef = doc(db, 'usuarios', currentUser.id);
            await updateDoc(userRef, { dataNascimento: date });
        } catch {
            setCurrentUser(prev => prev ? { ...prev, dataNascimento: date } : null);
        }
    }, [currentUser]);

    const deleteUserAccount = useCallback(async () => {
        if (!currentUser) return;
        if (!confirm('Tem certeza que deseja apagar sua conta? Esta ação é irreversível.')) return;

        try {
            const userRef = doc(db, 'usuarios', currentUser.id);
            await deleteDoc(userRef);
            // After deleting document, we should also handle auth signout or user deletion
            // For safety, we just sign out
            window.location.href = '/login';
        } catch {
            alert('Não foi possível apagar a conta agora.');
        }
    }, [currentUser]);

    return {
        currentUser,
        posts,
        loading,
        toggleStatus,
        updateProfileImage,
        updateHelpPhrase,
        updateBirthDate,
        deleteUserAccount,
        createHelpPost,
        embracePost,
        yawnPost,
        concludePost,
        deletePost,
        addAjudinha
    };
}
