import { BrainCircuit, BookOpen, Clock, Smile, Footprints as Footsteps, Droplets } from 'lucide-react';

export const tipsData = [
  {
    title: "Teknik Pernapasan",
    description: "Latihan pernapasan dalam untuk menenangkan sistem saraf.",
    category: "Relaksasi",
    icon: Droplets,
    bgColor: "bg-blue-100 dark:bg-blue-900/50",
    iconColor: "text-blue-500",
    textColor: "text-blue-700 dark:text-blue-300",
  },
  {
    title: "Aktivitas Fisik",
    description: "Gerakkan tubuhmu untuk melepaskan endorfin dan mengurangi stres.",
    category: "Energi",
    icon: Footsteps,
    bgColor: "bg-green-100 dark:bg-green-900/50",
    iconColor: "text-green-500",
    textColor: "text-green-700 dark:text-green-300",
  },
  {
    title: "Menulis Jurnal",
    description: "Tuangkan pikiran dan perasaanmu untuk mendapatkan kejernihan.",
    category: "Refleksi",
    icon: BookOpen,
    bgColor: "bg-yellow-100 dark:bg-yellow-900/50",
    iconColor: "text-yellow-500",
    textColor: "text-yellow-700 dark:text-yellow-300",
  },
  {
    title: "Manajemen Waktu",
    description: "Atur prioritas untuk mengurangi rasa kewalahan dan cemas.",
    category: "Produktivitas",
    icon: Clock,
    bgColor: "bg-orange-100 dark:bg-orange-900/50",
    iconColor: "text-orange-500",
    textColor: "text-orange-700 dark:text-orange-300",
  },
  {
    title: "Self-Talk Positif",
    description: "Ubah cara kamu berbicara pada diri sendiri menjadi lebih suportif.",
    category: "Pola Pikir",
    icon: Smile,
    bgColor: "bg-pink-100 dark:bg-pink-900/50",
    iconColor: "text-pink-500",
    textColor: "text-pink-700 dark:text-pink-300",
  },
  {
    title: "Mindfulness",
    description: "Latih kesadaran pada saat ini untuk mengurangi kekhawatiran.",
    category: "Ketenangan",
    icon: BrainCircuit,
    bgColor: "bg-purple-100 dark:bg-purple-900/50",
    iconColor: "text-purple-500",
    textColor: "text-purple-700 dark:text-purple-300",
  }
];

export const tipsResponses = {
  breathing: [
    "Yuk, coba tenangkan napas sejenak! 🧘 Coba deh **Teknik Pernapasan Kotak**: tarik napas selama 4 detik, tahan 4 detik, hembuskan 4 detik, lalu jeda 4 detik sebelum mulai lagi. Ini membantu mereset sistem sarafmu yang tegang dan mengirim sinyal 'aman' ke otak. Lakukan beberapa putaran sampai kamu merasa lebih rileks.",
    "Saat pikiran terasa kalut, kembali ke napas adalah kuncinya. ✨ Coba **Pernapasan 4-7-8**: tarik napas dari hidung selama 4 detik, tahan selama 7 detik, lalu hembuskan perlahan lewat mulut selama 8 detik. Teknik ini ampuh banget untuk meredakan cemas dengan cepat karena memaksa jantung berdetak lebih pelan.",
  ],
  physical: [
    "Nggak perlu olahraga berat, kok! Coba deh **jalan kaki 10 menit** di sekitar rumah 🚶. Fokus pada langkah kakimu dan udara segar di sekitarmu. Gerakan ritmis ini bisa membantu membersihkan pikiran yang kusut dan melepaskan endorfin, si hormon bahagia. Anggap aja ini 'reset' singkat buat tubuh dan pikiranmu!",
    "Kalau kamu merasa lesu, coba **lakukan peregangan ringan** selama 5 menit. Rentangkan tangan ke atas, sentuh ujung kaki, putar leher perlahan. Gerakan ini melancarkan sirkulasi darah dan melemaskan otot yang tegang karena stres. Ini cara simpel untuk bilang 'halo lagi' sama badanmu. 💪",
  ],
  journaling: [
    "Pikiranmu lagi penuh? Ambil buku dan pulpen! 📖 Coba **Brain Dump**: tulis semua yang ada di kepalamu tanpa henti selama 5–10 menit, tanpa sensor, tanpa peduli tulisan jelek. Ini seperti 'mengosongkan sampah' dari pikiran, membuatnya terasa lebih lega dan jernih setelahnya. Kamu akan kaget betapa banyak ruang kosong yang tercipta!",
    "Yuk, fokus ke hal baik! Coba **Gratitude Journal**: sebelum tidur, tulis tiga hal yang kamu syukuri hari ini, sekecil apa pun itu. ✨ Mungkin secangkir kopi yang nikmat atau teman yang menyapa. Latihan ini secara perlahan 'melatih' otakmu untuk mencari hal-hal positif, bahkan di hari yang berat sekalipun.",
  ],
  timeManagement: [
    "Merasa kewalahan dengan tugas? Coba **Aturan Dua Menit** ⏰. Jika ada tugas yang bisa selesai dalam dua menit, langsung kerjakan sekarang juga! Seperti membalas email singkat atau merapikan meja. Menyelesaikan tugas-tugas kecil ini memberikan rasa pencapaian instan dan mengurangi daftar 'to-do' yang menumpuk.",
    "Prioritaskan energimu, bukan cuma waktumu! Gunakan **Matriks Eisenhower**: bagi tugasmu jadi empat kuadran (Penting & Mendesak, Penting & Tidak Mendesak, Tidak Penting & Mendesak, Tidak Penting & Tidak Mendesak). Fokuslah pada yang 'Penting', bukan hanya yang 'Mendesak'. Ini membantumu bekerja lebih cerdas, bukan hanya lebih keras. 💡",
  ],
  positiveSelfTalk: [
    "Cara kita bicara pada diri sendiri itu penting banget. Coba ganti kritik internalmu dengan dukungan. 💬 Saat kamu membuat kesalahan, alih-alih bilang 'Aku bodoh banget', coba katakan, **'Tidak apa-apa, semua orang membuat kesalahan. Aku bisa belajar dari ini.'** Perlakukan dirimu seperti kamu memperlakukan teman baikmu.",
    "Buat 'mantra' positif untuk dirimu sendiri! ✨ Pilih satu kalimat penyemangat singkat seperti **'Aku mampu melewati ini'** atau **'Aku lebih kuat dari yang aku kira.'** Ucapkan dalam hati saat kamu merasa cemas atau ragu. Ini seperti memberikan dorongan semangat instan untuk dirimu sendiri kapan pun dibutuhkan.",
  ],
  mindfulness: [
    "Coba deh **Latihan Grounding 5-4-3-2-1** untuk kembali ke saat ini. Sebutkan: 5 hal yang bisa kamu lihat, 4 hal yang bisa kamu sentuh, 3 hal yang bisa kamu dengar, 2 hal yang bisa kamu cium, dan 1 hal yang bisa kamu rasakan (rasa kopi di mulut, misalnya). 🧘‍♀️ Ini menarik pikiranmu dari kekhawatiran masa depan ke kenyataan saat ini.",
    "Lakukan aktivitas sehari-hari dengan penuh kesadaran. Misalnya, saat **minum teh atau kopi ☕**. Perhatikan warnanya, rasakan hangatnya cangkir, cium aromanya, dan nikmati setiap tegukan. Latihan kecil ini mengajarkan pikiranmu untuk fokus pada satu hal dan menenangkan 'keramaian' di dalam kepala.",
  ],
  default: [
    "Hei, kamu hebat sudah mencari cara untuk merasa lebih baik! Terkadang, langkah terkecil adalah yang paling berarti. Tetap semangat, ya! ✨",
    "Ingat, merawat diri itu bukan egois, tapi penting. Kamu sudah melakukan yang terbaik hari ini! 💪",
  ]
};