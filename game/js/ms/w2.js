addWorld({
  name: 'Bab 2: Pembelajaran Mesin', sub: 'Bagaimana mesin mempelajari pola daripada data',
  boss: {
    name: 'Overfit', say: '“Soalan latihan semua saya dapat penuh. Soalan baharu? Itu bukan urusan saya.”', win: 'Anda sudah menguasai seluruh langkah pembelajaran mesin: sediakan data, pilih kaedah, turunkan loss, elak overfitting, pilih metrik. Seterusnya, rangkaian neural.',
    qs: [
      S('Ketepatan model 99% pada set latihan tetapi hanya 62% pada set ujian. Apakah yang paling mungkin?', ['Overfitting: ia menghafal data latihan', 'Underfitting: model terlalu ringkas untuk mempelajari pola', 'Kadar pembelajaran terlalu kecil: latihan belum selesai', 'Set ujian terlalu besar: lebih banyak soalan, markah memang lebih rendah'], 'Markah latihan tinggi tetapi markah ujian rendah ialah tanda klasik overfitting.'),
      S('10 daripada 1000 orang sakit. Model berkata “tidak sakit” kepada semua orang, dan ketepatannya 99%. Apa masalahnya?', ['Data sangat tidak seimbang, dan accuracy menyembunyikan recall yang bernilai 0', 'Tiada masalah, ketepatan 99% sudah lebih baik daripada kebanyakan doktor', 'Model overfitting, jadi kurangkan bilangan epoch', 'Ambang terlalu rendah dan patut dinaikkan'], 'Ia tidak menemui seorang pesakit pun. Jika data tidak seimbang, lihat recall dan precision.'),
      O('Susun langkah biasa dalam projek pembelajaran mesin', ['Tentukan apa yang mahu diramal', 'Kumpul dan bersihkan data', 'Bahagi kepada set latihan, pengesahan dan ujian', 'Latih dan laras menggunakan set pengesahan', 'Buat penilaian akhir dengan set ujian', 'Lancarkan dan terus pantau'], 'Set ujian disimpan hingga akhir dan digunakan untuk penilaian akhir sahaja.')
    ]
  },
  levels: [
    {
      t: 'Data ialah buku teks', hook: 'Had sesebuah model ditentukan oleh data. Tahap ini mengajar cara menyediakan buku teks, dan mengapa satu kertas peperiksaan mesti disembunyikan.',
      body: R`
## Sampel, ciri, label
Anda mahu meramal harga rumah dan ada satu jadual. Setiap baris ialah sebuah rumah, dipanggil **sampel**. Luas, tingkat dan lokasi ialah **ciri**, iaitu input. Harga jualan ialah **label**, iaitu jawapan yang perlu dipelajari untuk diramal.

| Luas | Bilik | Ke stesen (m) | Harga (ribu) |
| 89 | 3 | 400 | 520 |
| 60 | 2 | 1200 | 310 |

## Pembersihan: data kotor tidak menghasilkan pelajar yang baik
- **Nilai hilang**: ada rumah yang tingkatnya tidak diisi. Anda boleh guna purata, tandakan “tidak diketahui”, atau buang baris itu.
- **Nilai luar biasa**: luas 8900 mungkin kerana tertinggal titik perpuluhan.
- **Data berulang**: rumah yang sama dimasukkan dua kali.
- **Skala berbeza**: luas dalam puluhan, jarak dalam ribuan. Banyak algoritma terpesong oleh nombor besar, jadi kita sering buat **penyeragaman** supaya setiap lajur berada dalam julat yang hampir sama.
- **Kategori kepada nombor**: “menghadap selatan” dan “menghadap utara” perlu dikodkan. **One-hot encoding** biasa digunakan: satu lajur bagi setiap kategori, 1 jika ya dan 0 jika tidak.

## Mengapa dibahagi tiga
- **Set latihan** (biasanya 70% hingga 80%): buku teks dan soalan latihan.
- **Set pengesahan** (10% hingga 15%): peperiksaan percubaan, untuk membandingkan kaedah dan melaras tetapan.
- **Set ujian** (10% hingga 15%): peperiksaan sebenar, dikunci dan digunakan sekali sahaja pada akhir.
> Jika soalan peperiksaan sama sebiji dengan soalan latihan, markah penuh pun tidak membuktikan apa-apa.

Jika data sedikit, gunakan **pengesahan silang**: bahagi data kepada 5 bahagian, setiap bahagian bergilir menjadi kertas ujian, dan ambil purata 5 markah.
!! **Kebocoran data** ialah kesilapan yang paling tersembunyi: latihan tercampur dengan “maklumat yang tidak sepatutnya diketahui semasa ujian”. Contohnya, meramal sama ada pesakit akan masuk wad, tetapi salah satu cirinya “nombor wad”. Apabila markah luar biasa tinggi, syak kebocoran dahulu. Untuk data yang ada urutan masa, guna masa lalu untuk meramal masa depan, jangan dikocok.`,
      lab: { k: 'sorter', title: 'Bantu semak jadual ini', ask: 'Tugasnya ialah meramal “adakah pelanggan akan berhenti melanggan bulan depan”. Apa patut dibuat dengan setiap lajur?', bins: ['Jadikan ciri', 'Jadikan label', 'Kebocoran, buang', 'Tidak berguna, buang'], items: [['Bilangan log masuk 30 hari lepas', 0, 'Sudah diketahui semasa meramal, dan mungkin berkaitan.'], ['Berhenti melanggan bulan depan atau tidak', 1, 'Inilah jawapan yang mahu diramal.'], ['Sebab berhenti melanggan', 2, 'Hanya diisi selepas berhenti, jadi mustahil diketahui semasa meramal.'], ['Nombor pelanggan', 3, 'Hanya nombor rawak, dan model mungkin menghafalnya.'], ['Jenis pelan', 0, 'Boleh digunakan selepas dikodkan.'], ['Tarikh bayaran balik diproses', 2, 'Hanya pelanggan yang berhenti ada tarikh ini, jadi ia mendedahkan jawapan.'], ['Bilangan hubungan dengan khidmat pelanggan', 0, 'Banyak aduan sering menandakan pelanggan akan pergi.']] },
      terms: [['Ciri (feature)', 'Maklumat input yang menerangkan sampel.'], ['Label', 'Jawapan betul yang kita mahu model ramalkan.'], ['Set latihan, pengesahan dan ujian', 'Data untuk belajar, untuk melaras kaedah, dan untuk penilaian akhir.'], ['Pengesahan silang', 'Bahagian data bergilir menjadi kertas ujian, dan markahnya dipuratakan.'], ['Kebocoran data', 'Latihan menggunakan maklumat yang mustahil diketahui semasa ramalan sebenar.'], ['Penyeragaman', 'Menskalakan ciri yang berbeza saiz kepada julat yang hampir sama.'], ['One-hot encoding', 'Mewakili satu kategori dengan beberapa lajur 0 dan 1.']],
      q: [
        S('Mengapa set ujian tidak boleh digunakan berulang kali untuk melaras model?', ['Lama-lama model menyesuaikan diri dengan kertas itu, dan markahnya tidak lagi menunjukkan kebolehan sebenar', 'Set ujian biasanya kecil, dan penggunaan berulang akan merosakkan datanya', 'Set ujian tiada label, jadi tiada markah boleh dikira', 'Masa latihan menjadi terlalu lama dan kosnya tinggi'], 'Mengubah model sambil melihat set ujian sama seperti mempelajarinya secara tidak langsung.'),
        S('Untuk meramal harga saham esok, semua tarikh dikocok secara rawak sebelum dibahagi. Apa masalahnya?', ['Data masa depan digunakan untuk meramal masa lalu, jadi berlaku kebocoran', 'Tiada masalah, kocokan rawak sentiasa cara paling adil', 'Data harga menjadi kurang, jadi model underfitting', 'Urutan tarikh berterabur, jadi program terus ralat'], 'Bagi data yang ada urutan masa, latih dengan yang awal dan uji dengan yang kemudian.'),
        S('Warna ada tiga nilai: “merah, hijau, biru”. Apakah cara terbaik memasukkannya ke dalam model?', ['One-hot encoding menjadi tiga lajur 0 dan 1', 'Tulis 1, 2, 3, kerana biru lebih besar daripada merah', 'Buang lajur ini', 'Kekalkan perkataan, model akan faham sendiri'], 'Jika ditulis 1, 2, 3, banyak model akan tersalah anggap warna mempunyai susunan besar kecil.')
      ]
    },
    {
      t: 'Tiga cara belajar', hook: 'Ada guru yang menyemak, mencari pola sendiri, atau belajar melalui ganjaran dan hukuman. Pembelajaran mesin lebih kurang melalui tiga jalan ini.',
      body: R`
## Pembelajaran terselia: ada skema jawapan
Setiap sampel ada label, dan model belajar mendapatkan jawapan daripada input.
- **Regresi**: jawapannya nombor, contohnya harga rumah, suhu atau jualan.
- **Pengelasan**: jawapannya kategori, contohnya spam atau biasa, kucing, anjing atau burung.

## Pembelajaran tanpa selia: tiada jawapan, cari struktur sendiri
- **Pengelompokan**: kumpulkan sampel yang serupa. Contohnya bahagikan pelanggan kepada beberapa kumpulan dan rancang promosi bagi setiap satu.
- **Pengurangan dimensi**: mampatkan ratusan lajur kepada beberapa lajur sambil mengekalkan maklumat, supaya mudah dilukis dan dikira. Kaedah biasa ialah PCA.
- **Pengesanan anomali**: cari yang berbeza daripada yang lain.

## Pembelajaran pengukuhan: belajar melalui ganjaran
**Ejen** bertindak dalam **persekitaran**, menerima **ganjaran** atau hukuman, dan perlahan-lahan belajar cara mendapat lebih banyak ganjaran. Ia digunakan untuk catur, permainan video dan kawalan robot, serta pada peringkat akhir latihan model bahasa besar.
Masalah utamanya ialah **penerokaan lawan pemanfaatan**: terus guna cara baik yang diketahui, atau ambil risiko mencuba cara baharu?
> Pembelajaran terselia seperti buku latihan yang ada jawapan. Pembelajaran tanpa selia seperti mengemas sekotak gambar tanpa label. Pembelajaran pengukuhan seperti belajar menunggang basikal: tiada siapa memberitahu cara menggunakan setiap otot, tetapi apabila jatuh, anda tahu ada yang silap.

## Pembelajaran swaselia: membuat soalan sendiri
Tutup satu perkataan dalam ayat dan minta model meneka. Jawapannya ada dalam teks asal, jadi tiada siapa perlu melabel. Inilah cara model bahasa besar belajar “secara percuma” daripada teks yang sangat banyak.

## Cara pengelompokan dibuat: K-means
1. Letakkan K titik pusat di mana-mana.
2. Setiap sampel masuk ke pusat yang paling dekat.
3. Setiap pusat bergerak ke purata kedudukan kumpulannya.
4. Ulang langkah 2 dan 3 sehingga tiada perubahan.`,
      lab: { k: 'kmeans', title: 'Lihat K-means langkah demi langkah', ask: 'Klik “Satu langkah” dan lihat dua tindakan silih berganti: menentukan kumpulan dan menggerakkan pusat. Kemudian cuba nilai K lain atau titik baharu.' },
      terms: [['Pembelajaran terselia', 'Mempelajari hubungan input dengan jawapan daripada data berlabel.'], ['Pembelajaran tanpa selia', 'Mencari struktur daripada data itu sendiri, tanpa label.'], ['Pembelajaran pengukuhan', 'Belajar dengan berinteraksi dengan persekitaran dan melaras tingkah laku mengikut ganjaran.'], ['Pembelajaran swaselia', 'Membina soalan dan jawapan daripada data itu sendiri, tanpa pelabelan manusia.'], ['Regresi dan pengelasan', 'Meramal nombor ialah regresi, meramal kategori ialah pengelasan.'], ['Pengelompokan', 'Mengumpulkan sampel yang serupa secara automatik.'], ['K-means', 'Algoritma pengelompokan klasik yang mengulang “tentukan kumpulan, gerakkan pusat”.']],
      q: [
        S('Meramal suhu esok berdasarkan data lalu termasuk dalam:', ['Regresi dalam pembelajaran terselia', 'Pengelasan dalam pembelajaran terselia', 'Pengelompokan', 'Pembelajaran pengukuhan'], 'Ada jawapan lalu, dan jawapannya nombor yang berterusan.'),
        S('Kedai dalam talian mahu membahagikan pengguna kepada beberapa kumpulan, tetapi tidak tahu kumpulan apa yang wujud. Apa patut digunakan?', ['Pengelompokan', 'Pengelasan', 'Regresi', 'Terjemahan'], 'Tiada label sedia ada, jadi kumpulan perlu dicari daripada data.'),
        S('Mengapa pralatihan model bahasa besar tidak memerlukan manusia melabel satu demi satu?', ['Perkataan seterusnya ada dalam teks asal, jadi jawapannya sudah tersedia', 'Ia hanya belajar peraturan tatabahasa, dan buku tatabahasa sudah ada jawapan', 'Pengguna harian melabelnya semasa berbual', 'Ia meminta AI lain melabel semua teks dahulu'], 'Inilah pembelajaran swaselia.'),
        O('Susun langkah K-means', ['Letakkan K pusat', 'Setiap titik masuk ke pusat terdekat', 'Pusat bergerak ke purata kumpulannya', 'Ulang sehingga tiada perubahan'], 'Menentukan kumpulan dan menggerakkan pusat silih berganti sehingga stabil.')
      ]
    },
    {
      t: 'Gradient descent', hook: 'Semua model dilatih dengan gelung yang sama: teka, lihat berapa banyak silapnya, laras sedikit ke arah yang kurang silap.',
      body: R`
## Model paling mudah: satu garis lurus
Andaikan harga rumah lebih kurang berkadar dengan luas: ‹harga = w × luas + b›. ‹w› ialah kecerunan, dipanggil **pemberat**. ‹b› ialah titik mula, dipanggil **bias**. Latihan bermaksud mencari w dan b yang sesuai.

## Loss: menukar “berapa silap” menjadi satu nombor
Bagi setiap rumah, tolak harga sebenar daripada harga ramalan, kuasa duakan, kemudian ambil purata. Inilah **ralat kuasa dua min (MSE)**. Kuasa dua ada dua guna: ralat positif dan negatif tidak saling membatalkan, dan kesilapan besar dihukum lebih berat.
Tugas pengelasan biasanya menggunakan **cross-entropy**: lebih yakin anda menjawab salah, lebih berat hukumannya.

## Gradient descent: turun bukit dengan mata tertutup
Bayangkan loss sebagai lembah, dan w serta b sebagai tempat anda berdiri. Setiap langkah:
1. Kira kecerunan di tempat sekarang, iaitu **gradien**.
2. Ambil satu langkah kecil ke bawah.
3. Ulang sehingga hampir rata.

~~~
w = w - kadar pembelajaran × terbitan loss terhadap w
b = b - kadar pembelajaran × terbitan loss terhadap b
~~~

## Kadar pembelajaran: sebesar mana langkahnya
- Terlalu kecil: sangat perlahan, latihan tidak habis-habis.
- Terlalu besar: melangkaui dasar lembah, berayun ulang-alik, malah makin naik. Ini dipanggil **mencapah**.
- Sesuai: turun dengan stabil.
> Kadar pembelajaran seperti pili air panas. Pulas terlalu kuat, sekejap panas sekejap sejuk. Pulas terlalu perlahan, lama menunggu air panas.

## Tiga cara memberi data
Menggunakan semua data setiap langkah terlalu perlahan, satu data setiap kali pula terlalu goyah. Biasanya digunakan **mini-batch**, contohnya 32 data setiap kali. Melalui semua data sekali dipanggil satu **epoch**.`,
      lab: { k: 'gd', title: 'Laras kadar pembelajaran sendiri', ask: 'Bola perlu bergolek ke dasar lembah. Mula dengan kadar kecil, kemudian besarkan perlahan-lahan. Cari bila ia mula berayun dan bila ia terpelanting keluar.' },
      more: 'Projek 1: regresi linear dari kosong',
      terms: [['Fungsi loss', 'Fungsi yang mengukur betapa silapnya ramalan. Matlamat latihan ialah mengecilkannya.'], ['Ralat kuasa dua min (MSE)', 'Purata kuasa dua ralat, biasa digunakan dalam regresi.'], ['Cross-entropy', 'Loss yang biasa untuk pengelasan. Jawapan salah yang yakin dihukum berat.'], ['Gradient descent', 'Melaras parameter langkah demi langkah melawan arah gradien supaya loss menurun.'], ['Kadar pembelajaran', 'Saiz setiap pelarasan.'], ['epoch', 'Satu pusingan lengkap melalui seluruh set latihan.'], ['batch', 'Sekumpulan kecil sampel yang digunakan setiap kali parameter dikemas kini.']],
      q: [
        S('Semasa latihan, loss naik turun dan akhirnya menjadi infiniti. Apa patut dicuba dahulu?', ['Kecilkan kadar pembelajaran', 'Besarkan kadar pembelajaran', 'Buang set ujian', 'Tukar skrin'], 'Langkah terlalu besar yang melangkaui dasar lembah ialah punca paling biasa.'),
        S('Mengapa MSE menguasaduakan ralat?', ['Mengelakkan positif dan negatif saling membatalkan, dan menghukum kesilapan besar dengan lebih berat', 'Membesarkan nilai loss supaya latihan nampak lebih berkesan', 'Kerana data seperti harga dan suhu memang mengikut hubungan kuasa dua', 'Mempercepat pengiraan dan menjimatkan banyak memori'], 'Tanpa kuasa dua, silap +10 dan silap -10 akan menjadi 0.'),
        O('Susun tindakan dalam gelung latihan', ['Ramal dengan parameter sekarang', 'Kira loss', 'Kira gradien', 'Kemas kini parameter'], 'Empat langkah ini diulang beribu-ribu kali. Itulah latihan.'),
        S('Set latihan ada 3200 data dan batch ialah 32. Berapa kali parameter dikemas kini dalam satu epoch?', ['100 kali', '32 kali', '3200 kali', '1 kali'], '3200 ÷ 32 = 100.')
      ]
    },
    {
      t: 'Algoritma klasik', hook: 'Untuk data jadual, algoritma “lama” ini masih menjadi pilihan utama: cepat dilatih, murah, dan lebih mudah diterangkan.',
      body: R`
## Enam alat yang biasa

| Algoritma | Prinsip ringkas | Sesuai untuk | Perhatian |
| Regresi linear | Lukis garis lurus paling dekat dengan semua titik | Meramal nombor, menerangkan kesan | Tidak menangkap hubungan melengkung |
| Regresi logistik | Tukar hasil garis lurus kepada kebarangkalian 0 hingga 1 | Pilihan pertama untuk dua kelas | Namanya “regresi” tetapi untuk pengelasan |
| K-nearest neighbours (KNN) | Lihat K jiran yang paling serupa | Data kecil, percubaan pantas | Perlahan jika data banyak, seragamkan dahulu |
| Pokok keputusan | Rantaian soalan “ya atau tidak” | Keadaan yang perlu alasan jelas | Satu pokok mudah overfitting |
| Random forest | Banyak pokok yang sedikit berbeza mengundi | Stabil, kurang pelarasan | Lebih sukar diterangkan daripada satu pokok |
| Gradient boosted trees | Pokok demi pokok, membetulkan kesilapan terdahulu | Sangat kuat untuk jadual | Perlu dilaras, contohnya XGBoost, LightGBM |

Dua lagi: **support vector machine (SVM)** mencari garis pemisah yang paling jauh daripada kedua-dua pihak, dan **naive Bayes** mengelaskan teks mengikut kebarangkalian perkataan, sangat pantas.

## Bagaimana pokok keputusan membuat keputusan
~~~
Log masuk kurang 3 kali dalam 30 hari?
├─ Ya    → Pernah mengadu bulan lepas?
│          ├─ Ya    → besar kemungkinan berhenti
│          └─ Tidak → mungkin berhenti
└─ Tidak → besar kemungkinan kekal
~~~
Ia memilih secara automatik soalan yang paling baik memisahkan dua kelas dan meletakkannya di atas.

## Ensemble: ramai lebih baik daripada seorang
Random forest dan gradient boosting ialah **ensemble learning**. Setiap model ada silapnya, tetapi jika silapnya berbeza, gabungannya boleh saling menampung.

## Cara memilih
1. Buat **baseline** yang paling mudah dahulu, contohnya “sentiasa teka purata”.
2. Cuba model linear dan lihat sejauh mana hubungan mudah boleh pergi.
3. Kemudian cuba random forest atau gradient boosting.
4. Hanya untuk gambar, bunyi dan teks panjang, utamakan pembelajaran mendalam.
!! Tanpa baseline, anda tidak tahu sama ada 85 markah itu tinggi atau rendah.`,
      lab: { k: 'knn', title: 'Lukis garis pemisah: K-nearest neighbours', ask: 'Klik kanvas untuk menambah sampel. Besarkan K daripada 1 dan lihat garis bergerigi menjadi licin.' },
      more: 'Projek 2: pengelas mesej spam',
      terms: [['Regresi logistik', 'Model pengelasan linear yang mengeluarkan kebarangkalian.'], ['Pokok keputusan', 'Model yang membuat keputusan melalui rantaian soalan.'], ['Random forest', 'Kaedah ensemble yang menggunakan undian banyak pokok keputusan.'], ['Gradient boosting', 'Kaedah ensemble yang melatih pokok baharu satu demi satu untuk membetulkan kesilapan terdahulu.'], ['K-nearest neighbours', 'Membuat keputusan berdasarkan K sampel yang paling serupa.'], ['Baseline', 'Kaedah paling mudah yang digunakan sebagai perbandingan.']],
      q: [
        S('Regresi logistik terutamanya digunakan untuk apa?', ['Pengelasan, mengeluarkan kebarangkalian bagi sesuatu kelas', 'Regresi, seperti namanya, untuk meramal nilai berterusan seperti harga rumah', 'Pengelompokan, membahagikan data tanpa label kepada kumpulan', 'Pengurangan dimensi, memampatkan banyak ciri kepada dua atau tiga'], 'Namanya mengelirukan. Ia baseline paling biasa untuk dua kelas.'),
        S('Dalam K-nearest neighbours, apa yang biasa berlaku jika K ialah 1?', ['Garis pemisah bergerigi dan mudah terpesong oleh titik hingar', 'Garis pemisah terlalu licin dan mengabaikan semua butiran', 'Semua titik dimasukkan ke dalam kelas terbesar', 'Model memerlukan latihan lebih lama untuk menumpu'], 'Dengan satu jiran sahaja, titik hingar pun menguasai kawasannya sendiri. K terlalu besar pula mengabaikan butiran setempat.'),
        S('Anda ada jadual pelanggan 50,000 baris dan mahu meramal siapa akan berhenti. Apakah urutan permulaan yang wajar?', ['Baseline dan regresi logistik dahulu, kemudian gradient boosted trees', 'Terus latih model bahasa besar kerana ia boleh buat semua perkara', 'Bina rangkaian neural lebih sepuluh lapisan, makin banyak lapisan makin tepat', 'Siapkan antara muka dahulu, model fikir kemudian'], 'Untuk data jadual, model pokok selalunya pantas dan kuat.')
      ]
    },
    {
      t: 'Over dan underfitting', hook: 'Belajar terlalu tegar atau terlalu cetek, kedua-duanya gagal ujian. Tahap ini tentang keseimbangannya.',
      body: R`
## Dua jenis kegagalan
- **Underfitting**: model terlalu ringkas sehingga pola dalam data latihan pun tidak ditangkap. Markah latihan rendah, markah ujian juga rendah.
- **Overfitting**: model menghafal data latihan bersama hingarnya. Markah latihan sangat tinggi, markah ujian rendah.
> Pelajar underfitting tidak mendengar dalam kelas. Pelajar overfitting menghafal semua jawapan buku latihan, tetapi buntu apabila nombornya ditukar.

Yang kita mahu ialah **generalisasi**: berprestasi baik pada data yang belum pernah dilihat.

## Bias dan varians
**Bias** tinggi bermakna andaian terlalu kaku dan model sentiasa silap ke arah yang sama. **Varians** tinggi bermakna terlalu sensitif, dan data latihan yang lain memberi hasil yang sangat berbeza. Lebih rumit model, lebih rendah bias dan lebih tinggi varians, jadi cari titik imbang di tengah.

## Cara mengelakkan overfitting
1. **Lebih banyak data**: paling berkesan, dan selalunya paling mahal.
2. **Penambahan data (augmentation)**: balikkan, potong atau ubah kecerahan gambar supaya satu menjadi beberapa.
3. **Ringkaskan model**: kurangkan lapisan atau hadkan kedalaman pokok.
4. **Regularisasi**: tambah penalti pada loss supaya pemberat tidak terlalu besar. **L2** mengecilkan pemberat secara umum. **L1** menjadikan pemberat yang tidak penting 0, seolah-olah memilih ciri secara automatik.
5. **Berhenti awal**: hentikan latihan apabila markah pengesahan tidak lagi meningkat.
6. **Dropout**: padamkan sebahagian neuron secara rawak semasa latihan supaya rangkaian tidak bergantung pada beberapa neuron sahaja.

## Cara mendiagnosis

| Ralat latihan | Ralat pengesahan | Diagnosis | Langkah seterusnya |
| Tinggi | Tinggi | Underfitting | Model lebih kuat, tambah ciri, latih lebih lama |
| Rendah | Tinggi | Overfitting | Tambah data, regularisasi, berhenti awal |
| Rendah | Rendah | Sesuai | Sahkan dengan set ujian |`,
      lab: { k: 'poly', title: 'Laras kerumitan, cari titik terbaik', ask: 'Titik biru ialah data latihan, titik emas ialah data yang belum pernah dilihat. Naikkan darjah lengkung: ralat latihan terus turun, tetapi ralat data baharu turun kemudian naik.' },
      terms: [['Overfitting', 'Mempelajari hingar dalam data latihan juga, lalu lemah pada data baharu.'], ['Underfitting', 'Model terlalu ringkas sehingga pola data latihan pun tidak dipelajari.'], ['Generalisasi', 'Kebolehan berprestasi baik pada data yang belum pernah dilihat.'], ['Regularisasi', 'Cara mengehadkan kerumitan model, contohnya menghukum pemberat yang terlalu besar.'], ['Berhenti awal', 'Menghentikan latihan apabila markah pengesahan tidak lagi meningkat.'], ['Penambahan data', 'Menambah data dengan mengubah sampel sedia ada secara munasabah.']],
      q: [
        S('Ralat latihan dan ralat pengesahan kedua-duanya tinggi. Apa patut dibuat?', ['Guna model yang lebih berkeupayaan, atau tambah ciri yang berguna', 'Kuatkan regularisasi atau besarkan kadar Dropout', 'Kurangkan data latihan supaya model mudah menghafal', 'Hentikan latihan awal supaya ralat tidak membesar'], 'Ini underfitting. Regularisasi dan berhenti awal akan memburukkannya.'),
        M('Kaedah manakah membantu mengurangkan overfitting?', ['Tambah data latihan', 'Regularisasi', 'Berhenti awal', 'Penambahan data (augmentation)'], ['Masukkan set ujian ke dalam set latihan', 'Tambah lapisan tanpa had'], 'Memasukkan set ujian ke dalam latihan hanya menipu diri sendiri. Model tidak benar-benar bertambah baik.'),
        S('Selepas epoch ke-20, ralat latihan terus turun tetapi ralat pengesahan mula naik. Apakah tindakan terbaik?', ['Simpan model sekitar epoch ke-20', 'Terus melatih sehingga ralat latihan menjadi 0', 'Gunakan set pengesahan untuk latihan supaya kedua-dua garis turun', 'Besarkan kadar pembelajaran untuk mengatasi peringkat ini'], 'Inilah berhenti awal: ambil saat markah pengesahan paling baik.')
      ]
    },
    {
      t: 'Metrik yang betul', hook: 'Jika pembarisnya salah, model terbaik pun diukur dengan salah. Fikir dahulu: mana lebih teruk, terlepas atau amaran palsu?',
      body: R`
## Matriks kekeliruan
Untuk dua kelas, hanya ada empat kemungkinan:

| | Sebenarnya ya | Sebenarnya tidak |
| Model kata ya | Positif benar TP | Positif palsu FP (amaran palsu) |
| Model kata tidak | Negatif palsu FN (terlepas) | Negatif benar TN |

## Empat metrik biasa
- **Accuracy** = (TP + TN) ÷ semua. Mudah difahami, tetapi menipu apabila kelas tidak seimbang.
- **Precision** = TP ÷ (TP + FP). Daripada yang model kata “ya”, berapa yang benar?
- **Recall** = TP ÷ (TP + FN). Daripada semua “ya” sebenar, berapa yang dijumpai?
- **F1** = min harmonik precision dan recall. Ia tinggi hanya jika kedua-duanya tinggi.
> Menangkap ikan: precision ialah berapa banyak isi jala itu ikan, bukan sampah. Recall ialah berapa banyak ikan di tasik yang berjaya ditangkap.

## Precision dan recall saling bertentangan
Model memberi kebarangkalian, dan anda menetapkan **ambang**: hanya yang melebihinya dikira “ya”. Naikkan ambang, amaran palsu berkurang tetapi lebih banyak terlepas. Turunkan, sebaliknya berlaku.
- Saringan awal kanser: terlepas sangat mahal, jadi utamakan **recall**.
- Memadam spam secara automatik: terpadam e-mel penting itu mahal, jadi utamakan **precision**.

**Keluk ROC** melukis prestasi pada semua ambang dalam satu graf. Luas di bawahnya dipanggil **AUC**: 0.5 sama seperti meneka, 1 sempurna.

## Metrik untuk regresi
- **MAE**: purata jarak silap, unitnya sama dengan jawapan, mudah diterangkan.
- **RMSE**: punca kuasa dua bagi MSE, lebih peka kepada kesilapan besar.
- **R²**: berapa banyak perubahan yang diterangkan oleh model. 1 paling baik, 0 sama seperti sentiasa meneka purata.
!! Metrik mesti sepadan dengan urusan sebenar. Jika accuracy naik 2% tetapi aduan pelanggan tidak berkurang, ia belum benar-benar bertambah baik.`,
      lab: { k: 'threshold', title: 'Gerakkan ambang, lihat empat petak berubah', ask: 'Bayangkan ini saringan penyakit: semua di kanan garis dikatakan “mungkin sakit”. Cuba capai recall 100% dan lihat berapa banyak amaran palsu sebagai harganya.' },
      terms: [['Matriks kekeliruan', 'Perbandingan ramalan dengan keadaan sebenar dalam empat petak: TP, FP, FN, TN.'], ['Precision', 'Bahagian yang benar daripada semua yang dikatakan “ya”.'], ['Recall', 'Bahagian yang dijumpai daripada semua “ya” sebenar.'], ['Skor F1', 'Min harmonik precision dan recall.'], ['Ambang', 'Garis yang menukar kebarangkalian kepada “ya” atau “tidak”.'], ['AUC', 'Luas di bawah keluk ROC, mengukur kebolehan membezakan secara keseluruhan.']],
      q: [
        S('Pemeriksaan keselamatan lapangan terbang mencari barang berbahaya. Metrik mana yang paling mesti tinggi?', ['Recall', 'Precision', 'MAE', 'Kelajuan latihan'], 'Terlepas satu barang berbahaya jauh lebih mahal daripada membuka beberapa beg tambahan.'),
        S('Model mengatakan 50 e-mel ialah spam, dan 45 memang spam. Jumlah spam sebenar ialah 90. Berapakah precision dan recall?', ['Precision 90%, recall 50%', 'Precision 50%, recall 90%', 'Kedua-duanya 90%', 'Kedua-duanya 50%'], '45 ÷ 50 = 90%, 45 ÷ 90 = 50%.'),
        S('Ambang untuk “ya” dinaikkan daripada 0.5 kepada 0.9. Apa yang biasanya berlaku?', ['Amaran palsu berkurang, yang terlepas bertambah', 'Amaran palsu bertambah, yang terlepas berkurang', 'Kedua-duanya berkurang', 'Tiada perubahan'], 'Ambang lebih tinggi, jadi hanya yang sangat yakin dikira “ya”.')
      ]
    }
  ]
}, 'ms', 2);
