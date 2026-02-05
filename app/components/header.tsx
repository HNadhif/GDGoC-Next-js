import styles from '../blog.module.css';

export default function Header() {
    return (
        <header className={styles.headerContainer}>
            <div className={styles.blob} style={{ top: '-100px', left: '-50px' }}></div>
            <div className={styles.blob} style={{ bottom: '-100px', right: '-50px', background: 'rgba(168, 85, 247, 0.15)' }}></div>

            <div className={styles.headerContent}>

                <h1 className={styles.headerTitle}>
                    Blog <span>Nusantara.</span>
                </h1>

                <p className={styles.headerDesc}>
                    Cari <strong>teknologi</strong> terbaru? <strong>Anime</strong> favorit? Atau <strong>sejarah Nusantara</strong>? Tenang, semuanya ada di sini — blog ini serba lengkap!.
                </p>
            </div>
        </header>
    );
}