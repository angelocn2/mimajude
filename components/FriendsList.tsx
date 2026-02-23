"use client";

import { useMimAjude } from '@/lib/store';
import styles from './FriendsList.module.css';
import { useState } from 'react';

export default function FriendsList() {
    const { currentUser } = useMimAjude();
    const [search, setSearch] = useState('');

    // Mock search results
    const allUsers = [
        { id: 'u1', nome: 'Carlos Andre', imagem: 'https://i.pravatar.cc/150?u=carlos' },
        { id: 'u2', nome: 'Beatriz Lima', imagem: 'https://i.pravatar.cc/150?u=bea' },
        { id: 'u3', nome: 'Ricardo Silva', imagem: 'https://i.pravatar.cc/150?u=ricardo' },
    ];

    const filtered = allUsers.filter(u => u.nome.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className={`glass ${styles.container}`}>
            <h4 className={styles.title}>AjudAmigos</h4>
            <input
                type="text"
                placeholder="Pesquisar amigos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={styles.searchInput}
            />

            <div className={styles.list}>
                {filtered.map(user => (
                    <div key={user.id} className={styles.userItem}>
                        <img src={user.imagem} alt={user.nome} className={styles.avatar} />
                        <span className={styles.name}>{user.nome}</span>
                        <button className={styles.addBtn}>+</button>
                    </div>
                ))}
                {filtered.length === 0 && <p className={styles.empty}>Nenhum amigo encontrado.</p>}
            </div>
        </div>
    );
}
