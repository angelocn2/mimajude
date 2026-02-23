"use client";

import { useAuth } from '@/lib/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import styles from './login.module.css';
import Link from 'next/link';

export default function LoginPage() {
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
                    <p>A maior rede social de apoio mútuo.</p>
                </div>

                <div className={styles.content}>
                    <h2>Bem-vindo de volta!</h2>
                    <p>Conecte-se para continuar ajudando e sendo ajudado.</p>

                    <button onClick={signInWithGoogle} className={styles.googleBtn} disabled={loading}>
                        {loading ? (
                            <div className={styles.buttonLoader}></div>
                        ) : (
                            <>
                                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" />
                                Entrar com Google
                            </>
                        )}
                    </button>

                    <div className={styles.divider}>
                        <span>ou</span>
                    </div>

                    <p className={styles.footerLink}>
                        Novo por aqui? <Link href="/register">Crie uma conta</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
