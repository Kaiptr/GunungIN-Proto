export const DEFAULT_DATA = {
  mountains: [
    {
      id: 'ciremai',
      name: 'Gunung Ciremai',
      location: 'Kuningan & Majalengka, Jawa Barat',
      elevation: 3078,
      difficulty: 'Grade III (Menengah)',
      grade: 'Grade III',
      gradeCategory: 'Menengah',
      gradeScore: '23/36',
      gradeSource: 'Resmi KSDAE / IMGS (Jalur Palutungan)',
      gradeBreakdown: { morfologi: '6/12', geografi: '8/12', meteorologis: '6/9', biologi: '3/6' },
      duration: '2H 1M (7–9 jam naik)',
      distanceKm: 11.4,
      elevationGain: 1620,
      status: 'Buka (Kuota Tersedia)',
      simaksiQuota: 142,
      trailUpdatedAt: '27 Nov 2026 (Terverifikasi Basecamp)',
      weather: {
        condition: 'Cerah Berawan',
        icon: '⛅',
        tempC: 16,
        windKmh: 14,
        rainProb: 20,
        climbabilityPct: 86,
        climbabilityLabel: 'Sangat Layak Didaki',
        forecast: [
          { day: 'Besok', icon: '☀️', temp: '15–22°C', rain: '10%' },
          { day: 'Lusa', icon: '⛅', temp: '14–21°C', rain: '25%' },
          { day: 'H+3', icon: '🌧️', temp: '13–19°C', rain: '65%' }
        ]
      },
      offlineReady: true,
      offlineSizeMb: 28,
      image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80',
      description: 'Gunung tertinggi di Jawa Barat dengan jalur Apuy, Palutungan, dan Linggarjati. Peta offline penuh tersedia untuk simulasi mode pesawat.',
      trailName: 'Jalur Palutungan',
      center: [108.4067, -6.8925],
      waypoints: [
        { name: 'Basecamp Palutungan', elev: 1150, km: 0, type: 'basecamp', note: 'Registrasi SIMAKSI & cek perlengkapan', coords: [108.4265, -6.9120] },
        { name: 'Pos 1 Cigowong', elev: 1450, km: 2.1, type: 'water', note: 'Sumber air terakhir sebelum tanjakan panjang', coords: [108.4210, -6.9060] },
        { name: 'Pos 2 Kuta', elev: 1780, km: 4.0, type: 'pos', note: 'Area istirahat teduh', coords: [108.4165, -6.9015] },
        { name: 'Pos 3 Pangguyangan Badak', elev: 2120, km: 6.2, type: 'pos', note: 'Jalur mulai terjal & berakar', coords: [108.4125, -6.8980] },
        { name: 'Pos 4 Arban', elev: 2450, km: 8.1, type: 'danger', note: 'Rawan kabut & angin kencang', coords: [108.4095, -6.8950] },
        { name: 'Pos 5 Pasanggrahan (Camp)', elev: 2710, km: 9.6, type: 'camp', note: 'Area camp utama sebelum summit attack', coords: [108.4078, -6.8935] },
        { name: 'Puncak Ciremai', elev: 3078, km: 11.4, type: 'summit', note: 'Bibir kawah utama, jaga jarak aman', coords: [108.4067, -6.8925] }
      ]
    },
    {
      id: 'cikuray',
      name: 'Gunung Cikuray',
      location: 'Garut, Jawa Barat',
      elevation: 2821,
      difficulty: 'Grade III (Menengah)',
      grade: 'Grade III',
      gradeCategory: 'Menengah',
      gradeScore: '22/36',
      gradeSource: 'Estimasi Skoring IMGS (Jalur Pemancar)',
      gradeBreakdown: { morfologi: '6/12', geografi: '7/12', meteorologis: '6/9', biologi: '3/6' },
      duration: '2H 1M (6–7 jam naik)',
      distanceKm: 8.8,
      elevationGain: 1480,
      status: 'Buka (Kuota Tersedia)',
      simaksiQuota: 88,
      trailUpdatedAt: '26 Nov 2026 (Terverifikasi Basecamp)',
      weather: {
        condition: 'Berawan Tebal',
        icon: '☁️',
        tempC: 15,
        windKmh: 22,
        rainProb: 45,
        climbabilityPct: 68,
        climbabilityLabel: 'Layak dengan Waspada Angin',
        forecast: [
          { day: 'Besok', icon: '⛅', temp: '15–20°C', rain: '35%' },
          { day: 'Lusa', icon: '🌧️', temp: '14–18°C', rain: '70%' },
          { day: 'H+3', icon: '🌧️', temp: '13–18°C', rain: '75%' }
        ]
      },
      offlineReady: false,
      offlineSizeMb: 19,
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
      description: 'Terkenal dengan lautan awan dan tanjakan konsisten via Pemancar atau Bayongbong.',
      trailName: 'Jalur Pemancar',
      center: [107.8600, -7.3225],
      waypoints: [
        { name: 'Basecamp Pemancar', elev: 1340, km: 0, type: 'basecamp', note: 'Titik awal pendakian', coords: [107.8720, -7.3350] },
        { name: 'Pos 2', elev: 1850, km: 3.2, type: 'pos', note: 'Hutan pinus & perkebunan teh', coords: [107.8660, -7.3290] },
        { name: 'Pos 5 Camp', elev: 2490, km: 6.8, type: 'camp', note: 'Area mendirikan tenda', coords: [107.8620, -7.3250] },
        { name: 'Puncak Cikuray', elev: 2821, km: 8.8, type: 'summit', note: 'Puncak dengan panorama 360° Garut', coords: [107.8600, -7.3225] }
      ]
    },
    {
      id: 'papandayan',
      name: 'Gunung Papandayan',
      location: 'Garut, Jawa Barat',
      elevation: 2665,
      difficulty: 'Grade II (Mudah)',
      grade: 'Grade II',
      gradeCategory: 'Mudah',
      gradeScore: '18/36',
      gradeSource: 'Resmi KSDAE / IMGS (Kawah–Pondok Saladah)',
      gradeBreakdown: { morfologi: '3/12', geografi: '7/12', meteorologis: '6/9', biologi: '2/6' },
      duration: '2H 1M (3–4 jam naik)',
      distanceKm: 6.2,
      elevationGain: 680,
      status: 'Buka (Ramai Akhir Pekan)',
      simaksiQuota: 210,
      trailUpdatedAt: '27 Nov 2026 (Terverifikasi Basecamp)',
      weather: {
        condition: 'Cerah',
        icon: '☀️',
        tempC: 18,
        windKmh: 10,
        rainProb: 10,
        climbabilityPct: 92,
        climbabilityLabel: 'Sangat Layak Didaki',
        forecast: [
          { day: 'Besok', icon: '☀️', temp: '17–24°C', rain: '10%' },
          { day: 'Lusa', icon: '☀️', temp: '17–23°C', rain: '15%' },
          { day: 'H+3', icon: '⛅', temp: '16–22°C', rain: '30%' }
        ]
      },
      offlineReady: false,
      offlineSizeMb: 15,
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
      description: 'Pilihan ideal bagi pendaki pemula dengan kawah aktif, Hutan Mati, dan padang edelweiss Tegal Alun.',
      trailName: 'Jalur Camp David',
      center: [107.7300, -7.3190],
      waypoints: [
        { name: 'Camp David', elev: 1985, km: 0, type: 'basecamp', note: 'Parkir & loket resmi', coords: [107.7420, -7.3120] },
        { name: 'Kawah Papandayan', elev: 2150, km: 1.8, type: 'danger', note: 'Waspada bau belerang', coords: [107.7370, -7.3150] },
        { name: 'Pondok Saladah', elev: 2280, km: 3.6, type: 'camp', note: 'Area camp luas & ada sumber air', coords: [107.7330, -7.3175] },
        { name: 'Hutan Mati & Tegal Alun', elev: 2665, km: 6.2, type: 'summit', note: 'Spot foto & edelweiss', coords: [107.7300, -7.3190] }
      ]
    }
  ],

  academyModules: [
    {
      id: 'mod-1',
      subfeature: 'Hiking Safety',
      title: 'Edukasi Dasar Keselamatan Pendakian',
      duration: '6 menit baca + Video',
      level: 'Dasar',
      videoAuthor: '@terokalana',
      videoUrl: 'https://www.tiktok.com/@terokalana/video/7637079080009207060',
      videoEmbedUrl: 'https://www.tiktok.com/embed/v2/7637079080009207060',
      summary: 'Aturan dasar mendaki, sistem layering pakaian, dan manajemen air serta logistik.',
      points: [
        'Terapkan sistem 3 lapis (base layer cepat kering, mid layer fleece, outer layer tahan angin/air).',
        'Bawa minimal 2–3 liter air per hari dan camilan tinggi kalori (kacang, cokelat, kurma).',
        'Selalu lapor ke basecamp dan jangan memisahkan diri dari rombongan.'
      ]
    },
    {
      id: 'mod-2',
      subfeature: 'First Aid',
      title: 'Panduan Pertolongan Pertama (P3K)',
      duration: '5 menit baca + Video',
      level: 'Dasar',
      videoAuthor: '@carumby.adventure',
      videoUrl: 'https://www.tiktok.com/@carumby.adventure/video/7467161462440561925',
      videoEmbedUrl: 'https://www.tiktok.com/embed/v2/7467161462440561925',
      summary: 'Penanganan cedera ringan, terkilir, lecet, dan luka di jalur pendakian.',
      points: [
        'Gunakan metode RICE (Rest, Ice, Compression, Elevation) untuk keseleo.',
        'Bersihkan luka dengan antiseptik dan tutup dengan kasa steril.',
        'Siapkan obat pribadi, plester luka, perban elastis, dan oralit.'
      ]
    },
    {
      id: 'mod-3',
      subfeature: 'Hypothermia Education',
      title: 'Gejala & Penanganan Awal Hipotermia',
      duration: '8 menit baca + Video',
      level: 'Wajib',
      videoAuthor: '@shifakelana',
      videoUrl: 'https://www.tiktok.com/@shifakelana/video/7371820510700686597',
      videoEmbedUrl: 'https://www.tiktok.com/embed/v2/7371820510700686597',
      summary: 'Mengenali gejala awal hipotermia (menggigil hebat, bicara melantur) dan penanganan cepat.',
      points: [
        'Segera ganti pakaian basah dengan pakaian kering dan masukkan ke dalam sleeping bag.',
        'Berikan minuman hangat manis (hindari kafein/alkohol) dan lindungi dari angin.',
        'Selalu bawa emergency blanket (thermal foil) di saku luar tas.'
      ]
    },
    {
      id: 'mod-4',
      subfeature: 'Emergency Guide',
      title: 'Panduan Pendakian Ketika Tersesat',
      duration: '5 menit baca + Video',
      level: 'Wajib',
      videoAuthor: '@darmaptr10',
      videoUrl: 'https://www.tiktok.com/@darmaptr10/video/7425467401283685638',
      videoEmbedUrl: 'https://www.tiktok.com/embed/v2/7425467401283685638',
      summary: 'Langkah taktis saat tersesat, badai, atau ada anggota rombongan yang cedera berat.',
      points: [
        'Terapkan prinsip STOP (Sit, Think, Observe, Plan) jika merasa kehilangan jalur.',
        'Gunakan peluit (3x tiupan pendek berulang) sebagai sinyal darurat standar.',
        'Catat koordinat terakhir pada aplikasi offline sebelum baterai habis.'
      ]
    },
    {
      id: 'mod-5',
      subfeature: 'Weather Awareness',
      title: 'Edukasi Menghadapi Perubahan Cuaca',
      duration: '4 menit baca + Video',
      level: 'Wajib',
      videoAuthor: '@antarestar_outdoor',
      videoUrl: 'https://www.tiktok.com/@antarestar_outdoor/video/7496796771218410759',
      videoEmbedUrl: 'https://www.tiktok.com/embed/v2/7496796771218410759',
      summary: 'Membaca tanda perubahan cuaca gunung, kabut tebal, dan risiko angin puncak.',
      points: [
        'Periksa prakiraan cuaca dan persentase kelayakan mendaki sebelum berangkat.',
        'Hentikan summit attack jika jarak pandang < 10 meter atau angin kencang.',
        'Lapisi isi carrier dengan dry bag atau trash bag agar pakaian tetap kering.'
      ]
    },
    {
      id: 'mod-6',
      subfeature: 'Eco-Hiking',
      title: 'Panduan Pendakian Pengelolaan Sampah Saat Mendaki',
      duration: '4 menit baca + Video',
      level: 'Wajib',
      videoAuthor: '@furkyrs',
      videoUrl: 'https://www.tiktok.com/@furkyrs/video/7536955492241788216',
      videoEmbedUrl: 'https://www.tiktok.com/embed/v2/7536955492241788216',
      summary: 'Prinsip bawa turun sampah kembali, tidak memetik edelweiss, dan menjaga sumber air.',
      points: [
        'Bawa kantong sampah khusus dan pastikan seluruh sampah plastik dibawa turun.',
        'Jangan mencuci peralatan makan langsung di sungai/mata air gunung.',
        'Tetap berada di jalur resmi untuk mencegah erosi dan kerusakan vegetasi.'
      ]
    }
  ],

  checklistTemplate: [
    { id: 'c1', category: 'Wajib', label: 'Jaket tahan angin & hujan (Waterproof)' },
    { id: 'c2', category: 'Wajib', label: 'Sepatu gunung dengan grip baik' },
    { id: 'c3', category: 'Wajib', label: 'Headlamp + baterai cadangan' },
    { id: 'c4', category: 'Wajib', label: 'P3K pribadi & Emergency Blanket' },
    { id: 'c5', category: 'Wajib', label: 'Air minum min. 2 Liter & logistik' },
    { id: 'c6', category: 'Dokumen', label: 'KTP asli & e-Voucher SIMAKSI (Mode Demo)' },
    { id: 'c7', category: 'Disarankan', label: 'Trekking pole & sarung tangan' },
    { id: 'c8', category: 'Disarankan', label: 'Kantong sampah (Trash bag) Eco-Hiking' }
  ],

  physicalExercises: {
    Pemula: [
      {
        id: 'ex-p1',
        name: 'Jogging Ringan / Brisk Walk',
        target: '20–30 menit • 3x/minggu',
        cue: 'Jaga napas ritmis untuk melatih daya tahan jantung dan paru-paru.',
        mediaUrl: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=500&q=80'
      },
      {
        id: 'ex-p2',
        name: 'Naik-Turun Tangga (Step-Up)',
        target: '3 set × 12 menit',
        cue: 'Fokus menapak penuh di anak tangga untuk menguatkan otot paha dan betis.',
        mediaUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=500&q=80'
      },
      {
        id: 'ex-p3',
        name: 'Bodyweight Squat',
        target: '3 set × 15 repetisi',
        cue: 'Punggung lurus, dorong pinggul ke belakang agar lutut tidak melewati ujung kaki.',
        mediaUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=500&q=80'
      }
    ],
    Menengah: [
      {
        id: 'ex-m1',
        name: 'Lari Kardio Tempo',
        target: '40 menit • 3x/minggu',
        cue: 'Pertahankan kecepatan stabil untuk simulasi durasi tanjakan panjang.',
        mediaUrl: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=500&q=80'
      },
      {
        id: 'ex-m2',
        name: 'Walking Lunges & Squat',
        target: '4 set × 12 repetisi/kaki',
        cue: 'Melatih keseimbangan satu kaki dan kekuatan paha saat melangkah di jalur terjal.',
        mediaUrl: 'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?auto=format&fit=crop&w=500&q=80'
      },
      {
        id: 'ex-m3',
        name: 'Plank & Core Stability',
        target: '3 set × 45 detik',
        cue: 'Kencangkan otot perut agar postur tetap tegap saat memikul carrier.',
        mediaUrl: 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?auto=format&fit=crop&w=500&q=80'
      }
    ],
    Mahir: [
      {
        id: 'ex-h1',
        name: 'Weighted Step-Up (Beban 8–10 kg)',
        target: '4 set × 15 menit',
        cue: 'Gunakan carrier berisi beban untuk adaptasi bahu, pinggang, dan lutut.',
        mediaUrl: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=500&q=80'
      },
      {
        id: 'ex-h2',
        name: 'Incline Walk / Hill Sprint',
        target: '45 menit • 3x/minggu',
        cue: 'Latihan tanjakan curam untuk meningkatkan kapasitas VO2 Max di ketinggian.',
        mediaUrl: 'https://images.unsplash.com/photo-1502224562085-639556652f33?auto=format&fit=crop&w=500&q=80'
      },
      {
        id: 'ex-h3',
        name: 'Single-Leg Squat & Core',
        target: '3 set × 10 repetisi/kaki',
        cue: 'Memperkuat stabilitas pergelangan kaki di medan berbatu dan turunan curam.',
        mediaUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=500&q=80'
      }
    ]
  },

  trips: [
    {
      id: 'trip-ciremai-1',
      mountainId: 'ciremai',
      title: 'Open Trip Ciremai via Palutungan 2H1M',
      partner: 'Kumaha Adventure',
      partnerVerified: true,
      date: '14–15 Des 2026',
      price: 485000,
      quotaLeft: 6,
      includes: ['Simulasi SIMAKSI', 'Tenda & Alat Masak Tim', 'Guide Lokal', 'Dokumentasi'],
      image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'trip-papandayan-1',
      mountainId: 'papandayan',
      title: 'Open Trip Papandayan Ramah Pemula',
      partner: 'Kumaha Adventure',
      partnerVerified: true,
      date: '20–21 Des 2026',
      price: 350000,
      quotaLeft: 10,
      includes: ['Simulasi SIMAKSI', 'Guide & P3K', 'Makan 2x di Gunung', 'Dokumentasi'],
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'trip-cikuray-1',
      mountainId: 'cikuray',
      title: 'Ekspedisi Sunrise Cikuray 2H1M',
      partner: 'Garut Outdoor',
      partnerVerified: true,
      date: '27–28 Des 2026',
      price: 390000,
      quotaLeft: 4,
      includes: ['Guide Lokal', 'Logistik Tim', 'Tenda Kapasitas 4P'],
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80'
    }
  ],

  gearItems: [
    { id: 'g1', name: 'Tenda Kapasitas 4P Double Layer', partner: 'Kumaha Adventure', pricePerDay: 45000, stock: 8, terms: 'Wajib KTP asli saat ambil, denda telat Rp15rb/hari', specs: 'Kapasitas 4 orang • Double layer tahan hujan (PU 3000mm) • Frame alloy • Berat 3,2 kg • Termasuk pasak & tali guyline', image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=400&q=80' },
    { id: 'g2', name: 'Carrier 60L + Rain Cover', partner: 'Kumaha Adventure', pricePerDay: 30000, stock: 12, terms: 'Kondisi bersih saat kembali, gratis rain cover', specs: 'Kapasitas 60 Liter • Backsystem ergonomis (air-mesh) • Frame aluminium • Termasuk rain cover waterproof', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80' },
    { id: 'g3', name: 'Sleeping Bag Polar Hangat', partner: 'Kumaha Adventure', pricePerDay: 15000, stock: 20, terms: 'Dicuci oleh mitra setelah pemakaian', specs: 'Bahan luar parasut ripstop • Lapisan dalam polar tebal • Suhu nyaman 5–15°C • Model mummy/tikar', image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=400&q=80' },
    { id: 'g4', name: 'Kompor Portable + Nesting', partner: 'Kumaha Adventure', pricePerDay: 20000, stock: 10, terms: 'Tidak termasuk gas kaleng', specs: 'Kompor windproof lipat • Set nesting aluminium (panci, wajan, teko, 2 mangkuk) • Pouch penyimpanan', image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=400&q=80' },
    { id: 'g5', name: 'Trekking Pole (Sepasang)', partner: 'Kumaha Adventure', pricePerDay: 15000, stock: 15, terms: 'Cek kunci pengatur tinggi sebelum berangkat', specs: 'Sepasang (2 pcs) • Bahan Duralumin ringan • Anti-shock spring • Panjang fleksibel 65–135 cm', image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=400&q=80' }
  ],

  rentalReviews: [
    { partner: 'Kumaha Adventure', user: 'Dika S.', rating: 5, comment: 'Tenda bersih, tidak bocor saat hujan di Ciremai. Pengambilan cepat!' },
    { partner: 'Kumaha Adventure', user: 'Nadia P.', rating: 4.8, comment: 'Carrier nyaman dan admin ramah menjelaskan cara pasang frame.' }
  ],

  initialOrders: [
    {
      id: 'ORD-2026-001',
      userName: 'Rani (Demo Pendaki)',
      type: 'Open Trip + Sewa Alat',
      title: 'Open Trip Papandayan Ramah Pemula',
      gearSummary: 'Sleeping Bag Polar Hangat (2 hari)',
      total: 380000,
      platformFee: 20000,
      status: 'Menunggu Konfirmasi Mitra',
      createdAt: '27 Nov 2026, 19:30'
    }
  ],

  initialPartners: [
    { id: 'p1', name: 'Kumaha Adventure', city: 'Tasikmalaya / Kuningan', rating: 4.9, verified: true, status: 'Aktif' },
    { id: 'p2', name: 'Garut Outdoor', city: 'Garut', rating: 4.7, verified: true, status: 'Aktif' },
    { id: 'p3', name: 'Ciremai Basecamp Rental', city: 'Kuningan', rating: 4.5, verified: false, status: 'Menunggu Verifikasi' }
  ]
};
