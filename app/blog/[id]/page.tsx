'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { blogs } from '@/app/data/blogs';
import styles from '@/app/blog.module.css';
import Link from 'next/link';

export default function BlogDetail() {
    const params = useParams();
    const router = useRouter();
    const [isBookmarked, setIsBookmarked] = useState(false);

    const blog = blogs.find((b) => b.id === params.id);

    useEffect(() => {
        const saved = localStorage.getItem('bookmarks');
        if (saved) {
            const parsed = JSON.parse(saved);
            setIsBookmarked(parsed.includes(params.id));
        }
    }, [params.id]);

    if (!blog) {
        return <div className="p-10 text-center">Blog tidak ditemukan!</div>;
    }

    const toggleBookmark = () => {
        const saved = localStorage.getItem('bookmarks');
        let bookmarks: string[] = saved ? JSON.parse(saved) : [];

        if (bookmarks.includes(blog.id)) {
            // Hapus
            bookmarks = bookmarks.filter((id) => id !== blog.id);
            setIsBookmarked(false);
        } else {
            // Tambah
            bookmarks.push(blog.id);
            setIsBookmarked(true);
        }

        localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    };

    return (
        <div className={styles.mainWrapper}>
            <div className={styles.ambientLight}></div>
            
            <article className={styles.detailContainer}>
                <Link href="/" className={styles.backLink}>
                    ← Kembali ke Beranda
                </Link>

                <header className={styles.detailHeader}>
                    <h1 className={styles.detailTitle}>{blog.title}</h1>
                    <div className={styles.metaInfo}>
                        Oleh <span className="font-bold text-slate-700">{blog.author}</span> • {new Date(blog.created_at).toLocaleDateString('id-ID', { dateStyle: 'long' })}
                    </div>
                    
                    <button 
                        onClick={toggleBookmark}
                        className={`${styles.bookmarkBtn} ${isBookmarked ? styles.btnRemove : styles.btnSave}`}
                    >
                        {isBookmarked ? '★ Tersimpan di Library' : '☆ Simpan ke Bookmark'}
                    </button>
                </header>

                <section className={styles.contentBody}>
                    {blog.content}
                </section>
            </article>
        </div>
    );
}