'use client';

import { useState, useEffect } from 'react';
import { blogs } from '@/app/data/blogs';
import { Blog } from '@/app/types/blog';
import BlogCard from '@/app/components/blogCard';
import Header from '@/app/components/header';
import styles from '@/app/blog.module.css';
import Link from 'next/link';

export default function BookmarksPage() {
    const [bookmarkedBlogs, setBookmarkedBlogs] = useState<Blog[]>([]);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('bookmarks');
        if (saved) {
            const savedIds: string[] = JSON.parse(saved);

            // FILTER: Hanya ambil blog yang ID-nya ada di localStorage
            const filtered = blogs.filter((blog) => savedIds.includes(blog.id));
            setBookmarkedBlogs(filtered);
        }
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className={styles.mainWrapper}>
            <div className={styles.ambientLight}></div>

            <main className={styles.container}>
                <div className="pt-10 mb-8">
                    <Link href="/" className={styles.backLink}>
                        ← Kembali ke Semua Blog
                    </Link>
                    <h1 className="text-3xl font-bold text-slate-900 mt-4">
                        Library Saya
                    </h1>
                    <p className="text-slate-500">
                        Daftar bacaan yang telah Anda simpan.
                    </p>
                </div>

                {bookmarkedBlogs.length > 0 ? (
                    <div className={styles.blogGrid}>
                        {bookmarkedBlogs.map((blog) => (
                            <BlogCard
                                key={blog.id}
                                blog={blog}
                                isBookmarked={true}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
                        <p className="text-slate-400 mb-4 text-lg">Belum ada blog yang disimpan.</p>
                        <Link href="/" className="text-blue-500 font-semibold hover:underline">
                            Cari bacaan menarik →
                        </Link>
                    </div>
                )}
            </main>
        </div>
    );
}