"use client";

import { Ajuda } from '@/types';
import { useMimAjude } from '@/lib/store';
import styles from './HelpCard.module.css';
import { useState } from 'react';

interface Props {
    post: Ajuda;
}

export default function HelpCard({ post }: Props) {
    const { embracePost, yawnPost, concludePost, addAjudinha, deletePost, currentUser } = useMimAjude();
    const [comment, setComment] = useState('');

    const handleSubmitComment = (e: React.FormEvent) => {
        e.preventDefault();
        if (comment.trim()) {
            addAjudinha(post.id, comment);
            setComment('');
        }
    };

    return (
        <div className={`glass ${styles.card} ${post.concluido ? styles.concluded : ''}`}>
            <div className={styles.header}>
                <div className={styles.authorInfo}>
                    <img src={post.usuario.imagem || '/default-avatar.png'} alt={post.usuario.nome} className={styles.avatar} />
                    <div className={styles.meta}>
                        <span className={styles.authorName}>{post.usuario.nome}</span>
                        <span className={styles.date}>{new Date(post.data).toLocaleDateString('pt-BR')}</span>
                    </div>
                </div>
                {post.usuario.id === currentUser?.id && !post.concluido && (
                    <button onClick={() => concludePost(post.id)} className={styles.concludeBtn}>
                        Concluir
                    </button>
                )}
            </div>

            <div className={styles.content}>
                <h3 className={styles.title}>{post.titulo}</h3>
                <p className={styles.message}>{post.mensagem.texto}</p>
                {post.mensagem.imagem && <img src={post.mensagem.imagem} alt="Post" className={styles.postImage} />}
            </div>

            <div className={styles.actions}>
                <button onClick={() => embracePost(post.id)} className={styles.actionBtn}>
                    🫂 Abraçar <span>{post.abracos}</span>
                </button>
                <button onClick={() => yawnPost(post.id)} className={styles.actionBtn}>
                    🥱 Bocejar <span>{post.bocejos}</span>
                </button>
                {post.usuario.id === currentUser?.id && (
                    <button onClick={() => deletePost(post.id)} className={styles.deleteBtn}>
                        🗑️ Apagar
                    </button>
                )}
            </div>

            <div className={styles.ajudinhas}>
                <h4 className={styles.commentTitle}>Ajudinhas ({post.ajudinhas.length})</h4>
                {post.ajudinhas.map((aj) => (
                    <div key={aj.id} className={styles.comment}>
                        <img src={aj.usuario.imagem || '/default-avatar.png'} className={styles.miniAvatar} />
                        <div className={styles.commentBody}>
                            <span className={styles.commentAuthor}>{aj.usuario.nome}</span>
                            <p className={styles.commentText}>{aj.mensagem.texto}</p>
                        </div>
                    </div>
                ))}

                <form onSubmit={handleSubmitComment} className={styles.commentForm}>
                    <input
                        type="text"
                        placeholder="Oferecer uma ajudinha..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className={styles.commentInput}
                    />
                    <button type="submit" className={styles.sendBtn}>Enviar</button>
                </form>
            </div>

            {post.concluido && <div className={styles.concludedOverlay}>CONCLUÍDO ✨</div>}
        </div>
    );
}
