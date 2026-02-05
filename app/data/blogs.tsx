import { Blog } from "../types/blog";

export const blogs: Blog[] = [
    {
        id: "1",
        title: "Mengenal Next.js 14 dan App Router",
        author: "Budi Dev",
        content: "Next.js 14 membawa perubahan besar pada cara kita mengelola routing di aplikasi React. App Router kini memungkinkan pengelolaan rute secara lebih modular, mendukung layouts nested, server components, dan streaming rendering. Dengan fitur baru ini, developer bisa membuat aplikasi dengan performa lebih cepat dan struktur kode lebih bersih. Selain itu, integrasi dengan TypeScript dan optimisasi bundle otomatis membuat proses pengembangan menjadi lebih efisien. Jika kamu sebelumnya terbiasa menggunakan Pages Router, memahami App Router akan membuka banyak kemungkinan baru dalam membangun aplikasi Next.js modern.",
        created_at: "2024-02-01"
    },
    {
        id: "2",
        title: "Mengapa TypeScript Penting?",
        author: "Siti Coder",
        content: "TypeScript membantu developer menangkap error lebih awal sebelum runtime, sehingga mengurangi bug di produksi. Dengan sistem tipe yang ketat, TypeScript memberikan autocompletion yang lebih baik, dokumentasi otomatis melalui tipe, dan kemampuan refactoring yang aman. Bahkan untuk proyek besar, penggunaan TypeScript meningkatkan maintainability kode karena developer bisa lebih mudah memahami kontrak data dan fungsi yang digunakan. Selain itu, komunitas dan tooling modern seperti VSCode sangat mendukung TypeScript, membuat pengembangan front-end maupun back-end lebih efisien.",
        created_at: "2024-02-02"
    },
    {
        id: "3",
        title: "Perbedaan React dan Vue untuk Pemula",
        author: "Andi Frontend",
        content: "React dan Vue adalah dua framework populer dengan pendekatan berbeda dalam membangun antarmuka web. React lebih fleksibel dan berbasis JavaScript murni dengan konsep Virtual DOM, namun memerlukan konfigurasi tambahan untuk routing atau state management. Vue, di sisi lain, menawarkan kemudahan setup dan struktur yang lebih terarah, cocok untuk pemula. React memiliki ekosistem besar dan digunakan oleh banyak perusahaan, sementara Vue terkenal dengan dokumentasi yang ramah dan learning curve yang lebih landai. Memahami perbedaan ini penting agar kamu bisa memilih framework sesuai kebutuhan proyek dan skill yang dimiliki.",
        created_at: "2024-02-03"
    },
    {
        id: "4",
        title: "Dasar-Dasar Clean Code",
        author: "Rina Software",
        content: "Clean Code adalah prinsip menulis kode yang mudah dibaca, dipahami, dan dirawat oleh developer lain atau oleh diri sendiri di masa depan. Konsep utamanya mencakup penamaan variabel yang jelas, fungsi yang singkat dan fokus pada satu tanggung jawab, serta struktur kode yang konsisten. Selain itu, komentar sebaiknya digunakan untuk menjelaskan “mengapa”, bukan “apa” kode melakukan. Mengikuti prinsip Clean Code meningkatkan produktivitas tim, mengurangi bug, dan mempermudah proses debugging serta pengembangan fitur baru. Banyak buku dan sumber belajar yang membahas Clean Code, salah satunya karya Robert C. Martin.",
        created_at: "2024-02-04"
    },
    {
        id: "5",
        title: "Pengenalan Docker untuk Developer",
        author: "Dimas Cloud",
        content: "Docker adalah platform yang memungkinkan developer membuat, menguji, dan menjalankan aplikasi di dalam container. Container memastikan aplikasi berjalan konsisten di berbagai lingkungan, baik di komputer lokal maupun server produksi. Dengan Docker, dependency aplikasi terisolasi, deployment menjadi lebih cepat, dan skalabilitas lebih mudah. Docker juga mendukung orkestrasi dengan Kubernetes untuk aplikasi besar. Menguasai Docker menjadi skill penting bagi developer modern karena mempermudah DevOps, CI/CD, dan manajemen infrastruktur.",
        created_at: "2024-02-05"
    },
    {
        id: "6",
        title: "Sejarah Internet dari ARPANET",
        author: "Tono History",
        content: "Internet berawal dari proyek militer bernama ARPANET pada tahun 1960-an, yang bertujuan menghubungkan komputer di berbagai universitas dan lembaga penelitian. ARPANET menggunakan teknologi packet switching yang memungkinkan data dibagi menjadi paket-paket kecil untuk dikirim secara efisien. Pada tahun 1980-an, jaringan ini berkembang menjadi TCP/IP yang menjadi protokol standar internet modern. Seiring waktu, penggunaan internet meluas ke publik, mengubah cara manusia berkomunikasi, belajar, dan bekerja. Memahami sejarah ini membantu kita menghargai perkembangan teknologi dan infrastruktur yang mendukung kehidupan digital saat ini.",
        created_at: "2024-02-06"
    },
    {
        id: "7",
        title: "Perang Dunia II dan Dampaknya",
        author: "Sari Historian",
        content: "Perang Dunia II adalah konflik global yang terjadi antara 1939–1945 dan melibatkan hampir seluruh negara besar. Dampaknya sangat luas: peta politik dunia berubah, banyak negara mengalami kehancuran ekonomi, dan muncul organisasi internasional seperti PBB untuk mencegah konflik di masa depan. Selain itu, perang ini mendorong kemajuan teknologi, termasuk radar, jet engine, dan nuklir. Dari sisi sosial, trauma perang membentuk generasi baru dan mempengaruhi budaya, seni, dan literatur. Memahami sejarah Perang Dunia II penting agar kita bisa belajar dari kesalahan masa lalu dan menjaga perdamaian global.",
        created_at: "2024-02-07"
    },
    {
        id: "8",
        title: "Sejarah Kerajaan Majapahit",
        author: "Bagus Nusantara",
        content: "Majapahit merupakan salah satu kerajaan terbesar di Asia Tenggara yang berdiri pada abad ke-13 hingga 16. Dikenal karena kekuatan militernya, Majapahit menguasai wilayah luas dari Sumatra hingga Papua. Raja Hayam Wuruk dan patih Gajah Mada terkenal dengan politik dan strategi mereka yang cerdik. Budaya Majapahit berkembang pesat, terlihat dari candi, seni, dan literatur. Kerajaan ini juga menjadi simbol persatuan nusantara dan inspirasi bagi sejarah modern Indonesia. Studi tentang Majapahit memberikan wawasan tentang diplomasi, perdagangan, dan kehidupan sosial-politik masa lampau.",
        created_at: "2024-02-08"
    },
    {
        id: "9",
        title: "Mengapa Anime Naruto Begitu Populer?",
        author: "Otaku ID",
        content: "Naruto memiliki cerita yang kuat tentang perjuangan, persahabatan, dan mimpi, sehingga resonan bagi banyak penonton. Karakter utama, Naruto Uzumaki, menghadapi kesulitan dan stigma sosial, tetapi tetap bertekad mencapai mimpinya menjadi Hokage. Tema seperti loyalitas, pengorbanan, dan pertumbuhan pribadi menarik bagi semua usia. Selain itu, dunia ninja yang unik, kemampuan bertarung yang kreatif, dan alur cerita emosional membuat anime ini mudah diingat. Popularitas Naruto juga didukung oleh manga, game, dan merchandise yang meluas ke seluruh dunia.",
        created_at: "2024-02-09"
    },
    {
        id: "10",
        title: "Evolusi Anime dari Tahun 90-an",
        author: "Anime Lover",
        content: "Anime tahun 90-an memiliki ciri khas visual dan cerita yang kuat, dengan fokus pada karakterisasi mendalam dan plot yang kompleks. Serial seperti Dragon Ball, Sailor Moon, dan Neon Genesis Evangelion mempopulerkan genre yang berbeda, dari aksi hingga psikologis. Teknologi animasi saat itu terbatas, sehingga animator menggunakan kreativitas tinggi untuk menyampaikan emosi dan dinamika cerita. Evolusi anime kemudian membawa ke era digital dengan animasi lebih halus, CGI, dan distribusi global melalui streaming. Memahami era 90-an penting untuk melihat akar perkembangan anime modern.",
        created_at: "2024-02-10"
    },
    {
        id: "11",
        title: "Attack on Titan dan Filosofi Kebebasan",
        author: "Weeb Scholar",
        content: "Attack on Titan tidak hanya menyajikan aksi, tetapi juga dilema moral tentang kebebasan, keamanan, dan identitas. Cerita ini menggali konflik manusia versus manusia, politik, dan etika perang. Karakter seperti Eren Yeager menunjukkan perjuangan individu untuk kebebasan, sementara dunia di sekitarnya mempertanyakan harga yang harus dibayar. Alur cerita kompleks dan filosofi mendalam membuat anime ini lebih dari sekadar hiburan, tetapi juga refleksi tentang masyarakat, kekuasaan, dan tanggung jawab pribadi. Analisis Attack on Titan mengajarkan nilai kritis dalam memahami kebebasan dan konsekuensinya.",
        created_at: "2024-02-11"
    },
    {
        id: "12",
        title: "Perkembangan AI di Era Modern",
        author: "Fajar Tech",
        content: "Artificial Intelligence berkembang pesat di era modern, digunakan di banyak bidang seperti kesehatan, transportasi, dan hiburan. Algoritma pembelajaran mesin memungkinkan komputer belajar dari data, membuat prediksi, dan otomatisasi proses. Perkembangan AI membawa efisiensi dan inovasi, namun juga menimbulkan pertanyaan etis tentang privasi, pekerjaan, dan keputusan otomatis. Penggunaan AI harus seimbang antara kemajuan teknologi dan dampak sosial. Memahami tren AI saat ini penting agar manusia bisa beradaptasi dan memanfaatkan teknologi secara bertanggung jawab.",
        created_at: "2024-02-12"
    },
    {
        id: "13",
        title: "Machine Learning vs Deep Learning",
        author: "Nina Data",
        content: "Machine Learning (ML) dan Deep Learning (DL) sering disamakan, tetapi berbeda. ML adalah pendekatan di mana komputer belajar dari data menggunakan algoritma seperti regresi, decision tree, atau clustering. DL adalah subbidang ML yang menggunakan jaringan saraf tiruan dengan banyak lapisan untuk mempelajari representasi data kompleks, seperti pengenalan gambar atau bahasa alami. DL membutuhkan dataset besar dan kemampuan komputasi tinggi, sedangkan ML bisa bekerja dengan data yang lebih kecil. Memahami perbedaan ini penting untuk memilih metode yang tepat sesuai masalah yang dihadapi.",
        created_at: "2024-02-13"
    },
    {
        id: "14",
        title: "Kenalan dengan Cyber Security",
        author: "Rizky Secure",
        content: "Cyber Security penting untuk melindungi data dari serangan digital, mulai dari malware, phishing, hingga serangan siber kompleks. Konsep utama termasuk keamanan jaringan, enkripsi, otentikasi, dan pemantauan ancaman. Developer dan pengguna harus memahami praktik aman, seperti penggunaan password kuat, pembaruan sistem rutin, dan backup data. Cyber Security juga menuntut awareness terhadap risiko sosial dan human error. Dengan meningkatnya ketergantungan digital, keamanan siber menjadi aspek vital untuk individu, perusahaan, dan pemerintah.",
        created_at: "2024-02-14"
    },
    {
        id: "15",
        title: "Sejarah Bahasa Pemrograman C",
        author: "Oldschool Dev",
        content: "Bahasa C dikembangkan pada tahun 1970-an oleh Dennis Ritchie di Bell Labs. Bahasa ini dikenal karena efisiensi dan fleksibilitasnya, memungkinkan pemrogram untuk mengontrol memori secara langsung. C menjadi dasar bagi banyak bahasa modern, termasuk C++, Java, dan C#. Dengan sintaks sederhana namun powerful, C digunakan untuk pengembangan sistem, embedded systems, dan software performa tinggi. Belajar bahasa C memberikan fondasi kuat bagi programmer dalam memahami konsep memory management, pointer, dan struktur data.",
        created_at: "2024-02-15"
    },
    {
        id: "16",
        title: "Mengapa One Piece Tidak Pernah Kehabisan Cerita?",
        author: "Manga Talk",
        content: "One Piece memiliki world-building yang luas dan karakter yang kuat, membuat cerita selalu menarik. Eiichiro Oda membangun dunia dengan pulau, budaya, dan sejarah yang berbeda, memberi ruang bagi konflik dan petualangan tak terbatas. Karakter memiliki motivasi jelas dan perkembangan yang konsisten, sehingga pembaca tetap terhubung. Tema persahabatan, impian, dan keadilan menambah daya tarik. Kombinasi alur panjang dan detail dunia yang rapi membuat One Piece tetap segar meski berjalan lebih dari dua dekade.",
        created_at: "2024-02-16"
    },
    {
        id: "17",
        title: "Revolusi Industri 4.0",
        author: "Tech Historian",
        content: "Revolusi Industri 4.0 ditandai dengan otomatisasi, digitalisasi, dan integrasi teknologi pintar ke dalam industri. IoT, AI, dan robotik meningkatkan efisiensi produksi, sementara data analytics mendukung pengambilan keputusan berbasis informasi real-time. Revolusi ini membawa tantangan baru, termasuk kebutuhan keterampilan baru, keamanan siber, dan perubahan struktur pekerjaan. Memahami konsep ini penting bagi perusahaan dan pekerja agar bisa beradaptasi dengan tren global.",
        created_at: "2024-02-17"
    },
    {
        id: "18",
        title: "Belajar Git dan GitHub untuk Pemula",
        author: "Source Control",
        content: "Git adalah sistem version control yang membantu developer melacak perubahan kode, sementara GitHub menyediakan platform kolaborasi berbasis Git. Dengan Git, developer bisa membuat branch, commit, dan merge tanpa takut kehilangan versi kode sebelumnya. GitHub memudahkan kolaborasi tim, review kode, dan manajemen proyek. Menguasai Git dan GitHub adalah keterampilan penting bagi programmer modern, karena mempermudah pengembangan software tim dan open-source.",
        created_at: "2024-02-18"
    },
    {
        id: "19",
        title: "Fullmetal Alchemist dan Nilai Kemanusiaan",
        author: "Anime Review",
        content: "Fullmetal Alchemist membahas pengorbanan, moralitas, dan nilai kemanusiaan melalui perjalanan Edward dan Alphonse Elric. Anime ini mengeksplorasi konsep pertukaran setara, tanggung jawab atas tindakan, dan dampak perang terhadap masyarakat. Karakter kompleks dan cerita emosional membuat penonton merenung tentang etika dan hubungan manusia. Fullmetal Alchemist mengajarkan bahwa kemanusiaan bukan hanya tentang kekuatan fisik, tetapi juga keberanian, cinta, dan empati.",
        created_at: "2024-02-19"
    },
    {
        id: "20",
        title: "Perjalanan Teknologi dari Komputer ke Smartphone",
        author: "Digital Era",
        content: "Teknologi berkembang dari komputer besar yang memerlukan ruangan luas hingga smartphone yang ada di genggaman tangan. Evolusi ini melibatkan miniaturisasi hardware, optimisasi software, dan inovasi jaringan komunikasi. Perangkat mobile kini mendukung berbagai aktivitas, dari pekerjaan hingga hiburan, dengan konektivitas internet yang cepat. Perjalanan teknologi ini menunjukkan kemampuan manusia untuk berinovasi dan mengubah cara hidup sehari-hari, membawa kemudahan, akses informasi, dan koneksi global.",
        created_at: "2024-02-20"
    }
];
