/* =========================================================
   CONFIG FOTO GALLERY — cukup edit bagian ini aja!
   - Kalau 1 bulan formatnya seragam: pakai count & ext
   - Kalau 1 bulan ekstensinya campur / mau caption custom: pakai items
   Contoh pakai items:
   {
     id: '2026-07',
     label: 'Jul 2026',
     items: [
       { file: '01.jpg', caption: 'Judul foto 1' },
       { file: '02.png', caption: 'Judul foto 2' },
     ],
   },
   ========================================================= */
const GALLERY_MONTHS = [
  {
    id: '2026-07',
    folder: '2026/Juli',
    prefix: 'Jul',
    label: 'Jul 2026',
    count: 10,
    ext: 'jpg',
    captions: [
      "Scenic Rice Field, Garut",
      'Mountain View, Garut',
      'World Chess Champions, Museum Catur Indonesia',
      'LRT, Cawang',
      "Ranggit's Family, TMII",
      "Grilling with Ranggit's Family",
      'Masjid Agung, Semarang',
      'Dewa Ruci Beach, Purworejo',
      'Strolling in Undip',
      'Sikatak Bridge, Semarang',
    ],
  },
  // Bulan lain yang belum diisi caption custom biarin aja dulu seperti biasa
  { id: '2026-08', folder: '2026/Agustus',   prefix: 'Agu', label: 'Aug 2026', count: 10, ext: 'jpg' },
  { id: '2026-09', folder: '2026/September', prefix: 'Sep', label: 'Sep 2026', count: 10, ext: 'jpg' },
  { id: '2026-10', folder: '2026/Oktober',   prefix: 'Okt', label: 'Oct 2026', count: 10, ext: 'jpg' },
  { id: '2026-11', folder: '2026/November',  prefix: 'Nov', label: 'Nov 2026', count: 10, ext: 'jpg' },
  { id: '2026-12', folder: '2026/Desember',  prefix: 'Des', label: 'Dec 2026', count: 10, ext: 'jpg' },
];

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================
  // 1. HELPER UMUM
  // =========================================================
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const padTwo = (n) => String(n).padStart(2, '0');
  const escapeAttr = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  // =========================================================
  // 2. KAMUS BAHASA (EN / ID)
  // =========================================================
  const I18N = {
    en: {
      'nav.menu': 'Menu',
      'nav.close': 'Close',
      'nav.home': 'Home',
      'nav.activity': 'Activity',
      'nav.resume': 'Resume',
      'nav.now': 'Now',

      'menu.timeLabel': 'Local Time',
      'menu.locationLabel': 'Location',
      'menu.locationValue': 'South Tangerang, ID',
      'menu.langLabel': 'Language',

      'hero.scroll': 'Scroll',

      'explore.label': 'Explore',
      'explore.title': 'Select a Chapter',
      'explore.gallery': 'Gallery',
      'explore.achievement': 'Achievement',
      'explore.about': 'About Me',
      'explore.backTop': 'Back to Top',

      'view.back': 'Back',
      'achievement.note': 'Stay tuned.',

      'about.eyebrow': 'Profile',
      'about.bio1': 'Muhammad Fathi Adhya Massaid was born in Garut, West Java, on December 5, 2003, and currently resides in South Tangerang, Banten. A graduate of SMAN CMBBS, he is currently pursuing a double degree in English Literature at Universitas Pamulang and Islamic Economics at Universitas Terbuka.',
      'about.bio2': 'Alongside his studies, he founded 3AM, an independent made-to-order beverage and dessert label built around a minimalist identity. The same preference for simplicity carries over into the understated web projects he develops.',
      'about.bio3': 'He also devotes time to studying chess, drawn to the discipline, precision, and analytical depth behind the game.',
      'about.caption': 'Sudimara, 2026',

      'cv.navEdu': 'Education',
      'cv.navExp': 'Experience',
      'cv.navProj': 'Projects',
      'cv.navProg': 'Programs',
      'cv.navSkills': 'Skills',
      'cv.navAch': 'Achievements',

      'cv.eduHeading': 'Education',
      'cv.edu1Period': '2024 - Present',
      'cv.edu1Role': 'Bachelor of English Literature (S1)',
      'cv.edu1Desc': 'Faculty of Letters · Current GPA: 3.75 · Double Degree',
      'cv.edu2Period': '2023 - Present',
      'cv.edu2Role': 'Bachelor of Islamic Economics (S1)',
      'cv.edu2Desc': 'Distance Learning (UPBJJ Jakarta) · Double Degree',
      'cv.edu3Role': 'Science Program (MIPA)',
      'cv.edu3Desc': 'Senior High School',
      'cv.edu4Role': 'Junior High School',
      'cv.edu4Desc': 'Integrated Islamic Junior High School',
      'cv.edu5Role': 'Elementary School (Grades 5 - 6)',
      'cv.edu5Desc': 'Integrated Islamic Elementary School',
      'cv.edu6Role': 'Elementary School (Grades 1 - 4)',
      'cv.edu6Desc': 'Integrated Islamic Elementary School (now SD Abu Hurairah Islamic School)',

      'cv.expHeading': 'Experience',
      'cv.exp1Period': 'Ongoing',
      'cv.exp1Role': 'Founder & Managing Owner',
      'cv.exp1Desc': 'Founded and manage an independent made-to-order mango beverage and dessert label, overseeing product development, minimalist brand identity, production, and operational logistics.',
      'cv.exp2Period': '2025 - 2026',
      'cv.exp2Role': 'Zakat Ambassador',
      'cv.exp2Desc': 'Scholarship recipient and ambassador under Unit Pengumpul Zakat (UPZ) Lembaga Kajian Keagamaan Universitas Pamulang, supporting education, socialization, fundraising, distribution, and community empowerment programs.',
      'cv.exp3Role': 'Committee Member',
      'cv.exp3Period': '3 Dec 2026',
      'cv.exp3Org': 'Kajian Pelatihan Pemuliaan Jenazah · UPZ & LKK Universitas Pamulang',
      'cv.exp3Desc': 'Served as a committee member for the funeral rites training session themed "Bekal Mengantar Kepulangan: Tata Cara Memandikan, Mengkafani, Menyalatkan, dan Menguburkan Jenazah."',
      'cv.exp4Role': 'Committee Member',
      'cv.exp4Org': 'Seminar Keagamaan · LKK Universitas Pamulang',
      'cv.exp4Desc': 'Served as a committee member for the religious seminar themed "Hak Asasi Manusia dalam Bingkai Iman: Merajut Keberagaman, Merawat Kemanusiaan."',
      'cv.exp5Role': 'Organizing Committee Member',
      'cv.exp5Org': 'PHBI Masjid Darul Ulum · LKK Universitas Pamulang',
      'cv.exp5Desc': 'Served on the organizing committee for the Islamic holiday commemoration (PHBI) organized by LKK Universitas Pamulang, themed "Aktualisasi Akhlak Nabi Muhammad SAW: Mengintegrasikan Religiositas dan Humanisme Menuju Peradaban Unggul."',
      'cv.exp6Role': 'Committee Member',
      'cv.exp6Period': '21 May 2026',
      'cv.exp6Org': 'Seminar Nasional Keagamaan · LKK Universitas Pamulang',
      'cv.exp6Desc': 'Served as a committee member for the national religious seminar themed "Harmonisasi Lintas Iman: Reorientasi Nilai-Nilai Religiusitas untuk Menjawab Tantangan Peradaban Modern."',
      'cv.exp7Role': 'Committee Member',
      'cv.exp7Org': 'The 2nd International Conference on Religion · LKK Universitas Pamulang',
      'cv.exp7Desc': 'Contributed as a committee member for the conference organized by the Institute for Religious Studies, Pamulang University, themed "Moderate Religion for Sustainable Peace and Shared Humanity."',

      'cv.projHeading': 'Projects & Works',
      'cv.proj1Title': 'MFAM Personal Portfolio',
      'cv.proj1Org': 'Web Development · HTML, CSS, JavaScript',
      'cv.proj1Desc': 'Designed and built a minimalist dark-editorial portfolio website from scratch featuring parallax transitions, bilingual EN/ID support, real-time clock and location detection, and a monthly photo gallery with lightbox, deployed via GitHub Pages.',
      'cv.proj2Title': 'Client Portfolio Website',
      'cv.proj2Org': 'Social Media & Property Marketing · HTML, CSS, JavaScript',
      'cv.proj2Desc': 'Built a monochrome portfolio website from scratch for a social media and creative property marketing specialist, featuring case study modals, 9:16 video reel previews, and WhatsApp inquiry integration.',
      'cv.proj3Title': 'Pragmatics Research Proposal',
      'cv.proj3Org': 'Academic Research · Linguistics',
      'cv.proj3Desc': 'Authored a research proposal examining conversational implicature and pragmatic strategies in contemporary hip-hop lyrics, formatted in APA 7th edition.',
      'cv.proj4Title': 'Critical Film Review: I Swear (2025)',
      'cv.proj4Org': 'Literary Appreciation (05SIGM002) · Class Showcase',
      'cv.proj4Desc': 'Wrote a critical review analyzing pragmatic and semiotic dissonance and the social model of disability for publication in the class showcase.',
      'cv.proj5Title': '3AM International Expansion Proposal',
      'cv.proj5Org': 'Business Strategy & Logistics',
      'cv.proj5Desc': 'Drafted a market expansion and export logistics proposal targeting Japan and South Korea for 3AM mango beverages.',

      'cv.progHeading': 'Programs & Seminars',
      'cv.prog1Role': 'PUP & UnPam International Community Outreach and Academic Exchange',
      'cv.prog1Org': 'Polytechnic University of the Philippines & Universitas Pamulang',
      'cv.prog1Desc': 'Participated in a joint international academic exchange and community outreach seminar organized by PUP College of Arts and Letters and Universitas Pamulang Fakultas Sastra.',
      'cv.prog2Role': 'ISharing 01: Digital Financial Literacy',
      'cv.prog2Org': 'Webinar · Certificate of Participation',
      'cv.prog2Desc': 'Completed an introductory webinar session focused on digital financial literacy.',

      'cv.skillsHeading': 'Skills & Languages',
      'cv.skill1Label': 'Writing & Research',
      'cv.skill1Val': 'Academic Writing · Literary & Pragmatic Analysis · English-Indonesian Translation · APA 7th Edition · Film Criticism',
      'cv.skill2Label': 'Web & Visual',
      'cv.skill2Val': 'HTML · CSS · JavaScript · GitHub Pages · Editorial Curation · Photography',
      'cv.skill3Label': 'Business & Operations',
      'cv.skill3Val': 'Brand Identity · Product Development · Small Business Operations · Logistics Planning',
      'cv.skill4Label': 'Languages',
      'cv.skill4Val': 'Indonesian (Native) · English (Proficient) · Uzbek (Learning)',

      'cv.achHeading': 'Achievements',
      'cv.ach1Title': "2nd Place · Men's Team Rapid Chess",
      'cv.ach1Period': '29 Aug - 5 Sep 2026',
      'cv.ach1Org': 'POMPROV VIII Banten · Cilegon',
      'cv.ach1Desc': "Awarded 2nd place in the Men's Team Rapid Chess category at Pekan Olahraga Mahasiswa Provinsi (POMPROV) VIII Banten in Cilegon.",

      'lightbox.close': 'Close',
    },
    id: {
      'nav.menu': 'Menu',
      'nav.close': 'Tutup',
      'nav.home': 'Beranda',
      'nav.activity': 'Aktivitas',
      'nav.resume': 'Resume',
      'nav.now': 'Saat Ini',

      'menu.timeLabel': 'Waktu Lokal',
      'menu.locationLabel': 'Lokasi',
      'menu.locationValue': 'Tangerang Selatan, ID',
      'menu.langLabel': 'Bahasa',

      'hero.scroll': 'Gulir',

      'explore.label': 'Jelajahi',
      'explore.title': 'Pilih Bagian',
      'explore.gallery': 'Galeri',
      'explore.achievement': 'Pencapaian',
      'explore.about': 'Tentang Saya',
      'explore.backTop': 'Kembali ke Atas',

      'view.back': 'Kembali',
      'achievement.note': 'Nantikan segera.',

      'about.eyebrow': 'Profil',
      'about.bio1': 'Muhammad Fathi Adhya Massaid lahir di Garut, Jawa Barat, pada 5 Desember 2003, dan kini berdomisili di Tangerang Selatan, Banten. Ia merupakan lulusan SMAN CMBBS yang saat ini sedang menempuh pendidikan double degree di bidang Sastra Inggris di Universitas Pamulang dan Ekonomi Syariah di Universitas Terbuka.',
      'about.bio2': 'Di samping itu, ia merintis 3AM, sebuah label minuman dan dessert made-to-order independen yang mengusung identitas visual minimalis. Ketertarikan yang sama terhadap kesederhanaan turut tercermin dalam proyek web fungsional yang ia kembangkan.',
      'about.bio3': 'Ia juga meluangkan waktu untuk mendalami catur, tertarik pada disiplin, ketelitian, serta kedalaman analisis yang ditawarkan permainan tersebut.',
      'about.caption': 'Sudimara, 2026',

      'cv.navEdu': 'Pendidikan',
      'cv.navExp': 'Pengalaman',
      'cv.navProj': 'Proyek',
      'cv.navProg': 'Program',
      'cv.navSkills': 'Keahlian',
      'cv.navAch': 'Pencapaian',

      'cv.eduHeading': 'Pendidikan',
      'cv.edu1Period': '2024 - Sekarang',
      'cv.edu1Role': 'S1 Sastra Inggris',
      'cv.edu1Desc': 'Fakultas Sastra · IPK saat ini: 3.75 · Double Degree',
      'cv.edu2Period': '2023 - Sekarang',
      'cv.edu2Role': 'S1 Ekonomi Syariah',
      'cv.edu2Desc': 'Pembelajaran Jarak Jauh (UPBJJ Jakarta) · Double Degree',
      'cv.edu3Role': 'Program MIPA',
      'cv.edu3Desc': 'Sekolah Menengah Atas',
      'cv.edu4Role': 'Sekolah Menengah Pertama',
      'cv.edu4Desc': 'SMP Islam Terpadu',
      'cv.edu5Role': 'Sekolah Dasar (Kelas 5 - 6)',
      'cv.edu5Desc': 'SD Islam Terpadu',
      'cv.edu6Role': 'Sekolah Dasar (Kelas 1 - 4)',
      'cv.edu6Desc': 'SD Islam Terpadu (kini SD Abu Hurairah Islamic School)',

      'cv.expHeading': 'Pengalaman',
      'cv.exp1Period': 'Berjalan',
      'cv.exp1Role': 'Pendiri & Pengelola',
      'cv.exp1Desc': 'Merintis dan mengelola label minuman serta dessert mangga made-to-order independen, mencakup pengembangan produk, identitas merek minimalis, produksi, dan logistik operasional.',
      'cv.exp2Period': '2025 - 2026',
      'cv.exp2Role': 'Duta Zakat',
      'cv.exp2Desc': 'Penerima beasiswa dan duta di bawah Unit Pengumpul Zakat (UPZ) Lembaga Kajian Keagamaan Universitas Pamulang yang berperan dalam edukasi, sosialisasi, penghimpunan, pendistribusian, dan pemberdayaan.',
      'cv.exp3Role': 'Anggota Panitia',
      'cv.exp3Period': '3 Des 2026',
      'cv.exp3Org': 'Kajian Pelatihan Pemuliaan Jenazah · UPZ & LKK Universitas Pamulang',
      'cv.exp3Desc': 'Bertugas sebagai panitia dalam Kajian Pelatihan Pemuliaan Jenazah bertema "Bekal Mengantar Kepulangan: Tata Cara Memandikan, Mengkafani, Menyalatkan, dan Menguburkan Jenazah."',
      'cv.exp4Role': 'Anggota Panitia',
      'cv.exp4Org': 'Seminar Keagamaan · LKK Universitas Pamulang',
      'cv.exp4Desc': 'Bertugas sebagai panitia pada Seminar Keagamaan bertema "Hak Asasi Manusia dalam Bingkai Iman: Merajut Keberagaman, Merawat Kemanusiaan."',
      'cv.exp5Role': 'Panitia Pelaksana',
      'cv.exp5Org': 'PHBI Masjid Darul Ulum · LKK Universitas Pamulang',
      'cv.exp5Desc': 'Terlibat sebagai panitia pelaksana kegiatan Peringatan Hari Besar Islam (PHBI) yang diselenggarakan oleh LKK Universitas Pamulang dengan tema "Aktualisasi Akhlak Nabi Muhammad SAW: Mengintegrasikan Religiositas dan Humanisme Menuju Peradaban Unggul."',
      'cv.exp6Role': 'Anggota Panitia',
      'cv.exp6Period': '21 Mei 2026',
      'cv.exp6Org': 'Seminar Nasional Keagamaan · LKK Universitas Pamulang',
      'cv.exp6Desc': 'Bertugas sebagai panitia pada Seminar Nasional Keagamaan bertema "Harmonisasi Lintas Iman: Reorientasi Nilai-Nilai Religiusitas untuk Menjawab Tantangan Peradaban Modern."',
      'cv.exp7Role': 'Anggota Panitia',
      'cv.exp7Org': 'The 2nd International Conference on Religion · LKK Universitas Pamulang',
      'cv.exp7Desc': 'Berkontribusi sebagai panitia pada konferensi internasional bertema "Moderate Religion for Sustainable Peace and Shared Humanity."',

      'cv.projHeading': 'Proyek & Karya',
      'cv.proj1Title': 'Portofolio Pribadi MFAM',
      'cv.proj1Org': 'Pengembangan Web · HTML, CSS, JavaScript',
      'cv.proj1Desc': 'Merancang dan membangun situs portofolio editorial gelap minimalis dari nol dengan transisi parallax, dukungan dwibahasa EN/ID, jam dan lokasi real-time, serta galeri foto bulanan dengan lightbox di GitHub Pages.',
      'cv.proj2Title': 'Situs Portofolio Klien',
      'cv.proj2Org': 'Social Media & Property Marketing · HTML, CSS, JavaScript',
      'cv.proj2Desc': 'Membangun situs portofolio monokrom dari nol untuk spesialis media sosial dan pemasaran properti kreatif, lengkap dengan modal studi kasus, pratinjau video reel 9:16, dan integrasi WhatsApp.',
      'cv.proj3Title': 'Proposal Riset Pragmatik',
      'cv.proj3Org': 'Riset Akademik · Linguistik',
      'cv.proj3Desc': 'Menyusun proposal penelitian mengenai implikatur percakapan dan strategi pragmatik dalam lirik hip-hop kontemporer dengan format sitasi APA edisi ke-7.',
      'cv.proj4Title': 'Ulasan Kritis Film: I Swear (2025)',
      'cv.proj4Org': 'Literary Appreciation (05SIGM002) · Publikasi Kelas',
      'cv.proj4Desc': 'Menulis ulasan kritis yang menelaah disonansi pragmatik dan semiotik serta model sosial disabilitas untuk publikasi kelas.',
      'cv.proj5Title': 'Proposal Ekspansi Internasional 3AM',
      'cv.proj5Org': 'Strategi Bisnis & Logistik',
      'cv.proj5Desc': 'Menyusun proposal ekspansi pasar dan logistik ekspor minuman mangga 3AM dengan target Jepang dan Korea Selatan.',

      'cv.progHeading': 'Program & Seminar',
      'cv.prog1Role': 'PUP & UnPam International Community Outreach and Academic Exchange',
      'cv.prog1Org': 'Polytechnic University of the Philippines & Universitas Pamulang',
      'cv.prog1Desc': 'Berpartisipasi dalam seminar pertukaran akademik dan pengabdian masyarakat internasional bersama PUP College of Arts and Letters dan Fakultas Sastra Universitas Pamulang.',
      'cv.prog2Role': 'ISharing 01: Digital Financial Literacy',
      'cv.prog2Org': 'Webinar · Sertifikat Partisipasi',
      'cv.prog2Desc': 'Mengikuti sesi webinar literasi keuangan digital.',

      'cv.skillsHeading': 'Keahlian & Bahasa',
      'cv.skill1Label': 'Penulisan & Riset',
      'cv.skill1Val': 'Penulisan Akademik · Analisis Sastra & Pragmatik · Penerjemahan Inggris-Indonesia · APA Edisi ke-7 · Kritik Film',
      'cv.skill2Label': 'Web & Visual',
      'cv.skill2Val': 'HTML · CSS · JavaScript · GitHub Pages · Kurasi Editorial · Fotografi',
      'cv.skill3Label': 'Bisnis & Operasional',
      'cv.skill3Val': 'Identitas Merek · Pengembangan Produk · Operasional Usaha Kecil · Perencanaan Logistik',
      'cv.skill4Label': 'Bahasa',
      'cv.skill4Val': 'Bahasa Indonesia (Penutur Asli) · Bahasa Inggris (Mahir) · Bahasa Uzbek (Belajar)',

      'cv.achHeading': 'Pencapaian',
      'cv.ach1Title': 'Juara 2 · Catur Cepat Beregu Putra',
      'cv.ach1Period': '29 Agu - 5 Sep 2026',
      'cv.ach1Org': 'POMPROV VIII Banten · Kota Cilegon',
      'cv.ach1Desc': 'Meraih Juara 2 cabang olahraga Catur Cepat Beregu Putra pada Pekan Olahraga Mahasiswa Provinsi (POMPROV) VIII Banten di Kota Cilegon.',

      'lightbox.close': 'Tutup',
    },
  };

  // =========================================================
  // 3. AMBIL ELEMEN DARI HTML
  // =========================================================
  const body = document.body;
  const stage = document.querySelector('.stage');

  const heroLayer = document.querySelector('.layer-hero');
  const heroImg = document.querySelector('.hero-media img');
  const heroVeil = document.querySelector('.hero-veil');
  const heroContent = document.querySelector('.hero-content');

  const exploreLayer = document.querySelector('.layer-explore');
  const exploreImg = document.querySelector('.explore-media img');

  const indicatorFill = document.querySelector('.indicator-fill');
  const scrollCue = document.querySelector('.scroll-cue');

  const menuOverlay = document.querySelector('.menu-overlay');
  const menuClose = document.querySelector('.menu-close');

  const tickerTrack = document.querySelector('.ticker-track');

  const liveClockEl = document.getElementById('live-clock');
  const liveDateEl = document.getElementById('live-date');
  const locationEl = document.querySelector('[data-i18n="menu.locationValue"]');
  const langButtons = document.querySelectorAll('[data-lang]');

  const viewOverlays = document.querySelectorAll('.view-overlay');

  const galleryView = document.getElementById('view-gallery');
  const galleryScroller = document.querySelector('#view-gallery .gallery-scroll');
  const galleryGrid = document.getElementById('gallery-grid');
  const galleryFilters = document.getElementById('gallery-filters');
  const galleryCountEl = document.getElementById('gallery-count');

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.querySelector('.lightbox-img');
  const lightboxCaption = document.querySelector('.lightbox-caption');
  const lightboxCounter = document.querySelector('.lightbox-counter');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxPrev = document.querySelector('.lightbox-prev');
  const lightboxNext = document.querySelector('.lightbox-next');

  // =========================================================
  // 4. STATE UTAMA
  // =========================================================
  let currentLang = localStorage.getItem('mfam-lang') === 'id' ? 'id' : 'en';
  let activeTimezone = 'Asia/Jakarta';
  let detectedLocation = null;

  let activeView = null;
  let targetProgress = 0;
  let currentProgress = 0;
  const LERP_FACTOR = 0.06;

  const galleryItems = [];
  let currentLightboxIdx = 0;
  // Default buka bulan paling awal (Jul 2026).
  // Kalau mau otomatis buka bulan terbaru, ganti [0] jadi [GALLERY_MONTHS.length - 1]
  let activeGalleryMonth = GALLERY_MONTHS[0]?.id || '';

  const isMenuOpen = () => Boolean(menuOverlay && menuOverlay.classList.contains('is-open'));
  const isLightboxOpen = () => Boolean(lightbox && lightbox.classList.contains('is-open'));

  const syncBodyLock = () => {
    body.classList.toggle('is-locked', Boolean(isMenuOpen() || isLightboxOpen() || activeView));
  };

  // =========================================================
  // 5. HITUNGAN JUMLAH FOTO GALLERY
  // =========================================================
  const updateCounts = () => {
    if (!galleryCountEl) return;
    const total = galleryItems.length;
    const unit = currentLang === 'id' ? 'Foto' : total === 1 ? 'Frame' : 'Frames';
    galleryCountEl.textContent = `${padTwo(total)} ${unit}`;
  };

  // =========================================================
  // 6. JAM, TANGGAL & LOKASI REAL-TIME (ipapi.co + fallback)
  // =========================================================
  const updateClock = () => {
    const now = new Date();
    const dateLocale = currentLang === 'id' ? 'id-ID' : 'en-GB';

    if (liveClockEl) {
      try {
        liveClockEl.textContent = new Intl.DateTimeFormat('en-GB', {
          timeZone: activeTimezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
      } catch {
        liveClockEl.textContent = now.toTimeString().slice(0, 8);
      }
    }

    if (liveDateEl) {
      try {
        liveDateEl.textContent = new Intl.DateTimeFormat(dateLocale, {
          timeZone: activeTimezone,
          weekday: 'short',
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }).format(now);
      } catch {
        liveDateEl.textContent = now.toDateString();
      }
    }
  };

  const detectLocation = async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);

    try {
      const res = await fetch('https://ipapi.co/json/', { signal: controller.signal });
      if (!res.ok) throw new Error('ipapi error');
      const data = await res.json();

      if (data.timezone) activeTimezone = data.timezone;
      if (data.city && data.country_code) {
        detectedLocation = `${data.city}, ${data.country_code}`;
        if (locationEl) locationEl.textContent = detectedLocation;
      }
    } catch {
      // Fallback otomatis ke Tangerang Selatan / Asia/Jakarta
      activeTimezone = 'Asia/Jakarta';
      detectedLocation = null;
    } finally {
      clearTimeout(timer);
      updateClock();
    }
  };

  // =========================================================
  // 7. GANTI BAHASA (EN / ID)
  // =========================================================
  const applyLanguage = (lang) => {
    const safeLang = I18N[lang] ? lang : 'en';
    currentLang = safeLang;
    document.documentElement.lang = safeLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key === 'menu.locationValue' && detectedLocation) {
        el.textContent = detectedLocation;
        return;
      }
      const text = I18N[safeLang][key];
      if (typeof text === 'string') {
        el.textContent = text;
      }
    });

    langButtons.forEach((btn) => {
      const isActive = btn.dataset.lang === safeLang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    localStorage.setItem('mfam-lang', safeLang);
    updateCounts();
    updateClock();
  };

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  // =========================================================
  // 8. TICKER QUOTES (duplikasi otomatis biar loop mulus)
  // =========================================================
  if (tickerTrack && tickerTrack.children.length > 0 && !tickerTrack.dataset.cloned) {
    const originals = Array.from(tickerTrack.children);
    originals.forEach((node) => {
      const clone = node.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      tickerTrack.appendChild(clone);
    });
    tickerTrack.dataset.cloned = 'true';
  }

  // =========================================================
  // 9. TRANSISI SCROLL PARALLAX (PAGE 1 <-> PAGE 2)
  // =========================================================
  const renderStage = (p) => {
    const exploreEased = easeInOutCubic(p);

    if (heroImg) {
      heroImg.style.transform = `scale(${1 + p * 0.09}) translate3d(0, ${p * 5.5}%, 0)`;
    }
    if (heroVeil) {
      heroVeil.style.opacity = (p * 0.88).toFixed(3);
    }
    if (heroContent) {
      heroContent.style.opacity = (1 - clamp(p * 1.48, 0, 1)).toFixed(3);
      heroContent.style.pointerEvents = p > 0.55 ? 'none' : 'auto';
    }
    if (heroLayer) {
      heroLayer.style.pointerEvents = p > 0.55 ? 'none' : 'auto';
    }
    if (exploreLayer) {
      exploreLayer.style.transform = `translate3d(0, ${(1 - exploreEased) * 100}%, 0)`;
      exploreLayer.style.pointerEvents = p > 0.5 ? 'auto' : 'none';
      exploreLayer.setAttribute('aria-hidden', String(p < 0.5));
    }
    if (exploreImg) {
      exploreImg.style.transform = `scale(${1.12 - p * 0.12}) translate3d(0, ${-3 + p * 3}%, 0)`;
    }
    if (indicatorFill) {
      indicatorFill.style.transform = `scaleY(${p.toFixed(4)})`;
    }
  };

  const animateLoop = () => {
    if (!activeView && !isMenuOpen() && !isLightboxOpen()) {
      currentProgress += (targetProgress - currentProgress) * LERP_FACTOR;
      if (Math.abs(targetProgress - currentProgress) < 0.0005) {
        currentProgress = targetProgress;
      }
      renderStage(currentProgress);
    }
    requestAnimationFrame(animateLoop);
  };

  window.addEventListener(
    'wheel',
    (e) => {
      if (activeView || isMenuOpen() || isLightboxOpen()) return;
      if (e.cancelable) e.preventDefault();
      targetProgress = clamp(targetProgress + e.deltaY * 0.0012, 0, 1);
    },
    { passive: false }
  );

  let touchStartY = null;
  window.addEventListener(
    'touchstart',
    (e) => {
      if (activeView || isMenuOpen() || isLightboxOpen()) {
        touchStartY = null;
        return;
      }
      touchStartY = e.touches[0]?.clientY ?? null;
    },
    { passive: true }
  );

  window.addEventListener(
    'touchmove',
    (e) => {
      if (touchStartY === null || activeView || isMenuOpen() || isLightboxOpen()) return;
      const currentY = e.touches[0]?.clientY;
      if (typeof currentY !== 'number') return;
      const deltaY = touchStartY - currentY;
      touchStartY = currentY;
      if (e.cancelable) e.preventDefault();
      targetProgress = clamp(targetProgress + deltaY * 0.0032, 0, 1);
    },
    { passive: false }
  );

  window.addEventListener(
    'touchend',
    () => {
      touchStartY = null;
    },
    { passive: true }
  );

  if (scrollCue) {
    scrollCue.addEventListener('click', () => {
      targetProgress = 1;
    });
  }

  // =========================================================
  // 10. MENU LAYAR PENUH
  // =========================================================
  const openMenu = () => {
    if (!menuOverlay) return;
    menuOverlay.classList.add('is-open');
    menuOverlay.setAttribute('aria-hidden', 'false');
    syncBodyLock();
  };

  const closeMenu = () => {
    if (!menuOverlay) return;
    menuOverlay.classList.remove('is-open');
    menuOverlay.setAttribute('aria-hidden', 'true');
    syncBodyLock();
  };

  document.querySelectorAll('[data-open-menu], .menu-toggle').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openMenu();
    });
  });

  if (menuClose) {
    menuClose.addEventListener('click', closeMenu);
  }

  if (menuOverlay) {
    menuOverlay.addEventListener('click', (e) => {
      if (e.target === menuOverlay) closeMenu();
    });
  }

  // =========================================================
  // 11. SUB-HALAMAN (GALLERY, ACHIEVEMENT, ABOUT, ACTIVITY, DLL)
  // =========================================================
  const clearDirectionClasses = () => {
    body.classList.remove('has-view', 'view-left', 'view-right', 'view-vertical');
    if (stage) {
      stage.classList.remove('view-left', 'view-right', 'view-vertical');
    }
  };

  const openView = (viewName) => {
    if (!viewName) return;
    const nextOverlay =
      document.getElementById(`view-${viewName}`) || document.getElementById(viewName);
    if (!nextOverlay) return;

    closeMenu();
    clearDirectionClasses();

    const dir = nextOverlay.dataset.direction || 'vertical';
    body.classList.add('has-view', `view-${dir}`);
    if (stage) stage.classList.add(`view-${dir}`);

    viewOverlays.forEach((v) => {
      const isTarget = v === nextOverlay;
      v.classList.toggle('is-open', isTarget);
      v.setAttribute('aria-hidden', String(!isTarget));
    });

    activeView = nextOverlay;
    syncBodyLock();
  };

  const closeView = () => {
    viewOverlays.forEach((v) => {
      v.classList.remove('is-open');
      v.setAttribute('aria-hidden', 'true');
    });
    activeView = null;
    clearDirectionClasses();
    syncBodyLock();
  };

  document.querySelectorAll('[data-view]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (el.tagName === 'A') e.preventDefault();
      openView(el.dataset.view);
    });
  });

  document.querySelectorAll('.view-back').forEach((btn) => {
    btn.addEventListener('click', closeView);
  });

  document.querySelectorAll('[data-nav="home"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      closeMenu();
      closeView();
      targetProgress = 0;
    });
  });

  document.querySelectorAll('[data-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = parseFloat(btn.dataset.target);
      if (Number.isNaN(val)) return;
      closeMenu();
      closeView();
      targetProgress = clamp(val, 0, 1);
    });
  });

  // =========================================================
  // 12. LIGHTBOX FOTO GALLERY (dengan fix tombol Close)
  // =========================================================
  const showLightboxSlide = (idx) => {
    if (!galleryItems.length) return;
    currentLightboxIdx = (idx + galleryItems.length) % galleryItems.length;

    const item = galleryItems[currentLightboxIdx];
    const img = item.querySelector('img');
    const caption = item.dataset.caption || img?.alt || '';

    if (lightboxImg && img) {
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = caption;
    }
    if (lightboxCaption) {
      lightboxCaption.textContent = caption;
    }
    if (lightboxCounter) {
      lightboxCounter.textContent = `${padTwo(currentLightboxIdx + 1)} / ${padTwo(galleryItems.length)}`;
    }
  };

  const openLightbox = (idx) => {
    if (!lightbox || !galleryItems.length) return;
    showLightboxSlide(idx);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    syncBodyLock();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    syncBodyLock();
  };

  if (lightboxClose) {
    lightboxClose.addEventListener('click', (e) => {
      e.stopPropagation();
      closeLightbox();
    });
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      showLightboxSlide(currentLightboxIdx - 1);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
      e.stopPropagation();
      showLightboxSlide(currentLightboxIdx + 1);
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (
        e.target === lightbox ||
        e.target.closest('.lightbox-close') ||
        e.target.classList.contains('lightbox-stage') ||
        e.target.classList.contains('lightbox-figure')
      ) {
        closeLightbox();
      }
    });
  }

  // =========================================================
  // 13. GENERATOR GALLERY PER BULAN (SIDEBAR KIRI, TANPA "ALL")
  // =========================================================
  const buildGalleryData = () => {
    const list = [];
    GALLERY_MONTHS.forEach((m) => {
      const folder = m.folder || m.id;
      if (Array.isArray(m.items)) {
        m.items.forEach((item, idx) => {
          list.push({
            monthId: m.id,
            monthLabel: m.label,
            src: `Image/${folder}/${item.file}`,
            caption: item.caption || `${m.label} — ${padTwo(idx + 1)}`,
          });
        });
      } else {
        const prefix = m.prefix || '';
        for (let i = 1; i <= (m.count || 0); i++) {
          const fileNum = prefix ? String(i) : padTwo(i);
          list.push({
            monthId: m.id,
            monthLabel: m.label,
            src: `Image/${folder}/${prefix}${fileNum}.${m.ext || 'jpg'}`,
            caption: (m.captions && m.captions[i - 1]) || `${m.label} — ${padTwo(i)}`,
          });
        }
      }
    });
    return list;
  };

  const allGalleryPhotos = buildGalleryData();

  const renderGallery = (monthId) => {
    if (!galleryGrid) return;
    activeGalleryMonth = monthId || GALLERY_MONTHS[0]?.id || '';

    const filtered = allGalleryPhotos.filter((p) => p.monthId === activeGalleryMonth);

    galleryGrid.innerHTML = filtered
      .map((photo, idx) => {
        const safeCaption = escapeAttr(photo.caption);
        return `
          <button class="gallery-item" type="button" data-caption="${safeCaption}">
            <div class="gallery-frame">
              <img src="${photo.src}" alt="${safeCaption}" loading="lazy">
            </div>
            <div class="gallery-meta">
              <span class="gallery-num">${padTwo(idx + 1)}</span>
              <span class="gallery-caption">${safeCaption}</span>
            </div>
          </button>
        `;
      })
      .join('');

    galleryItems.length = 0;
    galleryItems.push(...Array.from(galleryGrid.querySelectorAll('.gallery-item')));
    galleryItems.forEach((item, idx) => {
      item.addEventListener('click', () => openLightbox(idx));
    });

    updateCounts();

    if (galleryFilters) {
      galleryFilters.querySelectorAll('.gallery-filter-btn').forEach((btn) => {
        const isActive = btn.dataset.month === activeGalleryMonth;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });
    }
  };

  if (galleryFilters) {
    galleryFilters.innerHTML = GALLERY_MONTHS.map(
      (m) =>
        `<button class="gallery-filter-btn" type="button" data-month="${m.id}">${m.label}</button>`
    ).join('');

    galleryFilters.querySelectorAll('.gallery-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderGallery(btn.dataset.month);
        if (galleryScroller) {
          galleryScroller.scrollTop = 0;
        } else if (galleryView) {
          galleryView.scrollTop = 0;
        }
      });
    });
  }

  // =========================================================
  // 14. SHORTCUT KEYBOARD (ESC, PANAH LIGHTBOX & SCROLL)
  // =========================================================
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (isLightboxOpen()) {
        closeLightbox();
      } else if (isMenuOpen()) {
        closeMenu();
      } else if (activeView) {
        closeView();
      }
      return;
    }

    if (isLightboxOpen()) {
      if (e.key === 'ArrowLeft') showLightboxSlide(currentLightboxIdx - 1);
      if (e.key === 'ArrowRight') showLightboxSlide(currentLightboxIdx + 1);
      return;
    }

    if (!isMenuOpen() && !activeView) {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        targetProgress = 1;
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        targetProgress = 0;
      }
    }
  });

  // =========================================================
  // 15. INISIALISASI AWAL
  // =========================================================
  applyLanguage(currentLang);
  renderGallery(activeGalleryMonth);
  renderStage(0);
  updateClock();
  setInterval(updateClock, 1000);
  detectLocation();
  requestAnimationFrame(() => body.classList.add('is-ready'));
  animateLoop();
});

// Fungsi pemuat gambar untuk panel tertentu
function hydrateImages(container) {
  if (!container) return;
  container.querySelectorAll('img[data-src]').forEach((img) => {
    img.src = img.dataset.src;
    img.removeAttribute('data-src');
  });
}

// 1. Muat background Page 2 (Gunung) setelah Hero selesai & browser santai
window.addEventListener('load', () => {
  const loadIdle = () => hydrateImages(document.querySelector('#explore'));
  if ('requestIdleCallback' in window) {
    requestIdleCallback(loadIdle, { timeout: 1500 });
  } else {
    setTimeout(loadIdle, 600);
  }
});

// 2. Muat aset Gallery / About Me tepat saat user menekan tombolnya
document.querySelectorAll('[data-view]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetView = document.getElementById(`view-${btn.dataset.view}`);
    hydrateImages(targetView);
  });
});
