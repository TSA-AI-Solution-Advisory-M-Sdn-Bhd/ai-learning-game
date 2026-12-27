addWorld({
  name: 'Bab 9: Daripada Idea ke Amalan', sub: 'Pilih, laksana, terus berkembang',
  boss: {
    name: 'Projek Separuh Siap', say: '“Demonya hebat. Pelancaran? Lain kali, pasti.”', win: 'Sembilan bab sudah selesai. Latihan sebenar bermula sekarang: pilih masalah yang anda ambil berat dan selesaikannya dengan apa yang dipelajari.',
    qs: [
      S('Bos berkata: “Kita pun mesti guna AI!” Apakah soalan pertama anda?', ['Masalah khusus manakah yang mahu diselesaikan? Bagaimana ia dibuat sekarang?', 'Guna model syarikat mana? Dengar khabar yang terbaharu pecah rekod lagi', 'Bajet cukup untuk berapa kad grafik? Perlukah latih model besar sendiri?', 'Apa fungsi yang ada pada pesaing? Kita tiru sahaja?'], 'Masalah dahulu, kemudian pilih alat.'),
      O('Susun langkah menjadikan idea sebuah produk', ['Cari masalah dan pengguna sebenar', 'Sahkan secara manual atau dengan alat sembang', 'Sediakan soalan penilaian', 'Bina versi terkecil yang boleh digunakan', 'Beri beberapa pengguna mencuba', 'Perbaiki berdasarkan data, kemudian kembangkan'], 'Sahkan dahulu, kembangkan kemudian.'),
      S('Pembantu AI menulis 300 baris kod dan semua ujian lulus. Apa lagi yang perlu dibuat sebelum commit?', ['Fahami logik utama, dan semak sama ada ujian benar-benar menguji perkara penting', 'Terus lancarkan, semua ujian lulus membuktikan kod tiada masalah langsung', 'Minta AI yang sama memberi markah sendiri, commit jika melebihi 90', 'Padam ujian supaya kurang kod untuk diselenggara'], 'Anda bertanggungjawab atas kod yang di-commit, dan ujian mungkin tidak menguji apa-apa.'),
      S('Dalam percubaan bot khidmat pelanggan, 70% soalan hanya tentang status penghantaran. Pembaikan manakah paling berbaloi?', ['Buat satu aliran tetap yang pantas untuk status penghantaran, selebihnya diserahkan kepada model', 'Tukar model yang lebih mahal dan bijak supaya jawapan penghantaran lebih indah', 'Kumpul semua perbualan penghantaran dan fine-tune model khas soalan kurier', 'Minta pengguna di halaman utama supaya kurang bertanya tentang penghantaran'], 'Lihat data, tangani bahagian terbesar, dan guna cara paling mudah yang boleh diharap.')
    ]
  },
  levels: [
    {
      t: 'Memilih masalah', hook: 'Kebanyakan projek AI yang gagal tidak silap dari segi teknologi. Silapnya memilih masalah yang tidak berbaloi diselesaikan.',
      body: R`
## Lima ciri masalah yang baik
1. **Kerap berlaku**: setiap hari atau setiap minggu.
2. **Menyusahkan sekarang**: lambat, mudah silap, tiada siapa mahu buat.
3. **Baik buruknya boleh dinilai**: anda boleh menyatakan hasil yang betul.
4. **Kesilapan boleh dibaiki**: ada orang menyemak, atau kosnya kecil.
5. **Data boleh diperoleh**: ada contoh, ada bahan, dan ada kebenaran menggunakannya.

## Di mana mencarinya
- Perkara yang anda ulang setiap minggu.
- Bahagian “salin, tampal, ubah sikit” dalam pasukan.
- Soalan yang berulang kali ditanya pelanggan.
- Bahan yang bertimbun dan tiada masa untuk dibaca.

## Apa yang perlu dielakkan
- “Pembantu yang boleh buat semuanya”: tanpa sempadan, ia tidak dapat dinilai.
- Perlu 100% betul, tetapi tiada siapa menyemak.
- Satu formula atau satu jadual sudah cukup.
- Data tidak dapat diperoleh, atau tiada hak menggunakannya.

## Tulis dalam satu ayat
~~~
Untuk [siapa], pada [bila], tukar [input apa] menjadi [output apa].
Sekarang ambil [berapa lama], sasaran [berapa lama], dinilai dengan [cara apa].
~~~
Contoh: untuk ketua khidmat pelanggan, sebelum habis kerja setiap hari, tukar 200 rekod sembang menjadi satu halaman ringkasan masalah. Sekarang 2 jam, sasaran 10 minit, dinilai dengan “ada aduan penting yang terlepas atau tidak”.

## Masalah yang sesuai untuk berlatih
- Peribadi: soal jawab nota bacaan, rancangan perjalanan, mengelaskan bil.
- Kerja: minit mesyuarat, mengeluarkan isi penting kontrak, draf laporan mingguan, mengelaskan e-mel.
- Perniagaan kecil: teks produk, bot soalan lazim, analisis ulasan.
> Apabila menggali telaga, memilih tempat lebih penting daripada menggali dengan laju.`,
      lab: { k: 'idea', title: 'Beri markah kepada idea anda', ask: 'Fikirkan satu idea yang khusus dan seret mengikut keadaan sebenar.' },
      terms: [['Kes penggunaan', 'Satu situasi khusus: siapa, bila, buat apa.'], ['Pulangan pelaburan (ROI)', 'Perbandingan antara faedah dan kos.'], ['Titik kesukaran (pain point)', 'Perkara yang paling menyusahkan atau memakan masa pengguna sekarang.']],
      q: [
        S('Yang manakah paling sesuai sebagai projek AI pertama?', ['Mengelaskan 50 e-mel pertanyaan sehari dan menulis draf balasan, disahkan manusia sebelum dihantar', 'Membina pembantu serba boleh yang menjawab semua soalan dalam dan luar syarikat tanpa manusia', 'Mendiagnosis kanser secara automatik sepenuhnya dan menghantar hasil serta ubat terus kepada pesakit', 'Meramal nombor loteri minggu depan dan membayar kos pembangunan dengan hadiahnya'], 'Kerap, menyusahkan, ada yang menyemak, dan baik buruknya jelas.'),
        S('Matlamat projek ialah “guna AI untuk meningkatkan kecekapan syarikat”. Apa yang kurang?', ['Pengguna, tugas dan ukuran yang khusus', 'Slogan yang lebih hebat dan wawasan yang lebih besar', 'Model yang lebih maju dan lebih banyak kad grafik', 'Lebih banyak istilah teknikal supaya nampak meyakinkan'], 'Jika tidak boleh diukur, anda tidak akan tahu sama ada ia berjaya.'),
        M('Tanda manakah menunjukkan masalah ini patut diketepikan dahulu?', ['Tiada hak menggunakan data yang diperlukan', 'Mesti betul sepenuhnya tetapi tiada siapa menyemak', 'Satu formula sudah menyelesaikannya'], ['Berlaku setiap hari', 'Sekarang memakan banyak masa'], 'Gunakan masa yang dijimatkan untuk masalah yang lebih berbaloi.')
      ]
    },
    {
      t: 'Idea ke produk', hook: 'Pada hari pertama anda sudah boleh tahu sama ada ia menjadi. Tidak perlu tunggu bulan ketiga.',
      body: R`
## Hari 0: sahkan secara manual
Ambil 10 contoh sebenar dan cuba terus dalam alat sembang. Teruskan hanya jika tujuh atau lapan hasilnya boleh digunakan. Jika lapan daripada sepuluh salah, tukar masalah atau kecilkan skopnya.

## Minggu 1: versi terkecil yang boleh digunakan
1. Tulis 20 soalan penilaian bersama kriterianya.
2. Jalankan seluruh aliran dengan satu skrip, tanpa antara muka dahulu.
3. Lihat contoh gagal, ubah prompt, tambah bahan.
4. Letak antara muka paling ringkas dan guna sendiri setiap hari.

## Minggu 2 hingga 4: digunakan oleh orang sebenar
- Cari 3 hingga 5 pengguna sebenar dan perhatikan mereka. Kurangkan penerangan, banyakkan pemerhatian.
- Catat setiap kegagalan dan tambah ke set penilaian.
- Tambah log masuk, had kadar, log dan mesej ralat.

## Selepas itu: teruskan atau berhenti
Bandingkan dengan matlamat yang ditulis dahulu. Jika tercapai, kembangkan. Jika tidak, cari puncanya. Jika masih tidak menjadi, berhentikan dengan tegas.

## Uruskan pengalaman khas AI
- **Tetapkan jangkaan**: nyatakan apa yang boleh dan tidak boleh dibuat.
- **Tunjukkan sumber**: supaya pengguna boleh menyemak sendiri.
- **Mudah diubah**: beri draf, bukan versi muktamad.
- **Gagal dengan baik**: jika tidak dapat menjawab, beri langkah seterusnya, contohnya bercakap dengan manusia.
- **Kumpul maklum balas**: satu butang “membantu / tidak membantu” sangat bernilai.

## Kira untung ruginya
~~~
faedah sebulan = jam yang dijimatkan × kos sejam
kos sebulan = bayaran model + pelayan + masa penyelenggaraan
~~~
Masa penyelenggaraan paling mudah dilupakan. Prompt, bahan dan model semuanya berubah, dan perlu ada orang yang menjaganya.
!! Demo yang 80% baik mungkin siap dalam sehari. Daripada 80% hingga boleh dilancarkan dengan yakin selalunya mengambil beberapa minggu. Ingat separuh kedua itu apabila berjanji tentang masa.`,
      lab: { k: 'tabs', title: 'Ikuti satu jadual yang realistik', ask: 'Kes: pembantu soal jawab selepas jualan untuk sebuah kedai dalam talian.', tabs: [
        ['Hari 0', 'Pilih 10 soalan sebenar daripada rekod sembang dan tampal bersama polisi pemulangan ke dalam alat sembang.\nHasil: 8 boleh digunakan, 2 mereka-reka polisi.\nKesimpulan: berbaloi dibuat, tetapi mesti menjawab berdasarkan teks asal.'],
        ['Hari 3', 'Menulis 30 soalan, termasuk 5 yang tiada dalam polisi.\nSatu skrip Python: cari polisi → susun prompt → jawab.\nMarkah 22/30, mereka-reka 3 kali.'],
        ['Hari 7', 'Melihat contoh gagal: 5 tidak ditemui oleh carian, kerana pelanggan menulis “koyak” sedangkan polisi menulis “masalah kualiti”.\nTukar kepada carian hibrid, dan minta “jika tiada, katakan tiada”.\nMarkah 27/30, mereka-reka 0 kali.'],
        ['Hari 14', 'Dua orang khidmat pelanggan mencuba: AI menulis draf, manusia mengesahkan dan menghantar.\nPelanggan kerap menghantar gambar, jadi butang “bercakap dengan manusia” diletakkan di tempat paling jelas.'],
        ['Hari 30', 'Purata masa balasan turun daripada 6 minit ke 1.5 minit, dan kos model sebulan kurang daripada gaji sehari seorang pekerja.\nKeputusan: kembangkan kepada semua khidmat pelanggan, bayaran balik masih disahkan manusia.'] ] },
      terms: [['MVP', 'Minimum viable product: membuktikan nilai dengan fungsi paling sedikit.'], ['Penurunan yang baik (graceful degradation)', 'Apabila gagal, pengguna masih diberi langkah seterusnya yang boleh dibuat.'], ['Ujian pengguna', 'Mencari masalah dengan memerhati pengguna sebenar menggunakan produk.']],
      q: [
        S('Anda ada idea. Apa yang paling patut dibuat pada hari pertama?', ['Cuba 10 contoh sebenar secara manual', 'Pilih kad grafik dan servis awan, dan bina seni bina penuh', 'Tulis rancangan perniagaan 50 halaman', 'Siapkan log masuk, pembayaran dan panel pentadbir'], 'Pengesahan paling murah diletakkan paling awal.'),
        S('Bagaimana mencari pengguna pertama?', ['Cari 3 hingga 5 orang yang benar-benar ada masalah ini, dan perhatikan mereka menggunakannya', 'Bayar iklan dahulu, makin ramai pengguna, makin tepat maklum balas', 'Hanya minta saudara dan rakan, mereka memberi penilaian paling objektif', 'Tunggu produk siap sepenuhnya tanpa sebarang kekurangan'], 'Melihat sendiri di mana mereka tersekat lebih berguna daripada soal selidik.'),
        S('Pembantu AI tidak dapat menjawab. Apakah pengalaman terbaik?', ['Nyatakan ia tidak pasti, dan beri langkah seterusnya seperti bercakap dengan manusia', 'Beri jawapan paling mungkin tanpa menyatakan ia tidak pasti', 'Terus mencuba secara automatik sehingga pengguna pergi', 'Papar “ralat sistem” supaya pengguna menyangka masalah rangkaian'], 'Kejujuran dan jalan keluar membina kepercayaan.')
      ]
    },
    {
      t: 'Mengekod dengan AI', hook: 'Pembantu pengaturcaraan AI boleh menulis sebahagian besar kod. Yang tinggal dipanggil pertimbangan.',
      body: R`
## Tiga cara menggunakannya
- **Autolengkap**: mencadangkan baris seterusnya semasa anda menaip.
- **Perbualan**: menerangkan ralat, menulis fungsi, membincangkan pilihan.
- **Pengaturcaraan berejen**: anda menerangkan matlamat, ia membaca fail, mengubah kod dan menjalankan ujian sendiri, contohnya Claude Code, Cursor dan Codex.

## Aliran kerja yang berkesan
1. **Jelaskan dahulu**: matlamat, had, dan apa yang dikira siap.
2. **Minta rancangan dahulu**: untuk perubahan besar, minta ia senaraikan tempat yang akan diubah, dan mula selepas anda setuju.
3. **Langkah kecil**: satu perkara setiap kali, commit dengan Git setiap kali siap satu langkah.
4. **Biar ia mengesahkan sendiri**: beri ujian, atau minta ia menjalankan program dan melihat hasilnya.
5. **Anda yang menyemak**: lihat perubahan, tanya mengapa, dan minta penjelasan jika tidak faham.

~~~
Kurang baik: buatkan saya laman web.

Lebih baik: tambah GET /health dalam server.py yang memulangkan {"ok": true}.
Jangan ubah yang lain. Tambah satu ujian mengikut gaya tests/test_server.py,
jalankan semua ujian, dan selepas lulus beritahu saya fail yang diubah.
~~~

## Beri ia buku panduan projek
Letak satu fail dalam projek (contohnya ‹AGENTS.md› atau ‹CLAUDE.md›) yang menerangkan cara menjalankan, cara menguji dan peraturan yang dipersetujui. Ia membacanya setiap kali, jadi tidak perlu diulang.

## Perkara yang perlu diawasi
- Menggunakan pustaka atau fungsi yang tidak wujud.
- Mengubah ujian supaya ujian lulus.
- Menelan ralat secara senyap sehingga semuanya nampak elok.
- Masalah keselamatan: kunci ditulis dalam kod, kebenaran tidak disemak.

## Masih perlukah belajar pengaturcaraan
Perlu, tetapi tumpuannya berubah. Menghafal sintaks kurang penting. Yang lebih penting ialah memecahkan masalah, membaca kod, menilai kualiti dan mencari punca masalah.
> Walaupun ada navigasi, anda tetap perlu membaca papan tanda, barulah tahu apabila ia membawa anda ke jalan mati.
!! Apabila memberi alat AI kebenaran menjalankan arahan, mula dengan “tanya setiap kali”. Longgarkan sedikit demi sedikit apabila sudah biasa, dan sentiasa commit dahulu sebelum membiarkannya mengubah.`,
      lab: { k: 'sorter', title: 'Semak kod tulisan AI', ask: 'Tentukan cara mengendalikan setiap perubahan.', bins: ['Boleh diterima', 'Minta diubah', 'Hentikan segera'], items: [['Menambah satu fungsi bersama ujian yang bermakna', 0, 'Selepas difahami, boleh digabungkan.'], ['Menelan semua ralat dengan except yang kosong', 1, 'Tiada siapa akan tahu apabila gagal. Ralat perlu direkod dan diuruskan.'], ['Menulis kunci API terus dalam kod', 2, 'Mesti dibuang sebelum commit.'], ['Memadam assertion supaya ujian lulus', 1, 'Ujian adalah untuk mencari masalah, tidak boleh diubah begini.'], ['Bersedia menjalankan rm -rf pada laluan yang tidak pasti', 2, 'Mungkin memadam fail penting. Pastikan dahulu.'], ['Turut menulis semula tiga fail yang tiada kaitan', 1, 'Minta ia mengubah bahagian yang diperlukan kali ini sahaja.'], ['Menggabungkan kod berulang menjadi satu fungsi, semua ujian lulus', 0, 'Ini pengemasan yang baik.']] },
      terms: [['Pengaturcaraan berejen', 'AI membaca dan menulis fail serta menjalankan arahan sendiri untuk menyiapkan tugas pembangunan.'], ['Semakan kod', 'Manusia menyemak perubahan sebelum digabungkan.'], ['Fail arahan projek', 'Peraturan projek yang ditulis untuk pembantu AI, contohnya AGENTS.md.']],
      q: [
        S('Sebelum membiarkan AI membuat perubahan besar, apa yang sebaiknya dibuat dahulu?', ['Commit kod sedia ada dan minta ia memberi rancangan', 'Tutup ujian supaya tidak diganggu ralat', 'Biar ia mengubah semua fail sekali gus, baru lihat', 'Padam kod lama dan minta ia mula dari kosong'], 'Ada jalan undur, ada rancangan, baru mula.'),
        S('AI berkata “Siap, semua ujian lulus.” Apa patut anda buat?', ['Lihat sendiri perubahannya dan jalankan sekali', 'Terus gabungkan, ujian lulus sudah memadai', 'Tanya sekali lagi “awak pasti?”', 'Minta ia menulis lebih banyak ujian'], 'Sahkan hasilnya, bukan percaya pada laporannya.'),
        S('Dalam zaman AI, apa yang paling berbaloi diusahakan apabila belajar pengaturcaraan?', ['Memecahkan masalah, membaca kod dan mencari punca ralat', 'Menghafal semua nama fungsi dan urutan parameter', 'Berlatih menaip laju untuk mengejar output AI', 'Belajar menulis prompt sahaja, tidak perlu faham kod'], 'Kebolehan ini menentukan sama ada anda dapat menguasai alat.')
      ]
    },
    {
      t: 'Terus belajar', hook: 'Bidang ini berubah setiap bulan. Berita tidak habis dikejar, tetapi asas yang tidak berubah boleh diperkukuh.',
      body: R`
## Yang lambat berubah, pelajari dahulu
Kefahaman algebra linear dan kebarangkalian, cara melatih dan menilai, penulisan yang jelas, asas kejuruteraan perisian, kebolehan memecahkan masalah.

## Yang cepat berubah, semak apabila perlu
Kedudukan sesuatu model, cara menulis sesuatu rangka kerja, harga dan parameter tertentu. Untuk ini, sentiasa rujuk **versi terkini dokumentasi rasmi**.

## Hala tuju kerjaya biasa

| Hala tuju | Kerja harian | Yang perlu diperkukuh |
| Jurutera aplikasi AI | Menjadikan model sebuah produk | Bab 5 hingga 7, pembangunan backend |
| Jurutera pembelajaran mesin | Melatih dan melancarkan model | Bab 2 dan 3, PyTorch, kejuruteraan data |
| Saintis data | Menjawab soalan perniagaan dengan data | Statistik, SQL, visualisasi |
| Pengurus produk AI | Memilih masalah, menetapkan piawaian, menjaga pengalaman | Bab 8 dan 9, penilaian |
| Penyelidik | Mengemukakan kaedah baharu | Matematik, membaca kertas kerja, membuat eksperimen |
| Profesional bidang lain | Memperbaiki kerja sendiri dengan AI | Bab 5, dan kepakaran sendiri |

## Rancangan 90 hari
- **Hari 1 hingga 30**: tamatkan permainan ini, jalankan 5 projek pertama, dan ubah satu perkara dalam setiap satu.
- **Hari 31 hingga 60**: siapkan 5 projek seterusnya, dan bina RAG atau ejen dengan bahan sendiri.
- **Hari 61 hingga 90**: pilih satu masalah sebenar, bina untuk orang sebenar, dan tulis satu refleksi.

## Cara membaca kertas kerja
Lihat tajuk, abstrak, rajah dan kesimpulan dahulu, dan tentukan dalam 5 minit sama ada ia berbaloi dibaca. Jika ya, baca kaedahnya. Akhir sekali tanya: apa yang diselesaikannya? Berapa banyak lebih baik? Dalam keadaan apa ia benar?

## Menilai berita AI
1. Pengumuman rasmi atau cerita semula?
2. Sekadar demo, atau sudah boleh digunakan?
3. Siapa yang mengukur hasilnya, dan dengan soalan apa?
4. Apa kaitannya dengan saya?

## Sumber belajar yang boleh dipercayai
Dokumentasi rasmi setiap model, tutorial PyTorch dan scikit-learn, kursus percuma Hugging Face, fast.ai, kursus pembelajaran mesin Andrew Ng, animasi rangkaian neural 3Blue1Brown, “Dive into Deep Learning” oleh Mu Li dan rakan penulis, dan kertas kerja asal di arXiv.
!! Menyimpan pautan tidak sama dengan belajar. Setiap kali belajar satu konsep, bina sesuatu yang kecil, walaupun hanya 20 baris.`,
      lab: { k: 'tabs', title: 'Pilih satu jalan dan lihat langkah seterusnya', ask: 'Buka yang paling dekat dengan keadaan anda.', tabs: [
        ['Langsung tidak tahu pengaturcaraan', 'Mahirkan Bab 5 dahulu, dan selesaikan tiga perkara dalam kerja anda dengan alat sembang.\nKemudian buat tahap 1 Bab 7 dan jalankan projek 1. Tidak perlu faham semuanya, asalkan boleh berjalan.\nCuba bina alat kecil untuk kegunaan sendiri dengan bantuan pembantu pengaturcaraan AI.'],
        ['Tahu sedikit Python', 'Siapkan projek 1 hingga 7 mengikut urutan.\nBeri tumpuan pada projek 3 (memahami latihan) dan projek 6 (memahami RAG).\nKemudian salin projek 10 dan jadikannya projek anda sendiri.'],
        ['Jurutera perisian', 'Lalui Bab 3 dan 4 dengan cepat, dan baca Bab 6 dan 7 dengan teliti.\nMula dengan menambah satu fungsi AI kecil pada produk sedia ada, bersama penilaiannya.\nBawa cara penilaian projek 9 ke pasukan anda.'],
        ['Pengurus perniagaan', 'Beri tumpuan pada Bab 1, 5, 8 dan 9.\nSenaraikan lima perkara yang paling kerap diulang dalam pasukan, dan pilih satu untuk percubaan dua minggu.\nTetapkan ukuran dan orang yang bertanggungjawab dahulu, baru tentukan apa hendak dibeli.'],
        ['Mahu membuat penyelidikan', 'Perkukuh algebra linear, kebarangkalian dan PyTorch.\nHasilkan semula versi kecil sebuah kertas kerja klasik dengan tangan sendiri.\nBermula daripada projek 3 dan 4, ubahnya menjadi Transformer kecil yang boleh dilatih.'] ] },
      terms: [['PyTorch', 'Rangka kerja pembelajaran mendalam yang biasa digunakan.'], ['scikit-learn', 'Pustaka Python untuk algoritma pembelajaran mesin klasik.'], ['Hugging Face', 'Platform untuk berkongsi model terbuka dan set data.'], ['arXiv', 'Laman tempat penyelidik menerbitkan pracetak kertas kerja.'], ['Penanda aras', 'Set soalan standard untuk membandingkan model.']],
      q: [
        S('Anda membaca berita “model ini mengalahkan semua pesaing”. Apa yang dilihat dahulu?', ['Siapa yang mengukur, dengan soalan apa, dan bagaimana', 'Sama ada parameternya lebih banyak daripada pesaing', 'Berapa banyak media melaporkannya serentak', 'Sama ada demo semasa pelancaran berjalan lancar'], 'Markah penanda aras tidak bermakna ia bagus untuk tugas anda. Menguji sendiri paling boleh diharap.'),
        S('Apakah cara paling berkesan untuk benar-benar mempelajari RAG?', ['Bina satu dengan bahan sendiri dan nilaikannya', 'Simpan 50 artikel untuk dibaca apabila ada masa', 'Hafal takrif setiap istilah', 'Habiskan semua matematik dahulu sebelum mula membina'], 'Membina sendiri mendedahkan semua yang anda sangka sudah faham.'),
        S('Di mana patut disemak harga dan parameter semasa sesuatu model?', ['Dokumentasi rasmi', 'Blog dua tahun lalu', 'Ingatan chatbot', 'Tangkapan skrin rakan'], 'Maklumat ini cepat berubah, dan ingatan model sendiri mungkin sudah lapuk.')
      ]
    }
  ]
}, 'ms', 9);
