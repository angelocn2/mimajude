"use client";

import { useState } from 'react';
import { useMimAjude } from '@/lib/store';
import styles from './CreateHelp.module.css';

export default function CreateHelp() {
    const { createHelpPost } = useMimAjude();
    const [titulo, setTitulo] = useState('');
    const [texto, setTexto] = useState('');
    const [imageUrl, setImageUrl] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (titulo.trim() && texto.trim()) {
            createHelpPost(titulo, texto, imageUrl || undefined);
            setTitulo('');
            setTexto('');
            setImageUrl('');
        }
    };

    return (
        <div className={`glass ${styles.container}`}>
            <h2 className={styles.sectionTitle}>Solicitar <span className="title-gradient">AJUDA</span></h2>
            <form onSubmit={handleSubmit} className={styles.form}>
                <input
                    type="text"
                    placeholder="O que você precisa?"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    className={styles.input}
                    required
                />
                <textarea
                    placeholder="Conte mais sobre como podemos te ajudar..."
                    value={texto}
                    onChange={(e) => setTexto(e.target.value)}
                    className={styles.textarea}
                    required
                />
                <div className={styles.bottomRow}>
                    <input
                        type="text"
                        placeholder="URL da imagem (opcional)"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        className={styles.imageInput}
                    />
                    <button type="submit" className={styles.submitBtn}>
                        Pedir Ajuda
                    </button>
                </div>
            </form>
        </div>
    );
}
