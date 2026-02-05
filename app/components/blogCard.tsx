import Link from 'next/link';
import { Blog } from '../types/blog';
import styles from '../blog.module.css'; // Import CSS Module

interface BlogCardProps {
    blog: Blog;
    isBookmarked: boolean;
}

export default function BlogCard({ blog, isBookmarked }: BlogCardProps) {
    return (
        <div className={styles.card}>
            <div>
                <div className="flex justify-between items-start">
                    {isBookmarked && (
                        <span className={`${styles.badge} ${styles.bookmarkActive}`}>
                            ★ Bookmarked
                        </span>
                    )}
                </div>
                <Link href={`/blog/${blog.id}`}>
                    <h2 className={styles.title}>{blog.title}</h2>
                </Link>
                <p className={styles.author}>Oleh: {blog.author}</p>
            </div>

            <div className={styles.footer}>
                <span>{new Date(blog.created_at).toLocaleDateString('id-ID', { dateStyle: 'long' })}</span>
                <Link href={`/blog/${blog.id}`} className={styles.readMore}>
                    Baca Selengkapnya →
                </Link>
            </div>
        </div>
    );
}