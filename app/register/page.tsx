"use client";

import { useAuth } from '@/lib/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import styles from '../login/login.module.css'; // Reusing styles
import Link from 'next/link';

export default function RegisterPage() {
    const { signInWithGoogle, user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (user && !loading) {
            router.push('/');
        }
    }, [user, loading, router]);

    return (
        <div className={styles.container}>
            <div className={`glass ${styles.card} animate-fade-in`}>
                <div className={styles.header}>
                    <h1 className="title-gradient">"Mim" Ajude</h1>
                    <p>Sua jornada de apoio começa aqui.</p>
                </div>

                <div className={styles.content}>
                    <h2>Crie sua conta</h2>
                    <p>Junte-se à nossa comunidade para solicitar ajudas e oferecer apoio.</p>

                    <button onClick={signInWithGoogle} className={styles.googleBtn}>
                        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" />
                        Cadastrar com Google
                    </button>

                    <div className={styles.divider}>
                        <span>ou</span>
                    </div>

                    <p className={styles.footerLink}>
                        Já tem uma conta? <Link href="/login">Entre agora</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
