"use client";

import { useMimAjude } from '@/lib/store';
import { useAuth } from '@/lib/AuthContext';
import styles from './Navbar.module.css';
import Link from 'next/link';

export default function Navbar() {
    const { currentUser, toggleStatus } = useMimAjude();
    const { signOut, user } = useAuth();

    return (
        <nav className={`glass ${styles.navbar}`}>
            <div className={styles.logo}>
                <Link href="/" style={{ textDecoration: 'none' }}>
                    <span className="title-gradient">"Mim" Ajude</span>
                </Link>
            </div>

            <div className={styles.userSection}>
                {user && currentUser ? (
                    <>
                        <div className={styles.userInfo}>
                            <img src={currentUser.imagem || '/default-avatar.png'} alt={currentUser.nome} className={styles.avatar} />
                            <div className={styles.userDetails}>
                                <span className={styles.userName}>{currentUser.nome}</span>
                                <span className={`${styles.status} ${currentUser.status === 'Ativo' ? styles.active : styles.paused}`}>
                                    {currentUser.status}
                                </span>
                            </div>
                        </div>
                        <button onClick={toggleStatus} className={styles.statusToggle}>
                            {currentUser.status === 'Ativo' ? 'Pausar' : 'Retomar'}
                        </button>
                        <button onClick={signOut} className={styles.logoutBtn}>Sair</button>
                    </>
                ) : (
                    <Link href="/login" className={styles.loginBtn}>
                        Entrar
                    </Link>
                )}
            </div>
        </nav>
    );
}
