import { Smile, Meh, Frown, AlertTriangle } from 'lucide-react';

export const moods = [
  { 
    id: 'happy', 
    label: 'Senang', 
    icon: Smile, 
    color: 'text-green-400', 
    theme: 'light',
    responses: [
      "Merasa senang itu seperti cuaca cerah di dalam hati! 🌤️ Mungkin kamu merasa ringan, penuh energi, dan senyum terus mengembang di wajah. Ini bisa dipicu oleh hal kecil seperti mendengar lagu favoritmu atau sekadar menikmati secangkir kopi pagi. ✨ Coba deh, pejamkan mata sejenak dan nikmati perasaan ini sepenuhnya. Apa satu hal kecil yang membuatmu tersenyum hari ini?",
      "Senang itu kayak playlist lagu favoritmu yang tiba-tiba diputar! 🎶 Badan terasa lebih bersemangat, pikiran jadi positif, dan rasanya semua hal jadi mungkin. Mungkin karena ada teman yang menyapa atau kerjaan selesai tepat waktu. Coba deh, pertahankan perasaan ini dengan bersyukur untuk tiga hal kecil. Apa momen puncak kebahagiaanmu hari ini?",
      "Warna bahagia itu seperti kuning cerah! 🌻 Kamu mungkin merasa hangat, optimis, dan ingin berbagi kebaikan dengan orang lain. Perasaan ini bisa datang dari pencapaian kecil atau pujian tulus dari seseorang. Untuk menikmatinya, coba tarik napas dalam-dalam dan katakan 'terima kasih' pada dirimu sendiri. Momen apa yang membuat hatimu terasa hangat hari ini?",
    ],
  },
  { 
    id: 'neutral', 
    label: 'Biasa saja', 
    icon: Meh, 
    color: 'text-yellow-400', 
    theme: 'light',
    responses: [
      "Merasa 'biasa saja' itu normal banget, kok. Ibaratnya cuaca yang sedikit berawan tapi nggak hujan. ☁️ Kamu mungkin tidak merasa sedih atau senang, hanya menjalani hari seperti biasa. Mungkin karena rutinitas yang monoton atau tidak ada sesuatu yang spesial terjadi. Tidak apa-apa untuk berada di titik ini. Coba deh, lakukan peregangan ringan untuk menyegarkan tubuh. Apa yang kamu butuhkan saat ini untuk merasa sedikit lebih baik?",
      "Mood 'biasa saja' itu seperti musik latar yang tenang, nggak heboh tapi juga nggak senyap. 🎼 Kamu berfungsi normal, tapi mungkin kurang semangat. Ini sering terjadi di tengah minggu yang sibuk atau saat kurang tidur. Coba ambil jeda lima menit, lihat ke luar jendela, dan biarkan pikiranmu istirahat. Hal sederhana apa yang bisa membawa sedikit warna ke harimu?",
      "Netral itu seperti warna abu-abu yang tenang. Tidak ada emosi yang dominan, hanya perasaan datar. Mungkin kamu lelah secara mental atau fisik. Ini adalah sinyal dari tubuh untuk istirahat. Coba tulis satu kalimat tentang apa yang kamu rasakan di jurnal. Apa satu hal yang bisa kamu lakukan untuk dirimu sendiri sekarang?",
    ],
  },
  { 
    id: 'sad', 
    label: 'Sedih', 
    icon: Frown, 
    color: 'text-blue-400', 
    theme: 'dark',
    responses: [
      "Merasa sedih itu seperti hujan gerimis yang membasahi hati. 🌧️ Mungkin kamu merasa berat, lesu, dan ingin menyendiri. Perasaan ini bisa muncul karena kecewa, kehilangan, atau bahkan tanpa alasan yang jelas. Izinkan dirimu merasakan kesedihan ini, jangan dilawan. Coba peluk dirimu sendiri dan ambil napas dalam-dalam. Apa yang paling berat di hatimu saat ini?",
      "Sedih itu seperti mendengarkan lagu melankolis yang menyentuh. 🎻 Rasanya seperti ada beban di dada dan energi terkuras. Mungkin ada kenangan lama yang muncul atau harapan yang tak terwujud. Sangat wajar merasakan ini. Coba tuliskan apa yang kamu rasakan, biarkan semuanya keluar. Jika perasaan ini bisa bicara, apa yang akan dikatakannya?",
      "Warna kesedihan itu seperti biru tua. Dalam dan tenang, tapi juga terasa berat. 💙 Mungkin bahumu terasa tegang dan matamu sembap. Ini adalah cara tubuhmu memproses luka. Tidak apa-apa untuk tidak baik-baik saja. Coba buat secangkir teh hangat dan istirahat sejenak. Apa satu hal kecil yang bisa memberimu sedikit kenyamanan sekarang?",
    ],
  },
  { 
    id: 'anxious', 
    label: 'Cemas', 
    icon: AlertTriangle, 
    color: 'text-red-400', 
    theme: 'dark',
    responses: [
      "Cemas itu rasanya seperti ada alarm yang terus berbunyi di kepalamu. 🚨 Jantung mungkin berdebar kencang, napas jadi pendek, dan pikiran terus berputar memikirkan 'gimana kalau nanti...'. Ini bisa dipicu oleh tenggat waktu pekerjaan atau sekadar memikirkan masa depan. Ingat, kamu aman. Coba letakkan tangan di dada dan rasakan detak jantungmu perlahan melambat. Apa pikiran yang paling mengganggumu saat ini?",
      "Merasa cemas itu seperti terjebak dalam badai pikiran. 🌪️ Kamu mungkin merasa gelisah, sulit fokus, dan otot-ototmu tegang. Seringkali, ini adalah respons tubuh terhadap stres atau ketidakpastian. Ini sangat melelahkan, jadi bersikaplah baik pada dirimu. Coba teknik grounding: sebutkan 3 benda yang bisa kamu lihat di sekitarmu. Apa yang bisa membuatmu merasa lebih berpijak pada saat ini?",
      "Cemas itu seperti musik dengan beat yang terlalu cepat dan nggak beraturan. ⚡ Kamu merasa harus waspada terus-menerus, bahkan saat tidak ada bahaya nyata. Mungkin perutmu terasa tidak nyaman atau tanganmu berkeringat. Ini adalah sinyal tubuhmu sedang 'siaga'. Coba tarik napas perlahan selama 4 hitungan dan hembuskan selama 6 hitungan. Apa yang bisa kamu kontrol saat ini, sekecil apa pun itu?",
    ],
  }
];