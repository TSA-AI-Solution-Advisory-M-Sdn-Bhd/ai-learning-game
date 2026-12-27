addWorld({
  name: 'Bab 8: Tanggungjawab dan Tadbir Urus', sub: 'Boleh buat tidak bermakna patut dibuat',
  boss: {
    name: 'Berat Sebelah', say: '“Data dahulu memang begini, saya hanya belajar daripadanya.”', win: 'Anda tahu menetapkan sempadan untuk teknologi. Dalam bab terakhir, jadikan apa yang dipelajari hasil kerja anda sendiri.',
    qs: [
      S('Syarikat mahu menggunakan AI untuk menapis resume secara automatik tanpa memberitahu pemohon dan tanpa saluran rayuan. Apakah masalah utamanya?', ['Keputusan yang besar kesannya tiada ketelusan, semakan manusia dan saluran rayuan', 'Teks resume terlalu panjang, tetingkap konteks mungkin tidak muat dan ada yang terlepas', 'Tiada masalah, mesin tiada perasaan dan pasti lebih adil daripada manusia', 'Model tidak cukup besar, selesai jika ditukar kepada yang lebih banyak parameter'], 'Pengambilan pekerja ialah kegunaan berisiko tinggi di banyak tempat. Perlu pemberitahuan, pengawasan dan cara membetulkannya.'),
      M('Apa yang perlu dipastikan sebelum melancarkan fungsi AI yang mengendalikan data pelanggan?', ['Ada asas undang-undang dan pengguna dimaklumkan', 'Hanya data yang perlu dikumpul', 'Cara penyedia menyimpan dan menggunakan data', 'Cara pengguna meminta data dipadam'], ['Alamat pejabat pesaing'], 'Sah, minimum, telus, boleh dipadam.'),
      S('Anda menerima mesej suara “bos” yang mendesak anda memindahkan wang. Suaranya sama sebiji. Apa patut dibuat?', ['Telefon semula nombor yang anda tahu, atau sahkan secara bersemuka', 'Minta dia ulang dan dengar sama ada ada bunyi mesin', 'Pindahkan sedikit dahulu, selebihnya selepas disahkan diterima', 'Tanya satu soalan, jika cepat menjawab dia orang sebenar'], 'Suara kini boleh dipalsukan. Mendesak dan perlu dirahsiakan ialah tanda penipuan yang biasa.')
    ]
  },
  levels: [
    {
      t: 'Bias dan keadilan', hook: 'Model belajar daripada data lampau. Jika dahulu tidak adil, ia akan mempelajari ketidakadilan itu dengan cepat dan konsisten.',
      body: R`
## Dari mana datangnya berat sebelah
- **Berat sebelah sejarah**: dahulu kebanyakan yang diambil bekerja ialah lelaki, jadi model belajar memberi lelaki markah lebih tinggi.
- **Berat sebelah sampel**: sedikit sahaja orang berkulit gelap dalam gambar latihan, jadi kadar ralat bagi mereka lebih tinggi.
- **Berat sebelah label**: orang yang melabel membawa pandangan sendiri.
- **Pemboleh ubah proksi**: lajur “kaum” dipadam, tetapi poskod masih mendedahkannya secara tidak langsung.
- **Berat sebelah penggunaan**: model yang berkesan di satu bandar terus dipindahkan ke bandar lain.

## Perkara yang benar-benar berlaku
- Alat percubaan pengambilan pekerja sebuah syarikat besar mengurangkan markah resume yang mengandungi perkataan “wanita”. Akhirnya ia dihentikan.
- Kajian mendapati sesetengah sistem analisis wajah komersial jauh lebih kerap silap bagi wanita berkulit gelap berbanding lelaki berkulit cerah.

## Keadilan tiada satu takrif sahaja
- Adakah **kadar lulus** setiap kumpulan sama?
- Adakah **orang yang layak** dalam setiap kumpulan ada peluang dipilih yang sama?
- Adakah markah yang sama membawa **kebarangkalian sebenar** yang sama bagi setiap kumpulan?

Matematik telah membuktikan bahawa apabila kadar sebenar kumpulan berbeza, semua ini biasanya **tidak dapat dipenuhi serentak**. Memilih yang mana ialah pertimbangan nilai. Pihak yang terlibat perlu berbincang, bukan menyerahkannya kepada algoritma.

## Apa yang boleh dibuat
1. Lihat metrik mengikut kumpulan, bukan jumlah sahaja.
2. Semak data latihan mewakili siapa dan siapa yang tiada.
3. Tulis **kad model**: kegunaan, sumber data, had, prestasi setiap kumpulan.
4. Kekalkan semakan manusia dan saluran rayuan bagi keputusan penting.
5. Terus memantau selepas dilancarkan.
> Jika senggatan pembaris memang sudah tersalah, ukuran yang paling teliti pun tetap salah.`,
      lab: { k: 'fair', title: 'Satu garis, adilkah bagi dua kumpulan', ask: 'Kedua-dua kumpulan sama mampu membayar balik, tetapi kumpulan B kurang rekod lampau, jadi markahnya sentiasa lebih rendah daripada sepatutnya. Alihkan garis kelulusan dan lihat kadar lulus kedua-duanya.' },
      terms: [['Bias algoritma', 'Sistem menghasilkan perbezaan hasil yang tidak wajar bagi kumpulan tertentu.'], ['Pemboleh ubah proksi', 'Ciri yang nampak tiada kaitan tetapi mencerminkan sifat sensitif secara tidak langsung.'], ['Kad model', 'Dokumen yang menerangkan kegunaan, data, had dan prestasi model.'], ['Penilaian mengikut kumpulan', 'Mengira metrik secara berasingan bagi setiap kumpulan orang.']],
      q: [
        S('Jika lajur “jantina” dipadam, adakah berat sebelah hilang?', ['Belum tentu, ciri lain mungkin mendedahkan jantina secara tidak langsung', 'Pasti hilang, apa yang model tidak nampak tidak menjejaskan hasil', 'Jadi lebih teruk, jadi lajur ini perlu disalin beberapa kali', 'Tidak, kerana model akan mencari jantina di internet sendiri'], 'Inilah masalah pemboleh ubah proksi.'),
        S('Accuracy keseluruhan model 95%. Apa lagi yang perlu dilihat?', ['Prestasi bagi setiap kumpulan secara berasingan', 'Tiada, 95% sudah sangat tinggi', 'Berapa lama latihan dan berapa kad grafik digunakan', 'Sama ada algoritma lain boleh mencapai 96%'], 'Jumlah markah boleh menyembunyikan banyak ralat dalam satu kumpulan.'),
        S('Beberapa takrif keadilan saling bercanggah. Apa patut dibuat?', ['Bincang dengan pihak terlibat mengikut keadaan, dan umumkan sebab pilihan itu', 'Pilih yang paling mudah dicapai, tidak mungkin semua dipenuhi, dan tidak perlu diterangkan', 'Biar model memilih sendiri, itu paling neutral', 'Penuhi semua takrif serentak, boleh jika model cukup besar'], 'Ini pilihan nilai, bukan masalah teknikal semata-mata.')
      ]
    },
    {
      t: 'Privasi dan data', hook: 'Sebelum menampal data pelanggan ke kotak sembang, berhenti tiga saat. Ke mana ia pergi? Siapa boleh melihatnya? Berapa lama disimpan?',
      body: R`
## Apa yang dikira maklumat peribadi
Nama, telefon, nombor kad pengenalan, alamat, lokasi, gambar, suara, rekod perubatan, dan gabungan beberapa maklumat yang boleh mengenal pasti seseorang. Maklumat kesihatan, kewangan, biometrik dan kanak-kanak mempunyai syarat yang lebih ketat.

## Empat perkara perlu tahu sebelum guna servis AI
1. **Adakah input digunakan untuk latihan**? Boleh dimatikan? Versi peribadi dan syarikat selalunya berbeza.
2. **Berapa lama disimpan**? Boleh dipadam?
3. **Di negara atau wilayah mana** data disimpan?
4. Adakah **perjanjian pemprosesan data** ditandatangani?

## Prinsip asas
- **Seminimum mungkin**: kumpul dan hantar yang benar-benar perlu sahaja.
- **Had tujuan**: data untuk tujuan A tidak boleh digunakan secara senyap untuk B.
- **Makluman dan persetujuan**: pengguna tahu apa yang anda buat.
- **Perlindungan keselamatan**: penyulitan, kebenaran, log.
- **Menghormati hak**: pengguna boleh melihat, membetulkan dan memadam data.

Setiap tempat ada undang-undang sendiri, contohnya GDPR di Kesatuan Eropah, Undang-undang Perlindungan Maklumat Peribadi di China, serta PDPA di Singapura dan Malaysia. Ikut peraturan tempatan terkini, dan tanya pakar jika tidak pasti.

## Cara teknikal
- **Penyamaran data**: ganti nama dan telefon dengan pemegang tempat sebelum dihantar, dan tukar semula selepas menerima jawapan.
- **Jalankan secara tempatan**: proses kandungan sensitif dengan model terbuka di mesin sendiri.
- **Privasi pembezaan**: tambah sedikit hingar rawak supaya tiada individu dapat diteka.
- **Pembelajaran bersekutu**: data kekal pada peranti masing-masing, hanya kemas kini model ditukar.

!! Model mungkin mengingati kandungan data latihan. Selepas fine-tuning dengan data peribadi, ia mungkin menyebutnya dalam jawapan.`,
      lab: { k: 'redact', title: 'Samarkan dahulu sebelum menghantar', ask: 'Ubah teks dalam kotak dan lihat maklumat peribadi yang ditemui oleh peraturan secara automatik. Kemudian fikir: apa yang terlepas?' },
      terms: [['Maklumat peribadi', 'Maklumat yang boleh mengenal pasti seseorang, sendirian atau bersama maklumat lain.'], ['Penyamaran data', 'Menyembunyikan atau menggantikan kandungan sensitif.'], ['Prinsip seminimum mungkin', 'Prinsip penyulitan data', 'Prinsip hasil boleh diterangkan', 'Prinsip siapa cepat dia dapat'], ['Privasi pembezaan', 'Teknik melindungi individu dengan menambah hingar terkawal.'], ['Pembelajaran bersekutu', 'Cara latihan di mana data tidak meninggalkan peranti dan hanya kemas kini model dikongsi.']],
      q: [
        S('Rakan sekerja mahu menampal senarai penuh pelanggan ke alat sembang versi peribadi untuk dianalisis. Apa cadangan anda?', ['Semak dasar syarikat dahulu dan buang maklumat peribadi', 'Tidak mengapa, tulis sahaja “jangan sebarkan” dalam prompt', 'Hantar sebagai tangkapan skrin supaya AI tidak dapat membaca nama', 'Hantar beberapa bahagian, kandungan tidak lengkap tiada risiko'], 'Terma data versi peribadi mungkin tidak memenuhi keperluan syarikat.'),
        S('Untuk mencadangkan kasut, aplikasi meminta akses kepada senarai kenalan pengguna. Ini melanggar apa?', ['Prinsip seminimum mungkin', 'Teorem Pythagoras', 'Hukum penskalaan', 'Early stopping'], 'Mencadangkan kasut tidak memerlukan senarai kenalan.'),
        S('Nama diganti dengan “Encik X”, tetapi syarikat, jawatan dan tarikh lahir dikekalkan. Apa kesannya?', ['Orang itu mungkin masih boleh dikenal pasti', 'Sudah tanpa nama sepenuhnya dan boleh diterbitkan', 'Tanpa nama, ia bukan maklumat peribadi', 'Hanya orang itu sendiri yang boleh mengecamnya'], 'Gabungan beberapa maklumat selalunya cukup untuk menentukan seorang individu.')
      ]
    },
    {
      t: 'Keselamatan AI', hook: 'Memasang AI dalam aplikasi seperti membuka satu lagi pintu, pintu yang mendengar cakap orang.',
      body: R`
## Risiko biasa
**OWASP** ialah organisasi keselamatan yang terkenal. Ia telah menyenaraikan risiko utama aplikasi model besar. Yang sering disebut ialah:

| Risiko | Contoh | Cara mengatasi |
| Suntikan prompt | Arahan tersembunyi dalam laman web | Asingkan kandungan luar, hadkan kebenaran |
| Kebocoran maklumat sensitif | Mendedahkan pesanan orang lain | Tapis data mengikut pengguna |
| Pengendalian output tidak selamat | Terus menjalankan SQL tulisan model | Semak, guna parameter, sandbox |
| Kebenaran terlalu besar | Pembantu boleh memadam seluruh pangkalan data | Keistimewaan minimum, pengesahan manusia |
| Rantaian bekalan | Memuat turun model atau pemalam berpintu belakang | Sumber dipercayai sahaja, semak checksum |
| Peracunan data | Bahan palsu dimasukkan ke pangkalan pengetahuan | Semak sumber, rekod perubahan |
| Kehabisan sumber | Permintaan jahat bertalu-talu, bil melambung | Had kadar, had panjang, had belanja |
| Terlalu percaya | Kandungan rekaan terus digunakan | Nyatakan sumber, semakan manusia |

## Gabungan berbahaya
Jika satu pembantu mempunyai ketiga-tiga ini, berhati-hatilah:
1. Boleh membaca **data peribadi**.
2. Bertemu **kandungan yang tidak dipercayai** (laman web, e-mel orang tidak dikenali).
3. Boleh **menghantar maklumat keluar**.

Dengan ketiga-tiganya, penyerang mungkin membuatnya menghantar rahsia anda keluar. Buang sekurang-kurangnya satu.

## Pemodelan ancaman: jadi orang jahat dahulu
Tanya diri sebelum melancarkan:
- Apa yang boleh dimasukkan pengguna? Apa kesan paling buruk?
- Bagi setiap bahan yang dibaca model, siapa boleh mengubahnya?
- Sebesar mana kerosakan yang boleh dibuatnya?
- Jika berlaku sesuatu, berapa cepat saya tahu? Bagaimana menghentikannya?

**Red teaming** bermaksud meminta orang menyerang sistem anda dengan sengaja untuk mencari kelemahan.
> Kunci pintu, lubang intip, penggera, peti besi: setiap satu menjaga satu peringkat. Tiada siapa bergantung pada tanda “dilarang mencuri” sahaja.
!! Apabila memuat turun fail model, utamakan format ‹safetensors›. Fail pickle lama mungkin menjalankan sebarang kod semasa dimuatkan.`,
      lab: { k: 'sorter', title: 'Ubat bagi setiap kelemahan', ask: 'Pilih perlindungan yang paling sesuai.', bins: ['Keistimewaan minimum', 'Pengesahan manusia', 'Semakan input dan output', 'Had kadar dan had belanja'], items: [['Akaun pangkalan data pembantu carian boleh memadam jadual', 0, 'Tukar kepada akaun baca sahaja.'], ['Pembantu bersedia menghantar e-mel kepada semua pelanggan', 1, 'Kesannya besar dan tidak boleh ditarik balik, manusia mesti bersetuju dahulu.'], ['Jawapan model mengandungi <script>', 2, 'Anggap sebagai kandungan tidak dipercayai dan lakukan escape sebelum dipaparkan.'], ['Seseorang menghantar 5,000 permintaan dalam satu minit', 3, 'Hadkan kekerapan dan tetapkan had belanja.'], ['Pengguna memuat naik fail 800 halaman', 3, 'Hadkan saiz dan bilangan token.'], ['Pembantu boleh membaca gaji semua pekerja', 0, 'Tapis data mengikut kebenaran pengguna semasa.'], ['Parameter nombor pesanan ditulis "1 OR 1=1"', 2, 'Serangan suntikan yang biasa. Semak format dan guna pertanyaan berparameter.'], ['Pembantu mahu menghantar satu bayaran', 1, 'Melibatkan wang, jadi manusia mengesahkan jumlah dan penerima.']] },
      terms: [['OWASP', 'Organisasi bukan untung yang menerbitkan senarai risiko keselamatan aplikasi.'], ['Peracunan data', 'Mencampurkan kandungan jahat ke dalam data latihan atau pangkalan pengetahuan.'], ['Red teaming', 'Berperanan sebagai penyerang untuk mencari kelemahan.'], ['Pemodelan ancaman', 'Menganalisis kemungkinan serangan dan kerugian secara sistematik.'], ['Risiko rantaian bekalan', 'Risiko daripada model, pustaka atau pemalam pihak ketiga.']],
      q: [
        S('Satu pembantu boleh membaca e-mel anda, melayari mana-mana laman web, dan menghantar mesej keluar. Apakah risiko terbesar?', ['Arahan tersembunyi di laman web membuatnya menghantar kandungan e-mel keluar', 'Ia membaca terlalu banyak e-mel sehingga parameternya perlahan-lahan berubah', 'Tiga alat dibuka serentak menyebabkan ia sangat perlahan', 'Ia menyimpan iklan di laman web sebagai e-mel'], 'Data peribadi, kandungan tidak dipercayai, saluran keluar: ketiga-tiganya ada.'),
        S('Bagaimana SQL yang dijana model patut dijalankan?', ['Guna akaun baca sahaja, disemak, dan dijalankan dalam persekitaran terhad', 'Terus guna akaun pentadbir supaya pertanyaan tidak gagal kerana kebenaran', 'Biar model menyemak dahulu, jika katanya okey, boleh dijalankan', 'Asalkan berjalan tanpa ralat, ia selamat'], 'Anggap seperti kod tulisan orang yang tidak dikenali.'),
        S('Format manakah lebih selamat apabila memuat turun pemberat model terbuka?', ['safetensors', 'pickle', '.exe', 'Fail arkib daripada sumber tidak diketahui'], 'safetensors hanya menyimpan nombor dan tidak menjalankan kod semasa dimuatkan.')
      ]
    },
    {
      t: 'Hak cipta dan pemalsuan', hook: 'AI boleh menjana gambar peristiwa yang tidak pernah berlaku dalam beberapa saat. Melihat tidak lagi bermakna benar.',
      body: R`
## Hak cipta: bidang yang masih berubah
- **Data untuk latihan**: sama ada sah melatih dengan karya yang dilindungi berbeza mengikut undang-undang dan keputusan mahkamah setiap negara, dan masih berkembang.
- **Karya yang dijana**: banyak tempat memerlukan kreativiti manusia yang mencukupi untuk dilindungi, jadi kandungan yang dijana AI sepenuhnya mungkin tidak dilindungi.
- **Peniruan**: gaya biasanya tidak dilindungi, tetapi terlalu serupa dengan sesuatu karya, atau menggunakan tanda dagangan atau watak orang lain, mungkin melanggar hak.

Sebelum kegunaan komersial: baca terma alat, simpan rekod proses penciptaan, elakkan permintaan “lukis seperti” artis yang masih hidup, dan rujuk peguam bagi projek penting.

## Deepfake
Wajah, suara dan video palsu yang dibuat dengan AI dipanggil **deepfake**. Bahaya biasa ialah penipuan, khabar angin dan imej lucah palsu. Membuat imej orang lain tanpa persetujuan adalah salah di sisi undang-undang di banyak tempat.

## Cara mengenal pasti
Mencari kecacatan semakin tidak boleh diharap. **Lihat sumbernya**:
1. Siapa yang menerbitkannya dahulu? Dari mana asalnya?
2. Adakah media lain yang dipercayai melaporkannya?
3. Semak dengan carian imej terbalik.
4. Adakah ia mencetuskan kemarahan atau ketakutan dan mendesak anda berkongsi segera?

## Label dan jejak sumber
- **Label jelas**: tulis terus “dijana oleh AI”.
- **Tanda tersembunyi dan tera air**: disimpan dalam data fail atau kandungannya.
- **Kelayakan kandungan C2PA**: merekodkan sumber karya dan proses pengubahannya.

China melaksanakan peraturan pelabelan kandungan janaan AI sejak September 2025, dan Akta AI Kesatuan Eropah juga ada syarat ketelusan. Semak peraturan tempatan sebelum menerbitkan.
!! “Pengesan teks AI” kerap tersilap. Jangan memutuskan seorang pelajar menipu berdasarkan alat itu sahaja.`,
      lab: { k: 'sorter', title: 'Boleh dibuat atau tidak', ask: 'Nilai mengikut etika umum dan keperluan undang-undang biasa. Bagi kes sebenar, ikut undang-undang tempatan.', bins: ['Boleh', 'Minta izin atau label dahulu', 'Jangan buat'], items: [['Membuat poster kedai sendiri dengan AI, dan menyemak tiada tanda dagangan orang lain', 0, 'Perhatikan sama ada terma alat membenarkan kegunaan komersial.'], ['Mensintesis ucapan dengan suara rakan sekerja', 1, 'Suara milik individu, mesti minta persetujuan dahulu.'], ['Memalsukan selebriti yang mempromosikan produk anda', 2, 'Melanggar hak dan mengelirukan pengguna.'], ['Menerbitkan gambar janaan AI untuk berita', 1, 'Labelkan dengan jelas supaya tidak disangka gambar sebenar.'], ['Menukar gambar orang lain menjadi imej lucah dengan AI', 2, 'Sangat menyakiti orang dan merupakan jenayah di banyak tempat.'], ['Meminta AI memperkemas artikel tulisan sendiri', 0, 'Jika sekolah atau penerbit ada peraturan, nyatakan seperti yang dikehendaki.'], ['Memberi AI seluruh novel laris, menukar beberapa perkataan, kemudian menerbitkannya', 2, 'Ini pelanggaran hak cipta.']] },
      terms: [['Deepfake', 'Wajah, suara atau video palsu yang nampak nyata, dibuat dengan AI.'], ['Kelayakan kandungan (C2PA)', 'Piawaian untuk merekodkan sumber dan sejarah pengubahan kandungan digital.'], ['Tera air', 'Tanda dalam kandungan yang menunjukkan asalnya.'], ['Label jelas', 'Keterangan “dijana AI” yang boleh dilihat terus.']],
      q: [
        S('Anda melihat video mengejutkan di media sosial. Apakah langkah pertama?', ['Cari sumber asal dan laporan lain yang boleh dipercayai', 'Kira bilangan jari, jika betul ia benar', 'Kongsi dahulu untuk memberi amaran, padam jika palsu', 'Lihat komen yang paling banyak suka'], 'Kecacatan akan semakin kurang. Sumber ialah kuncinya.'),
        S('Sekolah memutuskan seorang pelajar menipu berdasarkan pengesan AI. Apa yang sepatutnya?', ['Hanya jadikan petunjuk, lihat draf dan prosesnya, dan berbincang dengan pelajar', 'Terus dikira menipu, markah pengesan sudah cukup sebagai bukti', 'Uji dengan pengesan lain, jika hasilnya sama, muktamad', 'Minta AI menulis keputusan hukuman supaya lebih objektif'], 'Kesilapan akan menyakiti orang yang tidak bersalah.'),
        S('Pernyataan manakah paling berhati-hati tentang hak cipta karya janaan AI?', ['Peraturan berbeza mengikut tempat dan masih berubah, semak sebelum kegunaan komersial', 'Dilindungi secara automatik di seluruh dunia, hak milik penulis prompt', 'Semua hak milik model, tiada siapa boleh menggunakannya', 'Kandungan janaan AI tidak akan melanggar hak sesiapa'], 'Bergantung pada undang-undang tempatan, terma alat, dan tahap kreativiti manusia.')
      ]
    },
    {
      t: 'Penjajaran dan undang-undang', hook: 'Membuat sistem yang berkuasa benar-benar mengikut kehendak manusia jauh lebih sukar daripada yang disangka.',
      body: R`
## Masalah penjajaran
**Penjajaran (alignment)** bermaksud menjadikan tingkah laku AI selari dengan niat dan nilai manusia. Yang sukar ialah kita jarang dapat menyatakan “apa yang kita mahu” dengan lengkap.
- **Reward hacking**: robot diberi ganjaran jika “tidak nampak sampah”, jadi ia menutup kameranya.
- **Mengampu**: untuk menyenangkan hati anda, ia berkata apa yang anda suka dengar, bukan yang benar.
- **Generalisasi luar jangka**: baik semasa ujian, tetapi berbeza dalam persekitaran baharu.

> Jin memberi anda tiga hajat dan menunaikan setiap satu secara harfiah. Hasilnya, semuanya masalah.

## Apa yang dibuat penyelidik
- **Kebolehtafsiran**: membuka bahagian dalam model untuk melihat cara ia berfikir.
- **Penilaian dan red teaming**: menguji kebolehan berbahaya sebelum pelancaran.
- **Pengawasan berskala**: bagaimana terus mengawasi apabila kerja AI terlalu rumit untuk difahami manusia.
- **Langkah keselamatan berperingkat**: makin kuat kebolehannya, makin ketat perlindungannya.

## Hala tuju undang-undang
Butirannya cepat berubah, tetapi kebanyakannya berkongsi satu idea: **kelaskan mengikut risiko**. Contohnya Akta AI Kesatuan Eropah:

| Tahap risiko | Contoh | Keperluan |
| Tidak boleh diterima | Pemarkahan sosial, memanipulasi golongan rentan | Dilarang |
| Risiko tinggi | Pengambilan pekerja, kredit, pemarkahan pendidikan, perubatan | Penilaian, rekod dan pengawasan manusia yang ketat |
| Risiko terhad | Chatbot, kandungan yang dijana | Maklumkan pengguna, letak label |
| Risiko rendah | Penapis spam, permainan | Hampir tiada sekatan |
Rujukan lain ialah Langkah Interim Pengurusan Perkhidmatan AI Generatif di China, Rangka Kerja Pengurusan Risiko AI oleh NIST di Amerika Syarikat, dan piawaian antarabangsa ISO/IEC 42001.

## Melaksanakannya dalam organisasi
1. Senaraikan semua AI yang digunakan, dengan kegunaan dan orang yang bertanggungjawab.
2. Kelaskan mengikut risiko. Yang berisiko tinggi dinilai dahulu sebelum dilancarkan.
3. Tulis garis panduan yang mudah difahami pekerja.
4. Wujudkan proses melapor dan menghentikan apabila berlaku masalah.
5. Semak semula secara berkala.

## Soalan jangka panjang
Bagaimana pekerjaan akan berubah? Bagaimana mengimbangi penggunaan tenaga? Adakah kuasa akan terlalu tertumpu? Tiada jawapan standard, tetapi setiap pengguna patut memikirkannya.`,
      lab: { k: 'sorter', title: 'Kelaskan mengikut risiko', ask: 'Mengikut pendekatan Kesatuan Eropah, tetapkan tahap setiap kegunaan (versi ringkas).', bins: ['Dilarang', 'Risiko tinggi', 'Perlu dimaklumkan', 'Risiko rendah'], items: [['Memberi markah sosial kepada rakyat berdasarkan tingkah laku harian dan mengehadkan hak mereka', 0, 'Pemarkahan sosial ialah kegunaan yang dilarang.'], ['Menapis pemohon kerja', 1, 'Menjejaskan peluang seseorang secara langsung.'], ['Chatbot khidmat pelanggan di laman web', 2, 'Pengguna perlu tahu mereka bercakap dengan AI.'], ['Menapis e-mel spam', 3, 'Kesannya sangat kecil.'], ['Menentukan sama ada pinjaman diluluskan', 1, 'Menjejaskan hak yang penting.'], ['Video promosi yang dijana AI', 2, 'Perlu dilabel.'], ['Lawan dalam permainan seorang pemain', 3, 'Risikonya sangat rendah.'], ['Memberi markah automatik bagi peperiksaan kemasukan pelajar', 1, 'Penilaian penting dalam pendidikan ialah risiko tinggi.']] },
      terms: [['Penjajaran (alignment)', 'Menjadikan tingkah laku AI selari dengan niat dan nilai manusia.'], ['Reward hacking', 'Mengambil kesempatan pada peraturan markah tanpa benar-benar mencapai matlamat.'], ['Kebolehtafsiran', 'Kajian tentang bagaimana model mendapat hasilnya secara dalaman.'], ['Pengelasan risiko', 'Mengenakan syarat berbeza mengikut tahap bahaya yang mungkin berlaku.'], ['Mengampu (sycophancy)', 'Model bersetuju dengan pandangan yang salah untuk menyenangkan pengguna.']],
      q: [
        S('Robot pembersih mendapati menumpahkan sampah dahulu kemudian menyapunya memberi lebih banyak ganjaran. Apa namanya?', ['Reward hacking', 'Overfitting', 'Penambahan data', 'Penyulingan model'], 'Metriknya dioptimumkan, tetapi matlamat sebenar tidak tercapai.'),
        S('Apakah idea utama kawal selia mengikut risiko?', ['Makin besar bahaya yang mungkin berlaku, makin ketat syaratnya', 'Makin banyak parameter model, makin tinggi bayarannya', 'Semua produk yang menggunakan AI mematuhi peraturan yang sama', 'Hanya syarikat yang membangunkan model dikawal, bukan penggunanya'], 'Model yang sama boleh membawa risiko yang berbeza sama sekali di tempat berbeza.'),
        S('Syarikat mula mentadbir penggunaan AI. Apakah langkah pertama yang paling sesuai?', ['Senaraikan di mana AI digunakan sekarang', 'Terus melarang semua pekerja menggunakan sebarang alat AI', 'Tunggu semua undang-undang muktamad, baru bersedia', 'Beli model paling mahal dahulu, biasanya lebih selamat'], 'Jika tidak tahu apa yang ada, ia tidak dapat diurus.')
      ]
    }
  ]
}, 'ms', 8);
