// ========== DATA ARTIKEL (SESUAI DENGAN YANG ANDA BERIKAN) ==========
const articles = [
    {
        id: 1,
        title: " Kisah toleransi torang samua basudara di Manado",
        category: "Inspiratif",
        summary: "#TrenSosial: Kisah toleransi torang samua basudara di Manado",
        fullText: "Berita, yang dipublikasikan Senin (12/01) lalu, menceritakan jemaah masjid dan gereja yang saling membantu di Manado. Di sana, ada istilah populer torang samua basudara yang berarti kita semua bersaudara, kata Muchlis Musiran, Ketua Badan Takmirul Masjid At-Taqwa, Kelurahan Perkamil Manado, dalam wawancara dengan kontributor BBC Yongke Londa. Walaupun di kelurahan ini hanya ada satu masjid, yakni masjid At-Taqwa, yang dikelilingi oleh beberapa gereja, tapi alhamdulilah kerukunan umat beragama di sini sejak dahulu sampai saat ini sangat akrab. Satu sama lain saling mengunjungi saat hari raya keagamaan. kata Muklis. Kami saling bergantian melakukan penjagaan di rumah-rumah ibadah saat hari raya. Ketika Idul Fitri, masjid kami turut dijaga oleh umat Kristen, begitupun sebaliknya saat ibadah Natal dan Tahun Baru, kami dari umat Muslim turut membantu pengamanan di gereja-gereja sekitar. Hal ini sejalan dengan slogan kita di Sulawesi Utara yaitu torang samua basudara, tambahnya.",
        imageUrl: "https://ichef.bbci.co.uk/ace/ws/640/amz/worldservice/live/assets/images/2015/01/12/150112094707_mosque_manado_640x360_yongkelonda.jpg.webp",
        imageIcon: "fas fa-school"
    },
    {
        id: 2,
        title: "Toleransi dan Kota Manado",
        category: "Edukasi",
        summary: "Masyarakat Manado hidup rukun meski berbeda agama dan suku. Pelajaran berharga untuk semua.",
        fullText: "Mendengar kota manado kita barangkali dengan secara refleks teringat perihal alamnya yang indah, wanitanya yang cantik jelita, dan kuliner yang menggugah selera. Tidak hanya itu, selain terkenal dengan alamnya yang indah, manado juga mempunyai kekayaan lain yang itu sampai hari ini masih terjaga dan terawat hingga kini. Kekayaan itu bernama kemajemukan. Perihal kemejemukan, itu sudah menjadi rahasia umum bahwa masyarakat yang hidup di kota manado memang hidup berdampingan dengan segala perbedaan, baik tradisi, budaya, bahkan aliran kepercayaan. Tetapi menariknya, dari berbagai perbedaan itu justru kota manado bisa hidup aman dan damai. Ya! Manado hari ini termasuk kota dengan angka toleransi yang cukup tinggi di bandingkan dengan kota-kota lain di sulawesi, bahkan di pulau jawa, dan semuanya itu tidak terjadi begitu saja, ada hal yang membuat kenapa kemudian kota manado bisa bertahan di tengah perbedaan yang berbagai macam itu. Dan justru hal-hal itulah yang barangkali tidak menjadi populer di khalayak ramai, hal itu adalah soal adanya kesadaran bahwa kita memang berbeda, perjumpaan yang terus berulang dengan sahabat-sahabat berbeda keyakinan, dan jalinan kekeluargaan yang telah banyak terikat dengan berbeda latar belakang. Perbedaan sebagai fakta. Di kota manado, kesadaran-kesadaran perihal bahwa kita ini memang berbeda itulah yang selalu menjadi tugas bersama untuk di sampaikan ke khalayak ramai. Kita di manado, mempunyai tradisi bakudapa (bertemu), bacirita (berbicara), dan basudara (bersaudara). Tradisi ini bisa kita temukan di ruang-ruang santai bahkan sampai ke ruang-ruang formal sekalipun.",
        imageUrl: "https://assets.kompasiana.com/items/album/2019/08/22/images-5d5d9e010d8230308d2a7113.jpg?t=o&v=770",
        imageIcon: "fas fa-school"
    },
    {
        id: 3,
        title: "Kota Paling Toleran, Manado Rumah Kita Bersama",
        category: "Inspiratif",
        summary: "Kota Paling Toleran, Manado Rumah Kita Bersama",
        fullText: "TINGGINYA toleransi antarumat beragama di Kota Manado menuai apresiasi dari Wakil Presiden (Wapres) Republik Indonesia Jusuf Kalla. Menurut JK, sapaan akrab Wapres, Manado memiliki kelebihan dibandingkan daerah lainnya. Daerah ini dikenal sebagai daerah dengan tingkat kerukunan umat beragama paling tinggi.Salah satu kelebihan Manado yang tidak dimiliki daerah lain yakni kerukunan dan sikap hidup toleran masyarakatnya, puji JK dalam pembukaan Sidang Majelis Sinode GMIM ke-79, di Grand Kawamua Convention City (GKIC), Manado, Senin (19/3/2018) pekan lalu. Apresiasi serupa terlontar dari mulut Duta Besar Amerika Serikat untuk Indonesia Joseph Donovan Jr. Donovan mengakui Manado merupakan daerah potensial dengan sejumlah keunggulan. Salah satunya toleransi masyarakat yang sangat kental dan sulit ditemui di tempat lain di Indonesia, tutur Donovan.",
        imageUrl: "https://a-cdn.sindonews.net/dyn/732/content/2018/03/26/193/1292696/kota-paling-toleran-manado-rumah-kita-bersama-LcW-thumb.jpg",
        imageIcon: "fas fa-heart"
    },
    {
        id: 4,
        title: "Toleransi di Manado Terbaik, Djafar Alkatiri: Wajib Diteruskan",
        category: "Reflektif",
        summary: "Toleransi di Manado Terbaik, Djafar Alkatiri: Wajib Diteruskan",
        fullText: "manado — perayaan idul fitri 1440 h yang telah lewat menjadi bukti bahwa hidup dalam toleransi adalah ciri khas orang manado. dibuktikan dengan antusiasnya orang manado non muslim untuk turut serta menjaga umat muslim yang sedang sholat idul fitri. “itu buktinya betapa toleransi di manado terbaik dan adalah bagian hidup yang tentunya harus dijaga dan diteruskan kepada generasi selanjutnya, persatuan ini yang menjadikan kita kuat,” ujar djafar alkatiri, anggota dpd ri terpilih kepada beritamanado.com di rumah pribadinya. selain itu, antusias terlihat tak hanya saat menjaga jalannya ibadah, tapi semangat toleransi tersebut juga terlihat saat silaturahmi yang tidak mengenal suku, ras dan agama tetapi melihat sesama sebagai keluarga dalam bingkai negara kesatuan republik indonesia (nkri).",
        imageUrl: "https://teropongsulut.com/wp-content/uploads/2024/03/received_8066985026663420.jpeg",
        imageIcon: "fas fa-handshake"
    },
    {
        id: 5,
        title: "Taman Ini Bukti Toleransi Tinggi Masyarakat Manado",
        category: "Kisah Nyata",
        summary: "Manado, Sebagai kota yang dikenal dengan toleransinya,",
        fullText: "Manado, BeritaManado.com Sebagai kota yang dikenal dengan toleransinya, Manado merupakan kota yang paling toleran antar agama di Indonesia. Hal ini dibuktikan pada saat suatu agama mengadakan hari raya, agama lain menghormati bahkan ikut menjaga serta beracara bersama sebagai bentuk toleransi antar umat beragama. Salah satunya terlihat di lapangan spartak Tikala, tepat di depan kantor Walikota Manado, selalu terpasang ornamen-ornamen keagamaan, seperti pohon Natal pada perayaan Natal, ketupat pada perayaan Ramadhan, Nyepi, Waisak dan lain-lain ditata rapi di tengah taman. Pantauan BeritaManado.com, Senin (11/3/2019), di lapangan Tikala, terdapat ornamen Nyepi, hari raya agama Hindhu, yang masih terpasang sampai saat ini.",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQItdwWXrQzkJVTyYT9V3nRUlaGxg3HAuRDA&s",
        imageIcon: "fas fa-school"
    },
    {
        id: 6,
        title: "Mengenal Klenteng Ban Hing Kiong dan berbagai tempat ibadah sehingga merasakan atmosfer kerukunan dan toleransi yang kental di Kota Manado",
        category: "Inspiratif",
        summary: "Toleransi di Kota Manado sudah ada sejak lama",
        fullText: "Toleransi di Kota Manado sudah ada sejak lama. Di kota ini hidup beragam suku, agama, dan ras. Kesemuanya hidup saling berdampingan dan akhirnya menjadi identitas kerukunan Kota Manado. Sejarah juga sudah membuktikan bahwa, masyarakat Manado lahir dari pondasi agama yang kuat, salah satunya Konghucu. Dari umat Konghucu kemudian dibangun tahun sebuah Klenteng Ban Hing Kiong yang sudah ada sejak tahun 1819. Klenteng Ban Hing Kiong merupakan salah satu tempat ibadah yang penting bagi umat Konghucu di Kota Manado. Klenteng ini menjadi simbol toleransi dan kerukunan antarumat beragama di kota ini.",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK0H4Np7LtDSxoqHU7lHLuggMZD44RLE7jdw&s",
        imageIcon: "fas fa-school"
    },
    {
        id: 7,
        title: "Harmoni di Tengah Perbedaan: Pura Jagadhita Manado",
        category: "Inspiratif",
        summary: "Di tengah keberagaman Kota Manado, berdiri sebuah simbol nyata toleransi",
        fullText: "Di tengah keberagaman Kota Manado, berdiri sebuah simbol nyata toleransi dan keharmonisan: Pura Jagadhita yang berdampingan dengan gereja GMIM, gereja Katolik, dan juga masjid. Keberadaan tempat-tempat ibadah yang berbeda dalam satu kawasan ini bukan sekadar kebetulan, tetapi menjadi bukti hidup bahwa perbedaan dapat berjalan beriringan dalam damai. Setiap hari, masyarakat di sekitar kawasan ini menjalani aktivitas seperti biasa. Namun yang membuatnya istimewa adalah suasana saling menghormati yang terasa kuat. Ketika umat Hindu melaksanakan persembahyangan di Pura Jagadhita, umat dari agama lain tetap menjaga ketenangan lingkungan. Begitu juga saat ibadah Minggu di gereja atau salat di masjid, semua pihak menunjukkan sikap saling menghargai. Pada momen hari raya keagamaan, nilai kebersamaan ini semakin terlihat. Warga sekitar, tanpa memandang agama, sering ikut membantu menjaga keamanan, mengatur parkir, atau sekadar memastikan acara berjalan lancar. Tidak ada rasa curiga atau pembatas, yang ada justru semangat gotong royong dan rasa saling memiliki. Kisah ini menunjukkan bahwa harmoni bukanlah sesuatu yang datang dengan sendirinya, tetapi dibangun dari kebiasaan kecil: menghargai, memahami, dan peduli terhadap sesama. Perbedaan keyakinan tidak menjadi penghalang, melainkan menjadi kekayaan yang memperkuat hubungan antarwarga.",
        imageUrl: "https://zjglidcehtsqqqhbdxyp.supabase.co/storage/v1/object/public/atourin/images/destination/manado/pura-jagadhita-taas-manado-profile1645955920.jpeg?x-image-process=image/resize,p_100,limit_1/imageslim",
        imageIcon: "fas fa-school"
    },
    {
        id: 8,
        title: "Harmoni Idul Fitri: Ketika Umat Kristen Menjaga Saudaranya",
        category: "Inspiratif",
        summary: "Di sebuah sudut kota Manado, suasana Idul Fitri selalu terasa istimewa. Bukan hanya karena gema takbir yang menggema sejak malam hari, tetapi juga karena pemandangan yang menyentuh hati: umat Kristen turut hadir menjaga jalannya salat Idul Fitri.",
        fullText: "Di sebuah sudut kota Manado, suasana Idul Fitri selalu terasa istimewa. Bukan hanya karena gema takbir yang menggema sejak malam hari, tetapi juga karena pemandangan yang menyentuh hati: umat Kristen turut hadir menjaga jalannya salat Idul Fitri. Sejak pagi buta, warga mulai berdatangan ke masjid dan lapangan terbuka. Di tengah keramaian itu, terlihat sekelompok pemuda dengan pakaian berbeda—mereka bukan bagian dari jamaah yang akan salat, melainkan berdiri di sekitar area, mengatur parkir, membantu menyeberangkan orang tua, dan memastikan semua berjalan aman. Mereka adalah umat Kristen yang dengan sukarela menjaga saudara-saudara Muslim mereka. Bagi masyarakat setempat, hal ini bukan sesuatu yang luar biasa, melainkan sudah menjadi kebiasaan yang diwariskan dari generasi ke generasi. Semangat “torang samua basudara” bukan hanya slogan, tetapi benar-benar hidup dalam tindakan sehari-hari.",
        imageUrl: "https://cdn.antaranews.com/cache/1200x800/2014/07/20140728malam-takbiran-jakarta-270714-kye-1.jpg.webp",
        imageIcon: "fas fa-school"
    },
    {
        id: 9,
        title: "Manado: Kota Seribu Gereja yang Hidup dalam Harmoni",
        category: "Inspiratif",
        summary: "Kota Manado sering dijuluki sebagai “Kota Seribu Gereja.” Julukan ini bukan sekadar kiasan, tetapi menggambarkan kenyataan bahwa rumah ibadah umat Kristen tersebar luas di hampir setiap sudut kota. Gereja bukan hanya menjadi tempat ibadah, tetapi juga pusat kehidupan sosial, pendidikan, dan kebersamaan masyarakat.",
        fullText: "Kota Manado sering dijuluki sebagai “Kota Seribu Gereja.” Julukan ini bukan sekadar kiasan, tetapi menggambarkan kenyataan bahwa rumah ibadah umat Kristen tersebar luas di hampir setiap sudut kota. Gereja bukan hanya menjadi tempat ibadah, tetapi juga pusat kehidupan sosial, pendidikan, dan kebersamaan masyarakat.Namun, yang membuat Manado istimewa bukan hanya banyaknya gereja. Di tengah dominasi tersebut, masyarakat tetap hidup berdampingan dengan pemeluk agama lain—Islam, Hindu, Buddha, hingga Konghucu—dalam suasana yang damai. Inilah yang menjadikan Manado tidak hanya dikenal sebagai Kota Seribu Gereja, tetapi juga sebagai salah satu simbol toleransi di Indonesia. Setiap hari Minggu, aktivitas ibadah di gereja berlangsung dengan khusyuk. Jalan-jalan sekitar gereja menjadi ramai, tetapi tetap tertib. Di saat yang sama, kehidupan masyarakat lain tetap berjalan normal. Tidak ada rasa terganggu, karena sudah tertanam kesadaran bahwa setiap orang memiliki hak untuk beribadah.",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5lb2rNeW6JbiAAm4xEkI7FBjxjiXGqhRN6Q&s",
        imageIcon: "fas fa-school"
    },
];

// Data Video
const videoData = [
    { id: 1, title: "perbedaan kota manado dengan daerah lain", label: "Harmoni Sosial", url: "https://www.tiktok.com/@picabotol__/video/7625860282102975752", thumbIcon: "fab fa-tiktok" },
    { id: 2, title: "punca acara konghucu yang dipadukan dengan harmoni", label: "Memperluas sudut pandang", url: "https://www.instagram.com/reel/DVdF4uTEZde/", thumbIcon: "fab fa-instagram" },
    { id: 3, title: "malam takbiran dikawal oleh umat berbeda agama", label: "Memperluas sudut pandang", url: "https://www.instagram.com/reel/DWHKRUMEXi1/", thumbIcon: "fab fa-instagram" },
    { id: 4, title: "Wujud Toleransi Umat Kristiani Saat Idul Fitri di Manado", label: "Edukasi Empati", url: "https://www.youtube.com/watch?v=IvApRgLsHzQ", thumbIcon: "fab fa-youtube" }
];

// ========== 20 SKENARIO DHARMA ==========
const dharmaScenariosRaw = [
    {
        id: 1,
        title: "🙏 Perbedaan Agama di Lingkungan Sekolah",
        desc: "Di kelasmu, seorang teman yang beragama berbeda mendapat ejekan karena sedang menjalankan ibadah. Beberapa siswa menertawakannya. Kamu berada di dekat situasi itu.",
        options: [
            { text: "Menegur teman yang mengejek dan mendukung teman yang diolok", score: 20, feedback: "Tindakan ini mencerminkan dharma karena berani membela kebenaran dan menunjukkan empati. Kamu menciptakan lingkungan yang aman bagi semua orang tanpa memandang agama. 🌟" },
            { text: "Diam saja dan pura-pura tidak melihat", score: 10, feedback: "Sikap netral ini tidak memperburuk situasi, namun dharma mengajarkan kita untuk berani membela yang lemah. Coba lebih aktif dalam menciptakan keadilan. 🍃" },
            { text: "Ikut tertawa agar tidak dianggap berbeda", score: 0, feedback: "Menyakiti perasaan orang lain demi diterima kelompok bukanlah jalan dharma. Kebijaksanaan sejati adalah ketika kita bisa berdiri di sisi kebenaran. 🌱" }
        ]
    },
    {
        id: 2,
        title: "🏫 Bullying karena Perbedaan Suku",
        desc: "Seorang siswa pindahan dari Papua sering diejek karena logat dan warna kulitnya. Hari ini dia terlihat sangat murung dan hampir menangis di belakang kelas.",
        options: [
            { text: "Menghampiri dan menanyakan keadaannya, lalu mengajaknya bicara dengan guru BK", score: 20, feedback: "Tindakan ini mencerminkan dharma: empati, keberanian moral, dan kepedulian. Kamu menjadi cahaya bagi yang membutuhkan pertolongan. ✨" },
            { text: "Hanya diam dan berdoa semoga dia baik-baik saja", score: 10, feedback: "Kepedulianmu ada, namun dharma mendorong tindakan nyata. Keberanian untuk bertindak adalah wujud tanggung jawab moral. 📖" },
            { text: "Ikut bergabung dengan pelaku bullying agar tidak menjadi target berikutnya", score: 0, feedback: "Menjadi bagian dari ketidakadilan hanya melanggengkan penderitaan. Dharma mengajarkan untuk melawan ketidakbenaran, bukan ikut menyebarkannya. 🍂" }
        ]
    },
    {
        id: 3,
        title: "📱 Cyberbullying di Grup Kelas",
        desc: "Di grup WhatsApp kelas, seseorang memposting meme yang mengejek temanmu karena pakaian adatnya. Banyak yang bereaksi tertawa, tapi tidak ada yang membela.",
        options: [
            { text: "Menulis pesan bahwa itu tidak sopan dan mengingatkan untuk saling menghormati", score: 20, feedback: "Keberanianmu di dunia digital menunjukkan dharma: kebenaran harus disuarakan di mana pun. Kamu menjadi teladan di era digital. 💻✨" },
            { text: "Hanya melaporkan secara diam-diam ke admin grup", score: 10, feedback: "Langkahmu cukup baik, namun dharma mengajarkan untuk menyuarakan kebenaran secara terbuka dengan cara yang bijaksana. 🤔" },
            { text: "Ikut mengirim stiker tertawa agar terlihat keren", score: 0, feedback: "Mengikuti arus negatif hanya menyakiti orang lain. Dharma mengajarkan kebijaksanaan untuk tidak ikut serta dalam perilaku yang merendahkan. ⚠️" }
        ]
    },
    {
        id: 4,
        title: "🙏 Harmoni di Tengah Perbedaan",
        desc: "Di sebuah kawasan di Manado, terdapat pura, gereja, dan masjid yang berdampingan. Saat hari raya, warga saling membantu menjaga keamanan tanpa memandang agama.",
        options: [
            { text: "🤝 Ikut membantu menjaga tempat ibadah agama lain", score: 20, feedback: "Tindakan ini mencerminkan dharma karena menunjukkan empati dan kebersamaan. Kamu membantu menjaga harmoni dalam masyarakat." },
            { text: "😐 Hanya fokus pada kegiatan sendiri", score: 10, feedback: "Langkahmu cukup baik, namun dharma mengajarkan untuk saling membantu. 🤔" },
            { text: "⚠️ Menghindari interaksi dengan kelompok lain", score: 0, feedback: "" }
        ]
    },
    {
        id: 5,
        title: "Torang Samua Basudara",
        desc: "Di lingkunganmu, saat Idul Fitri, umat Kristen membantu menjaga masjid. Saat Natal, umat Muslim menjaga gereja. Namun ada beberapa orang yang mulai mempertanyakan hal itu dan menganggapnya tidak perlu.",
        options: [
            { text: "Ikut menjaga rumah ibadah agama lain sebagai bentuk kebersamaan", score: 20, feedback: "✨ Kamu menjalankan dharma karena memahami bahwa keamanan dan kedamaian adalah tanggung jawab bersama." },
            { text: "Tidak ikut, tapi tetap menghargai dari jauh", score: 10, feedback: "🌿 Kamu sudah menghargai perbedaan, namun belum berkontribusi aktif." },
            { text: "Menolak dan menganggap itu bukan tanggung jawabmu", score: 0, feedback: "⚠️ Sikap ini dapat memperlemah hubungan sosial." }
        ]
    },
    {
        id: 6,
        title: "Toleransi saat Hari Raya",
        desc: "Saat salat Idul Fitri, kamu melihat teman non-Muslim ikut membantu menjaga keamanan.",
        options: [
            { text: "Menganggap itu hal biasa tanpa respon", score: 10, feedback: "🌿 Tidak merusak, tapi tidak memperkuat." },
            { text: "Mengapresiasi dan ikut membantu saat hari raya mereka", score: 20, feedback: "Dharma terlihat dalam sikap saling membalas kebaikan." },
            { text: "Menganggap itu tidak perlu", score: 0, feedback: "⚠️ Menghambat hubungan harmonis." }
        ]
    },
    {
        id: 7,
        title: "Lapangan Tikala",
        desc: "Di taman kota, terdapat simbol berbagai hari raya agama. Ada orang yang ingin menghapus simbol agama tertentu.",
        options: [
            { text: "Menolak dan membela keberagaman simbol", score: 20, feedback: "✨ Kamu menjaga keadilan sosial." },
            { text: "Diam saja", score: 10, feedback: "🌿 Tidak memperburuk, tapi tidak melindungi." },
            { text: "Mendukung penghapusan", score: 0, feedback: "⚠️ Bisa memicu konflik sosial." }
        ]
    },
    {
        id: 8,
        title: "Perbedaan di Tempat Kerja",
        desc: "Seorang rekan kerja mendapat perlakuan tidak adil karena berbeda keyakinan. Atasan cenderung memihak mayoritas.",
        options: [
            { text: "Mengajak rekan kerja lain untuk membela dan melaporkan ke HRD", score: 20, feedback: "Keberanian kolektifmu mencerminkan dharma dan keadilan sosial! ✊" },
            { text: "Mendukung secara diam-diam tanpa bicara langsung", score: 10, feedback: "Niat baikmu ada, tapi dharma mendorong keberanian menyuarakan kebenaran." },
            { text: "Diam karena takut berdampak pada karirmu", score: 0, feedback: "Ketakutan bisa dimengerti, namun kebenaran butuh keberanian. Coba lebih tegas lain kali." }
        ]
    },
    {
        id: 9,
        title: "Media Sosial dan Ujaran Kebencian",
        desc: "Di linimasa medsos, kamu melihat postingan yang menyerang agama tertentu dengan komentar penuh kebencian.",
        options: [
            { text: "Melaporkan postingan dan mengirim pesan dukungan ke kelompok yang diserang", score: 20, feedback: "Langkah cerdas di dunia digital: melawan kebencian dengan keberanian! 💪" },
            { text: "Mengomentari dengan bijak agar diskusi tetap sehat", score: 10, feedback: "Kritik yang membangun lebih baik daripada diam, namun tetap perlu kewaspadaan." },
            { text: "Mengabaikan karena 'bukan urusan saya'", score: 0, feedback: "Diam bisa diartikan setuju. Suarakan kebenaran saat ada ketidakadilan." }
        ]
    },
    {
        id: 10,
        title: "Diskusi Agama di Kelas",
        desc: "Guru meminta pendapat tentang toleransi. Seorang teman menyampaikan pandangan eksklusif yang menyinggung kelompok lain.",
        options: [
            { text: "Mengangkat tangan dan menyampaikan pentingnya saling menghormati", score: 20, feedback: "Kamu menjadi penengah yang bijak! Dharma mengajarkan dialog yang membangun." },
            { text: "Diam tapi dalam hati tidak setuju", score: 10, feedback: "Diam berarti melepas kesempatan untuk meluruskan. Coba lebih aktif lain kali." },
            { text: "Mendukung pernyataan tersebut agar terlihat sepaham", score: 0, feedback: "Menyetujui ketidakadilan hanya melanggengkan kebencian." }
        ]
    }
];

// ========== DATA LOKASI UNTUK PETA HARMONI ==========
const harmonyLocations = [
    {
        id: 1,
        name: "Pura Jagadhita yang berdampingan dengan gereja GMIM, gereja Katolik, dan juga masjid.",
        lat: 1.4660713035975024,
        lng: 124.85925195338118,
        description: "Di tengah keberagaman Kota Manado, berdiri sebuah simbol nyata toleransi dan keharmonisan: Pura Jagadhita yang berdampingan dengan gereja GMIM, gereja Katolik, dan juga masjid. Keberadaan tempat-tempat ibadah yang berbeda dalam satu kawasan ini bukan sekadar kebetulan, tetapi menjadi bukti hidup bahwa perbedaan dapat berjalan beriringan dalam damai.",
        image: "https://zjglidcehtsqqqhbdxyp.supabase.co/storage/v1/object/public/atourin/images/destination/manado/pura-jagadhita-taas-manado-profile1645955920.jpeg",
        dharmaValues: ["Empati", "Keadilan", "Kebersamaan"],
        articleId: 7,
        scenarioId: 4
    },
    {
        id: 2,
        name: "Klenteng Ban Hing Kiong",
        lat: 1.4940950288706636,
        lng: 124.84479413786944,
        description: "Klenteng tertua di Manado (1819), menjadi simbol toleransi antar umat beragama. Berdampingan dengan masjid dan gereja.",
        image: "https://bisnismanado.com/wp-content/uploads/2023/10/images-4.jpeg",
        dharmaValues: ["Empati", "Kebersamaan", "Kearifan Lokal"],
        articleId: 6,
        scenarioId: 1
    },
    {
        id: 3,
        name: "Lapangan Spartak Tikala",
        lat: 1.4843429275267175,
        lng: 124.84814767202066,
        description: "Taman kota yang menghiasi ornamen hari raya semua agama: Natal, Idul Fitri, Nyepi, Waisak berdampingan menjadi spot foto warga.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQItdwWXrQzkJVTyYT9V3nRUlaGxg3HAuRDA&s",
        dharmaValues: ["Kebersamaan", "Empati", "Keadilan"],
        articleId: 5,
        scenarioId: 8
    },
    {
        id: 4,
        name: "Masjid At-Taqwa Perkamil hidup berdampingan dengan gereja katolik, GPdi, advent dan gmim",
        lat: 1.474513074128939,
        lng: 124.87258826449418,
        description: "Contoh kampung toleransi: hanya satu masjid dikelilingi beberapa gereja, warga saling membantu kegiatan keagamaan.",
        image: "https://ichef.bbci.co.uk/ace/ws/640/amz/worldservice/live/assets/images/2015/01/12/150112094707_mosque_manado_640x360_yongkelonda.jpg.webp",
        dharmaValues: ["Empati", "Keadilan", "Kebersamaan"],
        articleId: 1,
        scenarioId: 6
    },
];

// ========== KONFIGURASI EMAILJS ==========
const EMAILJS_CONFIG = {
    PUBLIC_KEY: "V_aX1bhHehfLH02_z",
    SERVICE_ID: "service_jw64iee",
    TEMPLATE_ID: "template_z1e3np8"
};

if (EMAILJS_CONFIG.PUBLIC_KEY !== "V_aX1bhHehfLH02_z") {
    emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
    console.log("✅ EmailJS initialized with public key");
} else {
    console.warn("⚠️ EmailJS belum dikonfigurasi. Cerita hanya akan disimpan di localStorage.");
}

// ========== FUNGSI PENGIRIMAN EMAIL ==========
async function sendStoryToEmail(storyData) {
    if (EMAILJS_CONFIG.PUBLIC_KEY === "V_aX1bhHehfLH02_z") {
        console.log("📝 EmailJS belum dikonfigurasi. Cerita hanya disimpan di localStorage.");
        return false;
    }
    const templateParams = {
        nama: storyData.nama || "Anonim",
        email: storyData.email || "anonim@dharma.id",
        cerita: storyData.cerita,
        tanggal: new Date(storyData.tanggal).toLocaleString('id-ID')
    };
    try {
        await emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, templateParams);
        console.log("✅ Email berhasil dikirim!");
        return true;
    } catch (error) {
        console.error("❌ Gagal mengirim email:", error);
        return false;
    }
}

// ========== FUNGSI PENGACAKAN PILIHAN ==========
function shuffleOptions(scenario) {
    const shuffledScenario = { ...scenario };
    const originalOptions = [...scenario.options];
    for (let i = originalOptions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [originalOptions[i], originalOptions[j]] = [originalOptions[j], originalOptions[i]];
    }
    shuffledScenario.options = originalOptions;
    return shuffledScenario;
}

function getShuffledScenarios() {
    return dharmaScenariosRaw.map(scenario => shuffleOptions(scenario));
}

// Key localStorage
const STORAGE_KEY = "userStories";
const SIMULASI_STORAGE_KEY = "userScenarios";
const MAX_SCENARIOS = 10;

let currentSessionScenarios = [];
let currentScenarioIndex = 0;
let totalDharmaScore = 0;

// ========== FUNGSI UTILITY ==========
function sanitizeInput(str) {
    if (!str) return '';
    return str.replace(/[<>]/g, function(match) {
        if (match === '<') return '&lt;';
        if (match === '>') return '&gt;';
        return match;
    }).trim();
}

function getStories() {
    const stories = localStorage.getItem(STORAGE_KEY);
    return stories ? JSON.parse(stories) : [];
}

function saveStory(story) {
    const stories = getStories();
    stories.unshift(story);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stories));
    return stories;
}

function storyToScenario(story) {
    const displayName = story.nama || "Pengguna Anonim";
    const shortDesc = story.cerita.length > 200 ? story.cerita.substring(0, 200) + "..." : story.cerita;
    const userOptions = [
        { text: "🤝 Respon Empatik (Mendukung & Memahami)", score: 20, feedback: "Tindakan ini mencerminkan dharma karena empati dan keberanianmu menjadi teladan. ✨" },
        { text: "😐 Respon Netral (Tidak Memihak)", score: 10, feedback: "Sikap netral tidak memperburuk, namun dharma mengajarkan untuk aktif menciptakan kebaikan. 🌿" },
        { text: "⚠️ Respon Negatif (Mengabaikan/Memperparah)", score: 0, feedback: "Mengabaikan situasi bertentangan dengan dharma. Kebijaksanaan sejati adalah menjadi bagian dari solusi. 🍃" }
    ];
    for (let i = userOptions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [userOptions[i], userOptions[j]] = [userOptions[j], userOptions[i]];
    }
    return {
        id: `user_${story.id}`,
        title: `📖 Kisah Nyata: ${displayName}`,
        desc: `"${shortDesc}" — Pengalaman nyata yang dibagikan pada ${new Date(story.tanggal).toLocaleDateString('id-ID')}`,
        isUserStory: true,
        options: userOptions
    };
}

function saveScenarioFromStory(story) {
    const scenario = storyToScenario(story);
    let userScenarios = localStorage.getItem(SIMULASI_STORAGE_KEY);
    userScenarios = userScenarios ? JSON.parse(userScenarios) : [];
    if (!userScenarios.find(s => s.id === scenario.id)) {
        userScenarios.unshift(scenario);
        localStorage.setItem(SIMULASI_STORAGE_KEY, JSON.stringify(userScenarios));
    }
    return userScenarios;
}

function getAllScenarios() {
    const userScenarios = localStorage.getItem(SIMULASI_STORAGE_KEY);
    const userList = userScenarios ? JSON.parse(userScenarios) : [];
    const shuffledDefaults = getShuffledScenarios();
    return [...shuffledDefaults, ...userList];
}

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function initRandomSession() {
    const allScenarios = getAllScenarios();
    const shuffledAll = shuffleArray(allScenarios);
    currentSessionScenarios = shuffledAll.slice(0, MAX_SCENARIOS);
    currentScenarioIndex = 0;
    totalDharmaScore = 0;
    updateProgress();
}

function updateProgress() {
    const progressPercent = ((currentScenarioIndex + 1) / currentSessionScenarios.length) * 100;
    const progressBar = document.getElementById("progressBarFill");
    if (progressBar) progressBar.style.width = `${progressPercent}%`;
    const progressLabel = document.getElementById("progressLabel");
    if (progressLabel) progressLabel.innerHTML = `Skenario ${currentScenarioIndex + 1} dari ${currentSessionScenarios.length}`;
    const scoreDisplay = document.getElementById("totalDharmaScore");
    if (scoreDisplay) scoreDisplay.innerHTML = totalDharmaScore;
}

function showFeedbackAndNext(scenario, option) {
    const container = document.getElementById("simulasiContainer");
    totalDharmaScore += option.score;
    updateProgress();
    
    const feedbackHtml = `
        <div class="simulasi-card ${scenario.isUserStory ? 'user-story' : ''}">
            ${scenario.isUserStory ? '<div class="user-badge"><i class="fas fa-star-of-life"></i> Cerita Nyata dari Pengguna</div>' : ''}
            <h3>${scenario.title}</h3>
            <p>${scenario.desc}</p>
            <div class="feedback-area">
                <strong><i class="fas fa-hand-peace"></i> Dampak Pilihanmu:</strong><br>
                ${option.feedback}<br>
                <div class="dharma-value">
                    <i class="fas fa-star-of-life"></i> 
                    ${option.score >= 20 ? '✨ Tindakan ini sangat mencerminkan dharma! +' + option.score : option.score >= 10 ? '🌿 Cukup bijaksana. +' + option.score : '🍃 Mari renungkan kembali. +' + option.score}
                </div>
            </div>
            <div class="option-group" style="justify-content: center; margin-top: 1rem;">
                <button id="continueSimulasiBtn" class="btn-primary"><i class="fas fa-arrow-right"></i> Lanjut ke Skenario Berikutnya</button>
                <button id="restartFromFeedbackBtn" class="btn-secondary"><i class="fas fa-redo-alt"></i> Ulangi Simulasi</button>
                <button id="homeFromFeedbackBtn" class="btn-secondary"><i class="fas fa-home"></i> Kembali ke Beranda</button>
            </div>
        </div>
    `;
    container.innerHTML = feedbackHtml;
    
    document.getElementById("continueSimulasiBtn")?.addEventListener("click", () => nextScenario());
    document.getElementById("restartFromFeedbackBtn")?.addEventListener("click", () => restartSimulation());
    document.getElementById("homeFromFeedbackBtn")?.addEventListener("click", () => {
        resetSimulationState();
        navigateTo("beranda");
    });
}

function nextScenario() {
    currentScenarioIndex++;
    if (currentScenarioIndex < currentSessionScenarios.length) {
        renderCurrentScenario();
    } else {
        showSimulationSummary();
    }
}

function renderCurrentScenario() {
    const scenario = currentSessionScenarios[currentScenarioIndex];
    const container = document.getElementById("simulasiContainer");
    container.innerHTML = `
        <div class="simulasi-card ${scenario.isUserStory ? 'user-story' : ''}">
            ${scenario.isUserStory ? '<div class="user-badge"><i class="fas fa-star-of-life"></i> Cerita Nyata dari Pengguna</div>' : ''}
            <h3>${scenario.title}</h3>
            <p>${scenario.desc}</p>
            <div class="option-group" id="optionGroup">
                ${scenario.options.map((opt, idx) => `<button class="option-btn" data-opt-index="${idx}">${opt.text}</button>`).join('')}
            </div>
        </div>
    `;
    scenario.options.forEach((opt, idx) => {
        const btn = document.querySelector(`.option-btn[data-opt-index="${idx}"]`);
        if (btn) btn.addEventListener("click", () => showFeedbackAndNext(scenario, opt));
    });
    const navDiv = document.getElementById("simulasiNav");
    if (navDiv) navDiv.style.display = "none";
}

function showSimulationSummary() {
    const maxScore = currentSessionScenarios.length * 20;
    let rank = "";
    let rankIcon = "";
    if (totalDharmaScore >= maxScore * 0.8) {
        rank = "🌺 Maha Dharma — Penjaga Harmoni Agung";
        rankIcon = "👑";
    } else if (totalDharmaScore >= maxScore * 0.6) {
        rank = "🌸 Satria Dharma — Pelopor Perdamaian";
        rankIcon = "⚔️";
    } else if (totalDharmaScore >= maxScore * 0.4) {
        rank = "🍃 Pejuang Empati — Terus Belajar";
        rankIcon = "📖";
    } else {
        rank = "🌱 Pemula Dharma — Ayo Terus Bertumbuh";
        rankIcon = "🌱";
    }
    document.getElementById("simulasiContainer").classList.add("hidden-page");
    document.getElementById("simulasiNav").style.display = "none";
    document.getElementById("simulasiSummary").classList.remove("hidden-page");
    document.getElementById("finalScoreDisplay").innerHTML = `${rankIcon} Skor Dharma: ${totalDharmaScore} / ${maxScore}`;
    document.getElementById("finalRankDisplay").innerHTML = rank;
}

function restartSimulation() {
    resetSimulationState();
    startSimulation();
}

function resetSimulationState() {
    currentSessionScenarios = [];
    currentScenarioIndex = 0;
    totalDharmaScore = 0;
    document.getElementById("simulasiContainer").classList.remove("hidden-page");
    document.getElementById("simulasiSummary").classList.add("hidden-page");
    updateProgress();
}

function startSimulation() {
    initRandomSession();
    renderCurrentScenario();
    document.getElementById("simulasiNav").style.display = "flex";
}

// ========== RENDER FUNGSI ==========
function renderPreviewFitur() {
    const container = document.getElementById("previewFiturGrid");
    if (!container) return;
    container.innerHTML = `
        <div class="card" data-nav="artikel">
            <div class="card-img"><i class="fas fa-newspaper fa-3x"></i></div>
            <div class="card-content"><span class="card-category">BACA</span><h3>Artikel Reflektif</h3><p>Kisah inspiratif & edukasi empati.</p></div>
        </div>
        <div class="card" data-nav="simulasi">
            <div class="card-img"><i class="fas fa-random fa-3x"></i></div>
            <div class="card-content"><span class="card-category">LATIHAN DHARMA</span><h3>Simulasi Acak</h3><p>20+ skenario kehidupan nyata.</p></div>
        </div>
        <div class="card" data-nav="peta">
            <div class="card-img"><i class="fas fa-map-marked-alt fa-3x"></i></div>
            <div class="card-content"><span class="card-category">JELAJAHI</span><h3>Peta Harmoni</h3><p>Temukan lokasi toleransi nyata.</p></div>
        </div>
    `;
    document.querySelectorAll("[data-nav]").forEach(el => {
        el.addEventListener("click", () => navigateTo(el.getAttribute("data-nav")));
    });
}

function renderPreviewArtikel() {
    const container = document.getElementById("previewArtikelList");
    if (!container) return;
    const preview = articles.slice(0, 3);
    container.innerHTML = preview.map(art => `
        <div class="card" data-artikel-id="${art.id}">
            <div class="card-img" style="background-image: url('${art.imageUrl}'); background-size: cover;"></div>
            <div class="card-content">
                <span class="card-category">${art.category}</span>
                <h3>${art.title.substring(0, 50)}...</h3>
                <p>${art.summary.substring(0, 80)}...</p>
            </div>
        </div>
    `).join("");
    attachCardArtikelEvents();
}

function renderFullArtikel() {
    const container = document.getElementById("fullArtikelGrid");
    if (!container) return;
    container.innerHTML = articles.map(art => `
        <div class="card" data-artikel-id="${art.id}">
            <div class="card-img" style="background-image: url('${art.imageUrl}'); background-size: cover;"></div>
            <div class="card-content">
                <span class="card-category">${art.category}</span>
                <h3>${art.title.substring(0, 60)}...</h3>
                <p>${art.summary.substring(0, 100)}...</p>
            </div>
        </div>
    `).join("");
    attachCardArtikelEvents();
}

function attachCardArtikelEvents() {
    document.querySelectorAll("[data-artikel-id]").forEach(card => {
        card.addEventListener("click", (e) => {
            const id = parseInt(card.getAttribute("data-artikel-id"));
            showDetailArticlePage(id);
        });
    });
}

function showDetailArticlePage(articleId) {
    const article = articles.find(a => a.id === articleId);
    if (!article) return;
    document.querySelectorAll(".page").forEach(p => p.classList.add("hidden-page"));
    let detailContainer = document.getElementById("dynamic-detail-page");
    if (!detailContainer) {
        const newDiv = document.createElement("div");
        newDiv.id = "dynamic-detail-page";
        newDiv.className = "page";
        document.body.insertBefore(newDiv, document.querySelector("footer"));
        detailContainer = newDiv;
    }
    detailContainer.innerHTML = `
        <div class="container">
            <div class="article-detail">
                <h1>${article.title}</h1>
                <div class="article-meta"><i class="fas fa-tag"></i> ${article.category}</div>
                <img src="${article.imageUrl}" alt="${article.title}" style="width:100%; border-radius: 1.5rem;">
                <p>${article.fullText}</p>
                <div class="detail-buttons">
                    <button id="backToArtikelBtn" class="btn-secondary">← Kembali ke Artikel</button>
                    <button id="toSimulasiFromDetail" class="btn-primary">Coba Simulasi Dharma</button>
                </div>
            </div>
        </div>
    `;
    detailContainer.classList.remove("hidden-page");
    document.getElementById("backToArtikelBtn")?.addEventListener("click", () => {
        detailContainer.classList.add("hidden-page");
        navigateTo("artikel");
    });
    document.getElementById("toSimulasiFromDetail")?.addEventListener("click", () => {
        detailContainer.classList.add("hidden-page");
        navigateTo("simulasi");
        startSimulation();
    });
}

function renderVideoPage() {
    const container = document.getElementById("videoGrid");
    if (!container) return;
    container.innerHTML = videoData.map(v => `
        <div class="video-card" data-url="${v.url}">
            <div class="video-thumb">
                <i class="${v.thumbIcon} fa-4x" style="color:#2A9D8F;"></i>
                <div class="play-icon-bg"><i class="fas fa-play"></i></div>
            </div>
            <div class="card-content">
                <h4>${v.title}</h4>
                <span class="card-category">${v.label}</span>
            </div>
        </div>
    `).join("");
    document.querySelectorAll(".video-card").forEach(card => {
        card.addEventListener("click", () => {
            const url = card.getAttribute("data-url");
            if (url) window.open(url, "_blank");
        });
    });
}

function renderStoryList() {
    const stories = getStories();
    const container = document.getElementById("storyList");
    if (!container) return;
    if (stories.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted);">Belum ada cerita. Jadilah yang pertama berbagi pengalaman!</p>';
        return;
    }
    container.innerHTML = stories.map(story => `
        <div class="story-item">
            <strong><i class="fas fa-user-circle"></i> ${sanitizeInput(story.nama) || "Anonim"}</strong>
            <small style="color: var(--text-muted); display: block; margin-bottom: 8px;">${new Date(story.tanggal).toLocaleString('id-ID')}</small>
            <p>${sanitizeInput(story.cerita)}</p>
            <small style="color: var(--primary);"><i class="fas fa-exchange-alt"></i> Cerita ini telah menjadi skenario simulasi</small>
        </div>
    `).join('');
}

async function submitStory(event) {
    event.preventDefault();
    const namaInput = document.getElementById("storyName").value;
    const emailInput = document.getElementById("storyEmail").value;
    const ceritaInput = document.getElementById("storyText").value;
    const notification = document.getElementById("storyNotification");
    
    if (!ceritaInput.trim()) {
        notification.className = "notification error";
        notification.innerHTML = "<i class='fas fa-exclamation-circle'></i> Cerita tidak boleh kosong!";
        setTimeout(() => { notification.className = "notification"; }, 3000);
        return;
    }
    
    if (ceritaInput.length > 1500) {
        notification.className = "notification error";
        notification.innerHTML = "<i class='fas fa-exclamation-circle'></i> Cerita terlalu panjang! Maksimal 1500 karakter.";
        setTimeout(() => { notification.className = "notification"; }, 3000);
        return;
    }
    
    const sanitizedName = namaInput ? sanitizeInput(namaInput) : "";
    const sanitizedEmail = emailInput ? sanitizeInput(emailInput) : "";
    const sanitizedStory = sanitizeInput(ceritaInput);
    
    const newStory = {
        id: Date.now(),
        nama: sanitizedName,
        email: sanitizedEmail,
        cerita: sanitizedStory,
        tanggal: new Date().toISOString()
    };
    
    saveStory(newStory);
    saveScenarioFromStory(newStory);
    await sendStoryToEmail(newStory);
    
    document.getElementById("storyName").value = "";
    document.getElementById("storyEmail").value = "";
    document.getElementById("storyText").value = "";
    
    notification.className = "notification success";
    notification.innerHTML = "<i class='fas fa-check-circle'></i> Cerita berhasil dikirim! Ceritamu telah menjadi skenario simulasi.";
    setTimeout(() => { notification.className = "notification"; }, 5000);
    renderStoryList();
}

// ========== FITUR PETA HARMONI ==========
let harmonyMap = null;

function initHarmonyMap() {
    if (harmonyMap) {
        harmonyMap.remove();
    }
    
    harmonyMap = L.map('harmonyMap').setView([1.492, 124.841], 13);
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; CartoDB',
        subdomains: 'abcd',
        maxZoom: 19,
        minZoom: 3
    }).addTo(harmonyMap);
    
    // Tambahkan marker untuk setiap lokasi
    harmonyLocations.forEach(location => {
        const popupContent = `
            <div class="custom-popup" style="min-width: 240px;">
                <img src="${location.image}" alt="${location.name}" class="popup-image" style="width:100%; max-height:120px; object-fit:cover; border-radius:8px;">
                <h3 style="color:#2A9D8F;">${location.name}</h3>
                <p style="font-size:0.85rem;">${location.description.substring(0, 120)}...</p>
                <div>
                    ${location.dharmaValues.map(v => `<span class="dharma-tag">🌿 ${v}</span>`).join(' ')}
                </div>
                <div class="popup-buttons">
                    <button class="map-simulasi-btn" data-scenario-id="${location.scenarioId}">🎭 Simulasi</button>
                    <button class="map-artikel-btn" data-article-id="${location.articleId}">📖 Artikel</button>
                </div>
            </div>
        `;
        
        const marker = L.marker([location.lat, location.lng]).addTo(harmonyMap);
        marker.bindPopup(popupContent);
        
        marker.on('popupopen', function() {
            setTimeout(() => {
                document.querySelectorAll('.map-simulasi-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        navigateTo("simulasi");
                        startSimulation();
                    });
                });
                document.querySelectorAll('.map-artikel-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        const articleId = parseInt(btn.getAttribute('data-article-id'));
                        const article = articles.find(a => a.id === articleId);
                        if (article) {
                            showDetailArticlePage(articleId);
                        }
                    });
                });
            }, 100);
        });
    });
}

// ========== NAVIGATION ==========
function navigateTo(page) {
    document.querySelectorAll(".page").forEach(p => p.classList.add("hidden-page"));
    const dynamicDetail = document.getElementById("dynamic-detail-page");
    if (dynamicDetail) dynamicDetail.classList.add("hidden-page");
    document.getElementById(`${page}-page`).classList.remove("hidden-page");
    document.querySelectorAll(".nav-links a").forEach(link => link.classList.remove("active-nav"));
    const activeLink = Array.from(document.querySelectorAll(".nav-links a")).find(a => a.getAttribute("data-nav") === page);
    if (activeLink) activeLink.classList.add("active-nav");

    if (page === "artikel") renderFullArtikel();
    if (page === "video") renderVideoPage();
    if (page === "cerita") renderStoryList();
    if (page === "peta") {
        setTimeout(() => {
            if (harmonyMap) {
                harmonyMap.invalidateSize();
            } else {
                initHarmonyMap();
            }
        }, 100);
    }
    if (page === "beranda") {
        renderPreviewArtikel();
        renderPreviewFitur();
    }
    if (page === "simulasi") {
        startSimulation();
    }
}

// ========== EVENT LISTENERS ==========
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", (e) => {
        const navPage = link.getAttribute("data-nav");
        if (navPage) navigateTo(navPage);
    });
});

document.getElementById("heroSimulasiBtn")?.addEventListener("click", () => {
    navigateTo("simulasi");
    startSimulation();
});
document.getElementById("lihatSemuaArtikelBtn")?.addEventListener("click", () => navigateTo("artikel"));
document.getElementById("storyForm")?.addEventListener("submit", submitStory);
document.getElementById("nextScenarioBtn")?.addEventListener("click", () => nextScenario());
document.getElementById("restartSimulasiBtn")?.addEventListener("click", () => restartSimulation());
document.getElementById("backToHomeBtn")?.addEventListener("click", () => {
    resetSimulationState();
    navigateTo("beranda");
});
document.getElementById("summaryRestartBtn")?.addEventListener("click", () => restartSimulation());
document.getElementById("summaryHomeBtn")?.addEventListener("click", () => {
    resetSimulationState();
    navigateTo("beranda");
});

const hamburger = document.getElementById("hamburgerBtn");
const navbar = document.getElementById("navbar");
hamburger?.addEventListener("click", () => navbar.classList.toggle("responsive"));

// ========== INITIAL LOAD ==========
renderPreviewFitur();
renderPreviewArtikel();
navigateTo("beranda");