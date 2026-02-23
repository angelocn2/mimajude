"use client";

import Navbar from '@/components/Navbar';
import CreateHelp from '@/components/CreateHelp';
import HelpCard from '@/components/HelpCard';
import FriendsList from '@/components/FriendsList';
import { useMimAjude } from '@/lib/store';
import { useAuth } from '@/lib/AuthContext';
import styles from './page.module.css';
import { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const { posts, currentUser, updateHelpPhrase, updateProfileImage, loading, updateBirthDate, deleteUserAccount } = useMimAjude();
  const { user } = useAuth();
  const [isEditingPhrase, setIsEditingPhrase] = useState(false);
  const [newPhrase, setNewPhrase] = useState('');

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loader}></div>
        <p>Se preparando para Ajudar</p>
      </div>
    );
  }

  const handleSavePhrase = () => {
    updateHelpPhrase(newPhrase);
    setIsEditingPhrase(false);
  };

  return (
    <main className={styles.main}>
      <Navbar />

      <div className={styles.contentLayout}>
        {/* Sidebar Left: Profile Info or Login CTA */}
        <aside className={styles.sidebar}>
          {user && currentUser ? (
            <div className={`glass ${styles.profileCard}`}>
              <div className={styles.profileHeader}>
                <img
                  src={currentUser.imagem || '/default-avatar.png'}
                  alt="Profile"
                  className={styles.largeAvatar}
                  onClick={() => {
                    const url = prompt('Nova URL da imagem:', currentUser.imagem || '');
                    if (url) updateProfileImage(url);
                  }}
                />
                <h3>{currentUser.nome}</h3>
                <p className={styles.statusLabel}>{currentUser.status}</p>
              </div>

              <div className={styles.phraseSection}>
                <label>Minha Frase de Ajuda</label>
                {isEditingPhrase ? (
                  <div className={styles.editPhrase}>
                    <textarea
                      defaultValue={currentUser.ajudaFrase || ''}
                      onChange={(e) => setNewPhrase(e.target.value)}
                    />
                    <div className={styles.phraseActions}>
                      <button onClick={handleSavePhrase} className={styles.saveBtn}>Salvar</button>
                      <button onClick={() => setIsEditingPhrase(false)}>Cancelar</button>
                    </div>
                  </div>
                ) : (
                  <div className={styles.displayPhrase} onClick={() => setIsEditingPhrase(true)}>
                    <p>"{currentUser.ajudaFrase || 'Clique para adicionar uma frase...'}"</p>
                  </div>
                )}
              </div>

              <div className={styles.stats}>
                <div className={styles.statItem}>
                  <span>Amigos</span>
                  <strong>{currentUser.ajudAmigos.length}</strong>
                </div>
                <div className={styles.statItem} onClick={() => {
                  const date = prompt('Data de Nascimento:', currentUser.dataNascimento);
                  if (date !== null) updateBirthDate(date);
                }}>
                  <span>Nascimento</span>
                  <strong>{currentUser.dataNascimento || 'Definir'}</strong>
                </div>
              </div>

              <button onClick={deleteUserAccount} className={styles.deleteAccountBtn}>
                Apagar Minha Conta
              </button>
            </div>
          ) : (
            null /* Removido conforme solicitado anteriormente */
          )}
        </aside>

        {/* Main Feed */}
        <section className={styles.feed}>
          {user ? <CreateHelp /> : (
            <div className={`glass ${styles.loginFeedCTA}`}>
              <h2 className="title-gradient">Pronto para ajudar ou ser ajudado?</h2>
              <p>Conecte-se para participar da nossa rede de apoio.</p>
              <Link href="/login" className={styles.ctaBtn}>
                Começar Agora
              </Link>
            </div>
          )}
          <div className={styles.postsList}>
            {posts.map(post => (
              <HelpCard key={post.id} post={post} />
            ))}
          </div>
        </section>

        {/* Sidebar Right: Friends & Info */}
        <aside className={styles.sidebarRight}>
          {user && <FriendsList />}
        </aside>
      </div>
    </main>
  );
}
