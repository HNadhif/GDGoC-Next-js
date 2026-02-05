'use client';

import { useState, useEffect } from 'react';
import { blogs } from './data/blogs';
import BlogCard from './components/blogCard';
import styles from './blog.module.css';
import HeaderUtama from "./components/header";

export default function Home() {
    const [bookmarks, setBookmarks] = useState<string[]>([]);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('bookmarks');
        if (saved) {
            try {
                setBookmarks(JSON.parse(saved));
            } catch (e) {
                console.error("Format bookmark salah");
            }
        }
        setMounted(true); // Tandai bahwa komponen sudah nempel di browser
    }, []);

    // Selama belum 'mounted', jangan render list dulu untuk menghindari mismatch
    if (!mounted) return null;

    return (
        <div>
            <HeaderUtama/>
            <main className={styles.container}>

                <div className={styles.blogGrid}>
                    {blogs.map((blog) => (
                        <BlogCard
                            key={blog.id}
                            blog={blog}
                            isBookmarked={bookmarks.includes(blog.id)}
                        />
                    ))}
                </div>
            </main>
        </div>
    );
}