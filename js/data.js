/* ==========================================================================
   ZAFIRA WONDERLAND — MASTER DATABASE (js/data.js)
   Royal Fairytale Theme Park & Enchanted Gardens
   Version: 1.0.0 | Author: Mezzaluna Azzafira
   ========================================================================== */

window.ZAFIRA_DATA = {
    /* ------------------------------------------------------------------------
       1. BRAND & OPERATIONAL METADATA
       ------------------------------------------------------------------------ */
    brand: {
        name: "Zafira Wonderland",
        tagline: "Where Fairytales Breathe & Memories Glow.",
        subtitle: "Royal Fairytale Theme Park & Enchanted Gardens",
        whatsappNumber: "6281234567890", // Ganti dengan nomor WA klien
        phoneDisplay: "+62 812-3456-7890",
        email: "concierge@zafirawonderland.id",
        address: "Jl. Raya Lembah Mahkota No. 88, Kawasan Wisata Dataran Tinggi, Jawa",
        coordinates: { lat: -7.2456, lng: 109.9082 },
        hours: {
            weekday: "09.00 – 18.00 WIB",
            weekend: "08.00 – 21.00 WIB",
            nightShow: "19.30 – 20.15 WIB (Jumat–Minggu & Libur Nasional)"
        },
        stats: [
            { value: "24+", label: "Wahana & Atraksi" },
            { value: "5", label: "Kerajaan Tematik" },
            { value: "12 Ha", label: "Taman & Kastil" },
            { value: "4.9★", label: "Rating Pengunjung" }
        ]
    },

    /* ------------------------------------------------------------------------
       2. 5 THEMATIC LANDS (Peta Interaktif SVG)
       ------------------------------------------------------------------------ */
    lands: [
        {
            id: "royal-courtyard",
            name: "Royal Castle Courtyard",
            shortName: "Royal Castle",
            themeColor: "#b88e3f",
            icon: "🏰",
            image: "images/land-royal-courtyard.jpeg",
            mapPos: { x: 50, y: 34 },
            tagline: "Jantung negeri dongeng tempat kastil utama berdiri megah.",
            description:
                "Alun-alun batu bergaya Eropa klasik dengan menara kastil setinggi 42 meter, air mancur musik, parade kerajaan, serta galeri mahkota untuk pengalaman foto ikonik siang maupun malam.",
            highlights: ["Grand Zafira Castle", "Royal Carousel", "Hall of Mirrors"],
            facilities: ["Pusat Informasi", "Musala Utama", "Sewa Stroller", "Boutique Kostum"],
            crowdLevel: "Ramai"
        },
        {
            id: "blossom-garden",
            name: "Enchanted Blossom Garden",
            shortName: "Blossom Garden",
            themeColor: "#a84a63",
            icon: "🌸",
            image: "images/land-blossom-garden.jpeg",
            mapPos: { x: 24, y: 52 },
            tagline: "Taman bunga bertingkat dengan aroma lavender dan mawar kerajaan.",
            description:
                "Hamparan ribuan bunga musiman berlatar pegunungan, lengkap dengan rumah kaca kuno, jembatan gantung berlampu, dan gondola mini yang menyusuri kolam teratai.",
            highlights: ["Crystal Conservatory", "Swan Lake Gondola", "Butterfly Pavilion"],
            facilities: ["Café Teh Kerajaan", "Gazebo Teduh", "Toilet Keluarga"],
            crowdLevel: "Sedang"
        },
        {
            id: "whispering-forest",
            name: "Whispering Forest",
            shortName: "Magic Forest",
            themeColor: "#2f6f5e",
            icon: "🌿",
            image: "images/land-whispering-forest.jpeg",
            mapPos: { x: 28, y: 74 },
            tagline: "Hutan dongeng bercahaya yang penuh rumah pohon dan satwa jinak.",
            description:
                "Di siang hari terasa sejuk di bawah kanopi pinus, dan saat senja ratusan lentera hangat serta instalasi jamur bercahaya menyala seperti adegan film fantasi.",
            highlights: ["Luminous Treehouse", "Firefly River Cruise", "Mini Enchanted Zoo"],
            facilities: ["Area Piknik", "Nursing Room", "Kios Camilan"],
            crowdLevel: "Nyaman"
        },
        {
            id: "cloudspire-valley",
            name: "Cloudspire Thrill Valley",
            shortName: "Thrill Valley",
            themeColor: "#2b4c7e",
            icon: "🎢",
            image: "images/land-cloudspire-valley.jpeg",
            mapPos: { x: 76, y: 54 },
            tagline: "Zona petualangan penuh adrenalin di tepi tebing berkabut.",
            description:
                "Dirancang bagi pencari sensasi dari remaja hingga dewasa. Menawarkan roller coaster panorama lembah, menara jatuh bebas berlatar awan, dan seluncuran pelangi sepanjang 220 meter.",
            highlights: ["Sky Griffin Coaster", "Cloud Drop Tower", "Aurora Rainbow Slide"],
            facilities: ["Loker Barang", "Klinik P3K", "Food Court Valley"],
            crowdLevel: "Ramai"
        },
        {
            id: "frostlight-village",
            name: "Frostlight Snow Village",
            shortName: "Snow Village",
            themeColor: "#6da7d6",
            icon: "❄️",
            image: "images/land-frostlight-village.jpeg",
            mapPos: { x: 72, y: 28 },
            tagline: "Desa musim dingin abadi dengan hujan salju terjadwal setiap jam.",
            description:
                "Masuki kota kecil bergaya pegunungan Alpen lengkap dengan atap bersalju, arena seluncur es dalam ruangan, serta kedai cokelat panas hangat di balik jendela kaca.",
            highlights: ["Snowfall Plaza", "Alpine Ice Rink", "Santa's Clocktower"],
            facilities: ["Sewa Jaket & Sepatu", "Hot Chocolate Bar", "Spot Foto Salju"],
            crowdLevel: "Padat"
        }
    ],

    /* ------------------------------------------------------------------------
       3. 12 DETAILED ATTRACTIONS & RIDES (Katalog & Filter)
       categories: 'anak' | 'keluarga' | 'ekstrem' | 'foto'
       ------------------------------------------------------------------------ */
    attractions: [
        {
            id: "grand-castle",
            name: "Grand Zafira Castle",
            landId: "royal-courtyard",
            landName: "Royal Castle Courtyard",
            categories: ["keluarga", "foto"],
            badge: "Ikon Utama",
            image: "images/ride-grand-castle.jpeg",
            shortDesc: "Kastil Eropa megah setinggi 42 meter dengan galeri dongeng & proyeksi cahaya malam.",
            fullDesc:
                "Ikon kebanggaan Zafira Wonderland. Pengunjung dapat menjelajahi aula tahta berlapis ornamen emas, balkon panorama 360 derajat, serta lorong cerita interaktif sebelum menyaksikan Castle Symphony Light Show di malam hari.",
            minHeight: "Semua umur",
            duration: "30–45 menit",
            waitTime: "10 mnt",
            rating: 4.9,
            bestTime: "17.00 – 20.00 WIB (Golden Hour & Light Show)",
            tip: "Gunakan sudut dari jembatan air mancur untuk memotret seluruh tinggi kastil tanpa terpotong."
        },
        {
            id: "royal-carousel",
            name: "Golden Royal Carousel",
            landId: "royal-courtyard",
            landName: "Royal Castle Courtyard",
            categories: ["anak", "keluarga", "foto"],
            badge: "Favorit Anak",
            image: "images/ride-golden-carousel.jpeg",
            shortDesc: "Komidi putar dua tingkat berhiaskan 1.200 lampu hangat dan alunan orkestra klasik.",
            fullDesc:
                "Menghadirkan kuda-kuda ukiran tangan berlapis warna mutiara dan emas champagne. Saat malam tiba, pantulan lampu hangatnya menjadikan wahana ini salah satu sudut paling romantis di seluruh taman.",
            minHeight: "Min. 80 cm (atau didampingi)",
            duration: "5 menit",
            waitTime: "15 mnt",
            rating: 4.8,
            bestTime: "18.30 WIB ke atas",
            tip: "Pilih kuda di lantai atas untuk pemandangan terbaik ke arah air mancur utama."
        },
        {
            id: "sky-griffin",
            name: "Sky Griffin Coaster",
            landId: "cloudspire-valley",
            landName: "Cloudspire Thrill Valley",
            categories: ["ekstrem"],
            badge: "Paling Menantang",
            image: "images/ride-sky-griffin-coaster.jpeg",
            shortDesc: "Roller coaster cepat yang meluncur di atas tebing dengan kecepatan hingga 85 km/jam.",
            fullDesc:
                "Lintasan baja sepanjang 920 meter yang membawa Anda menanjak perlahan menghadap lembah berkabut, lalu terjun bebas melewati dua putaran spiral yang memacu adrenalin.",
            minHeight: "Min. 135 cm",
            duration: "2,5 menit",
            waitTime: "25 mnt",
            rating: 4.9,
            bestTime: "09.30 – 11.00 WIB",
            tip: "Simpan ponsel dan kacamata di loker gratis yang tersedia di pintu masuk antrean."
        },
        {
            id: "cloud-drop",
            name: "Cloud Drop Tower",
            landId: "cloudspire-valley",
            landName: "Cloudspire Thrill Valley",
            categories: ["ekstrem"],
            badge: "Adrenalin",
            image: "images/ride-cloud-drop-tower.jpeg",
            shortDesc: "Menara pandang 38 meter yang menjatuhkan Anda secara mendadak dalam hitungan detik.",
            fullDesc:
                "Nikmati ketenangan pemandangan pegunungan selama 5 detik di puncak tertinggi taman sebelum gravitasi mengambil alih dengan sensasi melayang yang tak terlupakan.",
            minHeight: "Min. 130 cm",
            duration: "3 menit",
            waitTime: "15 mnt",
            rating: 4.7,
            bestTime: "15.30 – 16.45 WIB",
            tip: "Sangat indah jika dinaiki menjelang senja saat awan mulai berwarna keemasan."
        },
        {
            id: "aurora-slide",
            name: "Aurora Rainbow Slide",
            landId: "cloudspire-valley",
            landName: "Cloudspire Thrill Valley",
            categories: ["keluarga", "ekstrem", "foto"],
            badge: "Viral",
            image: "images/ride-aurora-rainbow-slide.jpeg",
            shortDesc: "Seluncuran pelangi sepanjang 220 meter dengan ban ganda khusus keluarga.",
            fullDesc:
                "Lintasan warna-warni dari lereng tertinggi Cloudspire Valley. Bisa meluncur sendiri atau berdua bersama pasangan maupun anak dengan pengawasan kru profesional.",
            minHeight: "Min. 105 cm",
            duration: "1,5 menit",
            waitTime: "20 mnt",
            rating: 4.8,
            bestTime: "10.00 – 14.00 WIB",
            tip: "Gunakan sepatu tertutup agar pijakan lebih aman saat naik ke platform start."
        },
        {
            id: "crystal-conservatory",
            name: "Crystal Conservatory",
            landId: "blossom-garden",
            landName: "Enchanted Blossom Garden",
            categories: ["keluarga", "foto"],
            badge: "Aesthetic",
            image: "images/ride-crystal-conservatory.jpeg",
            shortDesc: "Rumah kaca bergaya Victoria berisi koleksi anggrek langka & taman kupu-kupu.",
            fullDesc:
                "Bangunan kubah kaca tinggi yang membiarkan cahaya matahari jatuh lembut di antara puluhan jenis tanaman eksotis, kolam koi jernih, dan air terjun mini dalam ruangan.",
            minHeight: "Semua umur",
            duration: "25–40 menit",
            waitTime: "5 mnt",
            rating: 4.9,
            bestTime: "09.00 – 11.30 WIB",
            tip: "Tempat terbaik untuk berteduh sejuk saat matahari sedang tinggi di siang hari."
        },
        {
            id: "swan-gondola",
            name: "Swan Lake Gondola",
            landId: "blossom-garden",
            landName: "Enchanted Blossom Garden",
            categories: ["anak", "keluarga", "foto"],
            badge: "Santai",
            image: "images/ride-swan-lake-gondola.jpeg",
            shortDesc: "Perahu angsa elektrik yang menyusuri danau teratai dengan latar menara kastil.",
            fullDesc:
                "Nikmati pelayaran tenang berdurasi 12 menit mengelilingi pulau bunga mini di tengah danau buatan. Cocok untuk pasangan maupun keluarga dengan balita.",
            minHeight: "Semua umur",
            duration: "12 menit",
            waitTime: "10 mnt",
            rating: 4.8,
            bestTime: "16.00 – 17.30 WIB",
            tip: "Sore hari memberi pantulan cahaya emas kastil terbaik di permukaan danau."
        },
        {
            id: "luminous-treehouse",
            name: "Luminous Treehouse",
            landId: "whispering-forest",
            landName: "Whispering Forest",
            categories: ["anak", "keluarga", "foto"],
            badge: "Magis",
            image: "images/ride-luminous-treehouse.jpeg",
            shortDesc: "Jembatan gantung antar pohon pinus yang dihiasi ratusan lentera peri bercahaya.",
            fullDesc:
                "Jelajahi labirin kanopi yang ramah anak dengan suara alam lembut dan spot jamur raksasa berpendar saat lampu senja dinyalakan.",
            minHeight: "Semua umur",
            duration: "20 menit",
            waitTime: "5 mnt",
            rating: 4.9,
            bestTime: "18.00 – 20.30 WIB",
            tip: "Matikan flash kamera agar warna lampu lentera terlihat lembut dan dramatis."
        },
        {
            id: "firefly-cruise",
            name: "Firefly River Cruise",
            landId: "whispering-forest",
            landName: "Whispering Forest",
            categories: ["anak", "keluarga"],
            badge: "Eksklusif",
            image: "images/ride-firefly-river-cruise.jpeg",
            shortDesc: "Petualangan perahu menyusuri sungai hutan berkabut dengan animatronik dongeng.",
            fullDesc:
                "Perahu kayu beratap klasik membawa penumpang masuk ke terowongan akar pohon raksasa yang penuh efek cahaya kunang-kunang dan musik orkestra lembut.",
            minHeight: "Semua umur",
            duration: "10 menit",
            waitTime: "15 mnt",
            rating: 4.8,
            bestTime: "Kapan saja (indoor-outdoor)",
            tip: "Duduk di baris depan untuk merasakan pengalaman visual gua kunang-kunang paling dekat."
        },
        {
            id: "snowfall-plaza",
            name: "Snowfall Plaza",
            landId: "frostlight-village",
            landName: "Frostlight Snow Village",
            categories: ["anak", "keluarga", "foto"],
            badge: "Wajib Coba",
            image: "images/gallery-frostlight-snow.jpeg",
            shortDesc: "Hujan salju buatan realistis di alun-alun kayu Eropa setiap satu jam sekali.",
            fullDesc:
                "Rasakan sensasi musim dingin ala pegunungan Alpen tanpa perlu ke luar negeri. Dilengkapi jam menara klasik, pondok cokelat panas, dan area bermain salju ramah balita.",
            minHeight: "Semua umur",
            duration: "15 menit per sesi",
            waitTime: "Tanpa antre",
            rating: 4.9,
            bestTime: "Setiap jam genap (10.00, 12.00, 14.00, 16.00, 19.00)",
            tip: "Datang 5 menit lebih awal dari jadwal agar dapat posisi tepat di depan jam menara."
        },
        {
            id: "alpine-ice-rink",
            name: "Alpine Ice Rink",
            landId: "frostlight-village",
            landName: "Frostlight Snow Village",
            categories: ["keluarga", "ekstrem"],
            badge: "Indoor Sejuk",
            image: "images/ride-alpine-ice-rink.jpeg",
            shortDesc: "Gelanggang seluncur es indoor dengan suhu sejuk 12°C dan alat bantu penguin.",
            fullDesc:
                "Cocok untuk pemula maupun yang sudah mahir. Harga sesi sudah termasuk penyewaan sepatu seluncur standar; tersedia kaos kaki dan sarung tangan di konter.",
            minHeight: "Min. 95 cm",
            duration: "45 menit per sesi",
            waitTime: "10 mnt",
            rating: 4.7,
            bestTime: "13.00 – 15.00 WIB",
            tip: "Bawa kaus kaki panjang dari rumah untuk kenyamanan ekstra di dalam sepatu."
        },
        {
            id: "sky-ferris-wheel",
            name: "Crown Ferris Wheel",
            landId: "royal-courtyard",
            landName: "Royal Castle Courtyard",
            categories: ["anak", "keluarga", "foto"],
            badge: "Panorama",
            image: "images/ride-crown-ferris-wheel.jpeg",
            shortDesc: "Bianglala berkabin kaca ber-AC dengan sudut pandang 360° ke seluruh kerajaan.",
            fullDesc:
                "Berdiri megah setinggi 35 meter dengan 24 kabin tertutup elegan yang nyaman untuk lansia, anak-anak, maupun sesi foto romantis saat matahari terbenam.",
            minHeight: "Semua umur",
            duration: "12 menit",
            waitTime: "15 mnt",
            rating: 4.9,
            bestTime: "17.15 – 18.00 WIB",
            tip: "Pesan kabin VIP Glass jika ingin privasi penuh tanpa berbagi dengan rombongan lain."
        }
    ],

    /* ------------------------------------------------------------------------
       4. 8 DAILY PARADES & LIVE SHOWS (Timeline Pertunjukan)
       ------------------------------------------------------------------------ */
    shows: [
        {
            id: "show-1",
            time: "09.30",
            endTime: "09.50",
            title: "Royal Gate Awakening",
            land: "Royal Castle Courtyard",
            category: "Opening Ceremony",
            description: "Upacara pembukaan gerbang kerajaan dengan musik fanfare, penari pita emas, dan sambutan maskot."
        },
        {
            id: "show-2",
            time: "10.30",
            endTime: "10.45",
            title: "Snowfall Magic Session I",
            land: "Frostlight Snow Village",
            category: "Special Effect",
            description: "Turunnya hujan salju pertama di alun-alun Alpine lengkap dengan alunan lagu musim dingin."
        },
        {
            id: "show-3",
            time: "11.30",
            endTime: "12.00",
            title: "Meet & Greet: Princess Zafira & Friends",
            land: "Crystal Conservatory",
            category: "Meet & Greet",
            description: "Sesi foto eksklusif dan dongeng interaktif bersama karakter utama untuk anak-anak dan keluarga."
        },
        {
            id: "show-4",
            time: "13.30",
            endTime: "14.00",
            title: "Enchanted Garden Parade",
            land: "Blossom Garden → Royal Courtyard",
            category: "Parade Utama",
            description: "Arak-arakan kereta bunga raksasa, musisi akustik, dan penari berkostum negeri dongeng."
        },
        {
            id: "show-5",
            time: "15.00",
            endTime: "15.20",
            title: "Falcon & Cloudspire Stunt Show",
            land: "Cloudspire Thrill Valley",
            category: "Live Action",
            description: "Atraksi akrobatik udara dan teater petualangan di panggung tebing Cloudspire."
        },
        {
            id: "show-6",
            time: "16.30",
            endTime: "16.45",
            title: "Golden Hour Snowfall",
            land: "Frostlight Snow Village",
            category: "Special Effect",
            description: "Hujan salju di tengah cahaya lampu temaram senja — favorit utama pemburu foto estetik."
        },
        {
            id: "show-7",
            time: "18.15",
            endTime: "18.35",
            title: "Twilight Lantern Walk",
            land: "Whispering Forest",
            category: "Experience",
            description: "Momen penyalaan serentak 500 lentera peri di sepanjang jalur jembatan pohon pinus."
        },
        {
            id: "show-8",
            time: "19.30",
            endTime: "20.15",
            title: "Castle Symphony Light Show",
            land: "Royal Castle Courtyard",
            category: "Grand Finale",
            description: "Pertunjukan puncak video mapping pada dinding kastil, air mancur menari, dan kilau kembang api mini."
        }
    ],

    /* ------------------------------------------------------------------------
       5. TICKETS, PASSES & ADD-ONS (Kalkulator Booking)
       ------------------------------------------------------------------------ */
    tickets: [
        {
            id: "regular",
            name: "Royal Entry Pass",
            subtitle: "Tiket masuk taman & spot foto",
            weekdayPrice: 45000,
            weekendPrice: 60000,
            featured: false,
            badge: "Hemat",
            perks: [
                "Akses 5 Zona Tematik seharian",
                "Menonton Parade & Castle Light Show",
                "Free spot foto ikonik & Snowfall Plaza",
                "Wahana berbayar terpisah di lokasi"
            ]
        },
        {
            id: "all-in",
            name: "All-In Wonder Pass",
            subtitle: "Bebas main 20+ wahana terusan",
            weekdayPrice: 125000,
            weekendPrice: 155000,
            featured: true,
            badge: "Paling Populer",
            perks: [
                "Semua akses Royal Entry Pass",
                "Gratis 20+ wahana darat & air sepuasnya",
                "1x sesi Alpine Ice Rink (45 menit)",
                "Jalur foto prioritas di Grand Castle"
            ]
        },
        {
            id: "vip-royal",
            name: "VIP Fast-Track Crown",
            subtitle: "Pengalaman tanpa antre & makan siang",
            weekdayPrice: 245000,
            weekendPrice: 295000,
            featured: false,
            badge: "Eksklusif",
            perks: [
                "Semua fasilitas All-In Wonder Pass",
                "Jalur cepat (Fast-Track) di wahana favorit",
                "Set menu makan siang di Royal Hall",
                "Souvenir eksklusif Zafira Wonderland"
            ]
        }
    ],

    groupPackages: [
        {
            id: "school-edu",
            name: "Paket Study Tour & Sekolah",
            minPax: 30,
            pricePerPax: 95000,
            desc: "Sudah termasuk tiket terusan 15 wahana, aula berkumpul, 1x makan siang kotak premium, dan gratis 1 pendamping per 15 siswa."
        },
        {
            id: "corp-gathering",
            name: "Paket Corporate Gathering",
            minPax: 25,
            pricePerPax: 185000,
            desc: "Termasuk All-In Wonder Pass, sound system private di Gazebo Kerajaan, buffet makan siang, dan MC fun games 2 jam."
        }
    ],

    addons: [
        { id: "costume", name: "Sewa Kostum Kerajaan (2 Jam)", price: 65000, icon: "👑" },
        { id: "royal-tea", name: "Afternoon Tea di Crystal Conservatory", price: 85000, icon: "🫖" },
        { id: "photo-pack", name: "Paket Dokumentasi Fotografer (15 Foto)", price: 110000, icon: "📸" },
        { id: "locker", name: "Loker Barang Seharian", price: 20000, icon: "🔐" }
    ],

    /* ------------------------------------------------------------------------
       6. EDITORIAL GALLERY (Day & Night Filterable)
       ------------------------------------------------------------------------ */
    gallery: [
        {
            id: "gal-1",
            title: "Puncak Grand Castle di Pagi Hari",
            land: "Royal Castle Courtyard",
            mode: "day",
            image: "images/gallery-castle-morning.jpeg",
            span: "tall"
        },
        {
            id: "gal-2",
            title: "Kemilau Lentera Malam di Taman",
            land: "Whispering Forest",
            mode: "night",
            image: "images/gallery-night-lanterns.jpeg",
            span: "wide"
        },
        {
            id: "gal-3",
            title: "Hamparan Bunga Musim Semi",
            land: "Enchanted Blossom Garden",
            mode: "day",
            image: "images/gallery-spring-blossoms.jpeg",
            span: "normal"
        },
        {
            id: "gal-4",
            title: "Cahaya Komidi Putar Senja",
            land: "Royal Castle Courtyard",
            mode: "night",
            image: "images/gallery-carousel-dusk.jpeg",
            span: "normal"
        },
        {
            id: "gal-5",
            title: "Hujan Salju di Frostlight Village",
            land: "Frostlight Snow Village",
            mode: "day",
            image: "images/gallery-frostlight-snow.jpeg",
            span: "normal"
        },
        {
            id: "gal-6",
            title: "Kembang Api & Castle Symphony",
            land: "Royal Castle Courtyard",
            mode: "night",
            image: "images/gallery-castle-fireworks.jpeg",
            span: "wide"
        }
    ],

    /* ------------------------------------------------------------------------
       7. ROYAL CULINARY SPOTS
       ------------------------------------------------------------------------ */
    dining: [
        {
            name: "The Grand Banquet Hall",
            type: "Fine Family Dining",
            land: "Royal Castle Courtyard",
            priceRange: "Rp65.000 – Rp165.000",
            signature: "Royal Roasted Chicken & Golden Butter Rice",
            image: "images/dining-banquet-hall.jpeg",
            desc: "Restoran beratap tinggi dengan lampu gantung kristal yang menyajikan hidangan Eropa klasik dan menu Nusantara favorit."
        },
        {
            name: "Conservatory Tea Room",
            type: "Café & Patisserie",
            land: "Enchanted Blossom Garden",
            priceRange: "Rp35.000 – Rp85.000",
            signature: "Lavender Honey Latte & Berry Mille-Feuille",
            image: "images/dining-tea-room.jpeg",
            desc: "Nikmati teh hangat dan pastry Prancis segar di tengah keharuman taman bunga dalam ruangan kaca."
        },
        {
            name: "Alpine Cocoa Chalet",
            type: "Warm Drinks & Snacks",
            land: "Frostlight Snow Village",
            priceRange: "Rp25.000 – Rp55.000",
            signature: "Belgian Marshmallow Hot Chocolate",
            image: "images/dining-cocoa-chalet.jpeg",
            desc: "Pondok kayu hangat untuk menghangatkan tangan setelah bermain salju dan seluncur es."
        }
    ],

    /* ------------------------------------------------------------------------
       8. FAQ (Pertanyaan Umum)
       ------------------------------------------------------------------------ */
    faqs: [
        {
            q: "Apakah tiket anak di bawah usia tertentu gratis?",
            a: "Anak dengan tinggi badan di bawah 85 cm gratis tiket masuk reguler (Royal Entry Pass). Untuk akses wahana tertentu tetap mengikuti batas tinggi badan keselamatan."
        },
        {
            q: "Apakah boleh membawa makanan dan minuman dari luar?",
            a: "Air minum botol pribadi, makanan bayi, serta kebutuhan medis khusus diperbolehkan. Makanan berat dan minuman kemasan besar disarankan untuk dititipkan atau dinikmati di area restoran."
        },
        {
            q: "Bagaimana jika hujan turun saat saya sudah membeli tiket?",
            a: "Sebagian besar atraksi indoor seperti Crystal Conservatory, Alpine Ice Rink, Snowfall Plaza, dan Banquet Hall tetap beroperasi normal. Tiket yang sudah dibeli juga dapat dijadwalkan ulang 1 kali sesuai ketentuan."
        },
        {
            q: "Apakah tersedia akses untuk kursi roda, lansia, dan stroller?",
            a: "Seluruh jalur utama di 5 zona tematik dirancang ramah stroller dan kursi roda. Tersedia layanan penyewaan stroller di pintu masuk Royal Castle Courtyard."
        },
        {
            q: "Bagaimana cara memesan paket rombongan sekolah atau kantor?",
            a: "Pilih tab Paket Rombongan di kalkulator tiket atau klik tombol Booking WhatsApp. Tim concierge kami akan membantu menyiapkan penawaran resmi dan jadwal khusus."
        }
    ]
};