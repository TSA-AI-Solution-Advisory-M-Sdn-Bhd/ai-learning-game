addWorld({
  name: 'Bab 1: Kenali AI', sub: 'Apa itu AI, dari mana asalnya, apa yang boleh dibuat',
  boss: {
    name: 'Gembar-gembur', say: '“Saya tahu semua perkara dan tidak pernah salah. Percaya tak?”', win: 'Anda kini boleh menerangkan apa itu AI, dari mana asalnya dan apa kebolehannya. Seterusnya, lihat bagaimana mesin sebenarnya “belajar”.',
    qs: [
      S('Bos anda berkata: “Kita kira bonus bulanan dengan formula Excel. Itulah AI.” Apakah jawapan yang paling tepat?', ['Peraturan itu ditulis tetap oleh manusia, tidak dipelajari daripada data, jadi biasanya bukan pembelajaran mesin', 'Betul, semua program yang mengira hasil secara automatik boleh dipanggil pembelajaran mesin', 'Tidak, hanya program yang boleh berbual atau melukis dikira AI, yang lain tidak', 'Betul, kerana jadual menyimpan data, dan menggunakan data ialah pembelajaran mesin'], 'Untuk menentukan sama ada ia pembelajaran mesin, lihat sama ada pola itu ditulis oleh manusia atau dipelajari daripada data.'),
      S('Ayat manakah menerangkan hubungan konsep-konsep ini dengan betul?', ['Pembelajaran mendalam ialah sejenis pembelajaran mesin, dan pembelajaran mesin ialah satu cara membuat AI', 'Pembelajaran mesin ialah sejenis pembelajaran mendalam, dan pembelajaran mendalam ialah sejenis AI generatif', 'AI dan pembelajaran mesin ialah dua bidang yang tiada kaitan, cuma sering muncul bersama', 'AI generatif merangkumi semua AI, dan nama-nama lain sudah lapuk'], 'Dari besar ke kecil: AI ⊃ pembelajaran mesin ⊃ pembelajaran mendalam. Kebanyakan AI generatif hari ini dibina atas pembelajaran mendalam.'),
      M('Tugas manakah sesuai dipertimbangkan untuk pembelajaran mesin?', ['Mencari bahagian yang retak daripada puluhan ribu gambar', 'Meramal jualan minggu depan daripada pesanan lalu', 'Mengenal pasti apa yang disebut dalam rakaman'], ['Menukar Celsius kepada Fahrenheit', 'Mengira cukai pada kadar tetap'], 'Jika peraturannya jelas dan formulanya tetap, kod biasa lebih tepat dan murah. Pembelajaran mesin sesuai apabila peraturan sukar dinyatakan tetapi contohnya banyak.')
    ]
  },
  levels: [
    {
      t: 'Apa itu AI', hook: 'AI bukan sihir. Ia sejenis program yang boleh melakukan perkara yang dahulunya memerlukan pertimbangan manusia.',
      body: R`
## Dua cara menulis program
Dalam program tradisional, manusia menulis peraturan. Untuk mengesan mesej spam, anda boleh tulis: “Jika ada perkataan ‘hadiah’, itu spam.” Penipu menukarnya kepada “had*ah”, peraturan itu tidak berkesan lagi, dan anda perlu terus menampalnya.
Cara lain ialah memberi mesin ribuan mesej yang sudah dilabel “spam” atau “biasa”, dan biar ia mencari polanya sendiri. Inilah **pembelajaran mesin**, iaitu cara hampir semua AI hari ini berfungsi.

| | Peraturan manusia | Pembelajaran mesin |
| Siapa mencari pola | Pengaturcara | Algoritma, daripada data |
| Apa yang diperlukan | Logik yang jelas | Contoh yang cukup banyak dan baik |
| Mahir dalam | Cukai, menyusun, semak baki | Melihat, mendengar, memahami teks, meramal |
| Apabila salah | Boleh tunjuk baris yang silap | Selalunya perlu ubah data atau latih semula |

> Apabila mengajar anak mengenal kucing, anda tidak menghafal “takrif kucing: empat kaki, dua telinga tajam…”. Anda menunjuk banyak kucing dan berkata “itu kucing”. Selepas melihat cukup banyak, anak itu mengenali kucing yang belum pernah dilihatnya.

## Tiga perkara yang menyokong AI
- **Data**: bahan pembelajaran. Jika bahan berat sebelah, hasil pembelajaran juga berat sebelah.
- **Algoritma dan model**: kaedah mengeluarkan pola daripada bahan, serta hasilnya. Model pada dasarnya ialah timbunan nombor yang dipanggil **parameter**.
- **Kuasa pengkomputeran**: perkakasan yang melakukan pengiraan besar-besaran, terutamanya cip seperti GPU.

## Latihan dan inferens ialah dua perkara berbeza
**Latihan** ialah proses belajar, biasanya mahal dan perlahan, dibuat sekali dan digunakan lama. **Inferens** ialah menggunakan model yang sudah dilatih untuk menjawab soalan baharu. Setiap kali anda berbual dengan chatbot, ia melakukan inferens. Parameter kebanyakan model tetap selepas latihan, jadi model tidak menjadi lebih pandai hanya kerana berbual dengan anda sekali.
!! “Dia berbual dengan saya hari ini dan terus ingat saya.” Selalunya produk itu menyimpan nota berasingan dan menunjukkannya kepada model kali berikutnya. Parameter model tidak berubah.`,
      lab: { k: 'rule', title: 'Lawan mesin: peraturan siapa lebih tepat', ask: 'Setiap titik ialah sebiji buah, dan paksi mendatar ialah beratnya. Seret garis untuk memisahkan oren dan limau bali. Kemudian biar mesin mencari garis itu daripada data.' },
      terms: [['Kecerdasan buatan (AI)', 'Nama umum bagi teknologi yang membolehkan mesin melakukan tugas yang biasanya memerlukan kecerdasan manusia.'], ['Pembelajaran mesin', 'Peraturan tidak ditulis terus, sebaliknya program mempelajari pola daripada data.'], ['Model', 'Hasil pembelajaran: fungsi dengan banyak parameter yang menukar input kepada output.'], ['Parameter', 'Nombor boleh laras di dalam model. Latihan bermaksud melaraskannya.'], ['Latihan dan inferens', 'Latihan mempelajari pola, inferens menggunakannya pada input baharu.']],
      q: [
        S('Apakah perbezaan paling asas antara pembelajaran mesin dengan pengaturcaraan tradisional?', ['Pola dipelajari oleh algoritma daripada data, bukan ditulis satu demi satu oleh manusia', 'Pembelajaran mesin tidak perlu kod langsung, cukup masukkan data ke dalam komputer', 'Pembelajaran mesin sentiasa lebih laju, tepat dan murah daripada pengaturcaraan tradisional', 'Program tradisional hanya boleh memproses nombor, dan hanya pembelajaran mesin boleh memproses teks'], 'Pembelajaran mesin tetap memerlukan kod dan tetap boleh silap. Bezanya ialah dari mana pola itu datang.'),
        S('Anda berbual dengan chatbot selama sejam. Apa jadi pada parameternya?', ['Biasanya tidak berubah, kerana sepanjang sejam itu ia melakukan inferens', 'Parameter dikemas kini setiap ayat, jadi ia makin memahami anda', 'Lebih lama berbual, lebih banyak parameternya', 'Parameter dikosongkan setiap kali tetingkap ditutup'], 'Perbualan harian ialah inferens. Parameter hanya berubah semasa latihan.'),
        M('Apakah tiga perkara yang menyokong AI moden?', ['Data', 'Algoritma dan model', 'Kuasa pengkomputeran'], ['Rupa bentuk robot', 'Antara muka berwarna-warni'], 'Ketiga-tiganya diperlukan. Rupa dan antara muka hanyalah pembungkusan.')
      ]
    },
    {
      t: 'Sejarah ringkas AI', hook: 'Dalam lebih tujuh puluh tahun, AI pernah melalui dua musim sejuk. Jika anda tahu mengapa ia sejuk dan mengapa hangat semula, anda tidak mudah terpengaruh dengan gembar-gembur.',
      body: R`
## Empat peringkat
1. **Permulaan (1950-an)**: pada 1950 Turing bertanya “Bolehkah mesin berfikir?” dan mereka apa yang kini dipanggil ujian Turing. Bengkel Dartmouth pada 1956 mula menggunakan nama “kecerdasan buatan”. Pada 1958 muncul perceptron, nenek moyang rangkaian neural.
2. **Zaman peraturan (1960-an hingga 1980-an)**: pengetahuan pakar ditulis sebagai peraturan untuk membina **sistem pakar**. Ia berguna dalam skop kecil, tetapi peraturan bertimbun sehingga tidak terurus. Harapan musnah dan dana ditarik balik. Itulah dua “musim sejuk AI”.
3. **Zaman pembelajaran mesin (1990 hingga 2010)**: tumpuan beralih kepada statistik dan data. Pada 1997 Deep Blue menewaskan juara catur dunia, terutamanya melalui carian dan penilaian rekaan manusia, bukan pembelajaran. Penapis spam dan sistem cadangan mula masuk ke kehidupan harian.
4. **Zaman pembelajaran mendalam (2012 hingga kini)**: pada 2012 AlexNet menang besar dalam pertandingan pengecaman imej, membuktikan “rangkaian dalam + data besar + GPU” berkesan. Pada 2016 AlphaGo menewaskan Lee Sedol. Pada 2017 kertas Attention Is All You Need memperkenalkan **Transformer**. GPT-3 menunjukkan kuasa skala pada 2020, dan ChatGPT membawanya kepada orang ramai pada akhir 2022. Selepas itu, model yang boleh menaakul dan ejen yang boleh bertindak menjadi tumpuan.

## Mengapa hanya selepas 2012
Idea rangkaian neural sudah lama ada, dan backpropagation sudah dipopularkan pada 1986. Yang kurang ialah dua perkara lagi: data besar-besaran daripada internet, dan kuasa pengkomputeran murah daripada GPU. Apabila ketiga-tiganya lengkap, barulah idea lama itu menunjukkan kekuatannya.
> Benihnya sudah lama ada. Tanah dan hujan hanya tiba sekitar 2012.

## Pengajaran daripada sejarah
- Demo yang hebat tidak semestinya boleh diharap setiap hari.
- Kemajuan sering datang daripada lebih banyak data dan kuasa pengkomputeran, bukan sekadar peraturan yang lebih bijak.
- Setiap gelombang keghairahan melebih-lebihkan kesan jangka pendek. Untuk menilai teknologi, lihat sama ada ia melakukan tugas anda dengan baik secara konsisten.`,
      lab: { k: 'tabs', title: 'Garis masa: buka setiap titik perubahan', ask: 'Bagi setiap satu, lihat satu perkara sahaja: masalah peringkat sebelumnya yang mana diselesaikannya?', tabs: [
        ['1950', 'Turing mencadangkan permainan tiruan.\nSoalan kabur “bolehkah mesin berfikir” digantikan dengan soalan yang boleh diuji: “bolehkah orang membezakannya?”'],
        ['1956', 'Bengkel Dartmouth.\nPara penyelidik berkumpul buat kali pertama atas nama “kecerdasan buatan” dan yakin kemajuan akan pesat.'],
        ['1980s', 'Sistem pakar popular, kemudian merosot.\nPengalaman doktor dan jurutera ditulis menjadi ribuan peraturan. Masalahnya: peraturan bercanggah, dan situasi yang tidak ditulis tidak dapat ditangani.'],
        ['1997', 'Deep Blue menewaskan Kasparov.\nDi papan catur dengan peraturan tertutup, carian besar-besaran boleh mengatasi manusia. Masalahnya: beri tugas lain, ia tidak tahu apa-apa.'],
        ['2012', 'AlexNet menang.\nCiri seperti “telinga” atau “roda” tidak perlu direka manusia. Rangkaian mempelajarinya sendiri daripada gambar.'],
        ['2017', 'Transformer muncul.\nIa melihat semua perkataan dalam ayat serentak, dan latihan boleh dibuat selari secara besar-besaran. Ini membuka jalan untuk model bahasa besar.'],
        ['2022', 'ChatGPT dilancarkan.\nTeknologi serupa sudah ada sebelumnya. Kuncinya ialah latihan supaya “faham arahan dan boleh berbual”, jadi orang biasa boleh menggunakannya terus buat kali pertama.'],
        ['Sejak 2024', 'Model penaakulan dan ejen.\nModel mengambil masa untuk berfikir sebelum menjawab, dan boleh memanggil alat untuk menyelesaikan tugas berbilang langkah.'] ] },
      terms: [['Ujian Turing', 'Jika manusia dalam perbualan tidak dapat membezakan mesin dengan orang, mesin itu dianggap lulus.'], ['Sistem pakar', 'AI awal yang menulis pengetahuan pakar sebagai banyak peraturan “jika… maka…”.'], ['Musim sejuk AI', 'Tempoh apabila harapan musnah, dan dana serta minat merosot teruk.'], ['AlexNet', 'Rangkaian dalam yang menang besar dalam pertandingan pengecaman imej 2012, sering dianggap permulaan ledakan pembelajaran mendalam.']],
      q: [
        O('Susun peristiwa ini mengikut masa', ['Turing mencadangkan permainan tiruan', 'Bengkel Dartmouth menamakan “kecerdasan buatan”', 'Deep Blue menewaskan juara catur dunia', 'AlexNet memenangi pertandingan pengecaman imej', 'Kertas Transformer diterbitkan', 'ChatGPT dilancarkan'], '1950, 1956, 1997, 2012, 2017, 2022.'),
        S('Rangkaian neural sudah lama dicadangkan. Mengapa ia hanya meletup sekitar 2012?', ['Hanya ketika itu data dan kuasa GPU mencukupi', 'Matematik rangkaian neural hanya dibuktikan betul pada 2012', 'Sebelum itu tiada penyelidik terfikir untuk menggunakan banyak lapisan', 'Komputer pertama yang boleh menjalankan program hanya wujud pada 2012'], 'Hasilnya muncul apabila idea, data dan kuasa pengkomputeran semuanya lengkap.'),
        S('Apakah punca utama kemerosotan sistem pakar?', ['Peraturan makin banyak, sukar diurus, dan tidak dapat menangani situasi yang tidak ditulis', 'Ia memerlukan terlalu banyak data latihan yang tidak wujud di internet ketika itu', 'Jawapannya rawak dan berbeza setiap kali, jadi tiada siapa berani menggunakannya', 'Ia hanya boleh memproses gambar, bukan teks dan nombor'], 'Had peraturan buatan manusia itulah yang mahu dipecahkan oleh pembelajaran mesin.')
      ]
    },
    {
      t: 'Hubungan konsep', hook: 'AI, pembelajaran mesin, pembelajaran mendalam, AI generatif, model besar: berita sering mencampuradukkannya. Sebenarnya ia bulatan di dalam bulatan.',
      body: R`
## Dari luar ke dalam
- **Kecerdasan buatan**: bulatan terbesar. Termasuk program catur dengan peraturan manusia, dan juga model yang boleh berbual.
- **Pembelajaran mesin**: cabang AI yang “mempelajari pola daripada data”.
- **Pembelajaran mendalam**: pembelajaran mesin yang menggunakan **rangkaian neural berbilang lapisan**.
- **AI generatif**: model yang menghasilkan kandungan baharu (teks, gambar, bunyi, video, kod). Hampir semua model generatif utama hari ini ialah pembelajaran mendalam.
- **Model bahasa besar (LLM)**: model pembelajaran mendalam yang besar untuk memproses dan menjana teks, jenis AI generatif yang paling biasa.

> Seperti “kenderaan ⊃ kereta ⊃ kereta elektrik”. “Kereta elektrik ialah kenderaan” itu betul, tetapi “kenderaan ialah kereta elektrik” itu salah.

## Diskriminatif dan generatif
Model **diskriminatif** membuat penilaian: adakah e-mel ini spam? Adakah imbasan ini bermasalah? Outputnya biasanya satu kategori atau satu nombor. Model **generatif** mencipta: menulis e-mel, melukis gambar.
Kedua-duanya penting. Banyak AI yang menjana wang untuk syarikat ialah jenis diskriminatif, seperti kawalan risiko, cadangan, pemeriksaan kualiti dan ramalan jualan.

## Beberapa istilah biasa lagi
- **AGI (kecerdasan buatan am)**: AI bayangan yang mencapai tahap manusia dalam pelbagai tugas. Tiada takrif yang dipersetujui, dan tiada tarikh yang dipersetujui.
- **Model asas**: model besar serba guna yang dilatih dengan data besar-besaran dan boleh dipakai untuk banyak tugas.
- **Ejen (agent)**: sistem yang menentukan langkahnya sendiri, memanggil alat dan menyiapkan kerja, biasanya berteraskan model bahasa besar.
!! Jangan pilih penyelesaian kerana istilah yang popular. Untuk meramal jualan minggu depan, model tradisional sebesar beberapa puluh KB selalunya lebih tepat, laju dan murah daripada model bahasa besar.`,
      lab: { k: 'sorter', title: 'Letakkan dalam bulatan paling dalam', ask: 'Letakkan setiap contoh dalam bulatan terkecil yang sesuai.', bins: ['AI dengan peraturan manusia', 'Pembelajaran mesin (bukan mendalam)', 'Pembelajaran mendalam (membuat penilaian)', 'AI generatif'], items: [['Sistem soal jawab perubatan yang setiap peraturannya ditulis manusia', 0, 'Semua peraturan ditulis manusia. Ia AI, tetapi bukan pembelajaran mesin.'], ['Pokok keputusan yang meramal sama ada pelanggan akan berhenti melanggan', 1, 'Belajar daripada data, tetapi tidak menggunakan rangkaian neural.'], ['Rangkaian berbilang lapisan yang menentukan sama ada gambar mengandungi kucing', 2, 'Menggunakan pembelajaran mendalam, dan outputnya satu penilaian.'], ['Melukis poster daripada penerangan teks', 3, 'Menghasilkan gambar baharu.'], ['Program tic-tac-toe yang mengikut strategi tetap', 0, 'Strateginya ditulis manusia.'], ['Model bahasa besar menulis sajak', 3, 'Menghasilkan teks baharu.'], ['Menganggar harga rumah dengan regresi linear', 1, 'Kaedah pembelajaran mesin yang klasik.'], ['Membuka kunci telefon dengan wajah', 2, 'Biasanya rangkaian dalam mengeluarkan ciri wajah, kemudian menentukan sama ada itu anda.']] },
      terms: [['Pembelajaran mendalam', 'Pembelajaran mesin yang menggunakan rangkaian neural berbilang lapisan.'], ['AI generatif', 'AI yang boleh menghasilkan teks, gambar, bunyi, video atau kod baharu.'], ['Model diskriminatif', 'Model yang mengelaskan atau meramal sesuatu tentang input.'], ['Model bahasa besar (LLM)', 'Rangkaian neural besar yang dilatih dengan teks besar-besaran serta boleh memahami dan menjana bahasa.'], ['Model asas', 'Model besar serba guna yang boleh disesuaikan untuk banyak tugas.'], ['AGI', 'AI bayangan dengan kebolehan setaraf manusia dalam semua perkara. Belum ada takrif yang seragam.']],
      q: [
        O('Susun daripada skop paling luas kepada paling sempit', ['Kecerdasan buatan', 'Pembelajaran mesin', 'Pembelajaran mendalam', 'Model bahasa besar'], 'Satu di dalam yang lain, makin ke dalam makin khusus.'),
        S('Bank menentukan sama ada satu transaksi kad ialah penipuan. Ini jenis apa?', ['Diskriminatif: mengeluarkan satu penilaian', 'Generatif: mencipta kandungan baharu', 'Bukan kedua-duanya, AI tidak boleh digunakan untuk ini', 'AGI'], 'Outputnya “ya” atau “tidak”, bersama satu kebarangkalian.'),
        S('Pernyataan manakah tentang AI generatif yang betul?', ['Ia sebahagian daripada AI, dan banyak AI yang berguna bukan generatif', 'Ia sudah menggantikan semua jenis AI lain seperti cadangan, ramalan dan pengecaman', 'Ia tidak perlu data latihan kerana semua kandungan diciptanya sendiri', 'Ia hanya boleh menjana teks, gambar dan bunyi perlu teknologi lain'], 'Cadangan, kawalan risiko, ramalan dan pemeriksaan kualiti kebanyakannya diskriminatif.')
      ]
    },
    {
      t: 'Kekuatan dan had', hook: 'Langkah pertama menggunakan AI dengan baik ialah tahu apa yang boleh diserahkan kepadanya dan apa yang mesti diawasi.',
      body: R`
## Apa yang ia mahir
- Mencari pola daripada banyak contoh: mengecam gambar, menyalin pertuturan, terjemahan, cadangan, mengesan keganjilan.
- Memproses bahasa: meringkaskan, menulis semula, mengelaskan, menjawab soalan, draf awal kod.
- Mengulang penilaian yang sama tanpa jemu.

## Apa yang ia tidak mahir
- **Menjamin fakta betul**. Model bahasa menyambung kandungan yang “nampak munasabah”. Ia boleh lancar tetapi salah. Ini dipanggil **halusinasi**.
- **Mengetahui perkara selepas latihan**. Model ada tarikh akhir pengetahuan, kecuali anda memberinya bahan atau membenarkannya ke internet.
- **Memberi jawapan yang sama setiap kali**. Tanya soalan sama dua kali, ayatnya mungkin berbeza.
- **Memikul tanggungjawab**. Jika berlaku kesilapan, orang dan organisasi yang menggunakannya bertanggungjawab.

## Rangka keputusan yang praktikal
Bagi setiap tugas, tanya tiga soalan:
1. **Apa akibatnya jika salah?** Draf iklan yang silap boleh dibetulkan. Dos ubat yang silap boleh membunuh.
2. **Bolehkah disemak dengan cepat?** Kod boleh diuji, terjemahan boleh dibaca oleh orang yang faham. Perkara yang tidak boleh disemak paling berbahaya.
3. **Adakah cara lebih mudah?** Jika satu formula sudah cukup, jangan guna model.

| Kos kesilapan | Mudah disemak | Sukar disemak |
| Rendah | Guna dengan bebas | Boleh guna, semak secara rawak |
| Tinggi | Guna, tetapi mesti disemak manusia | Jangan biar AI memutuskan sendiri |

> Anggap AI sebagai pelatih yang banyak membaca dan sangat pantas, tetapi kadangkala berkata salah dengan muka serius. Anda memberinya kerja, dan anda juga menyemak hasilnya.
!! Nada yakin tidak bermakna kandungannya betul. Betapa pasti bunyi model dan sama ada ia betul tidak semestinya berkaitan.`,
      lab: { k: 'sorter', title: 'Bagaimana AI patut membantu', ask: 'Berdasarkan “kos kesilapan” dan “kesukaran menyemak”, pilih satu cara penggunaan bagi setiap tugas.', bins: ['Guna dengan bebas', 'Guna, tetapi mesti disemak manusia', 'Jangan biar AI memutuskan sendiri', 'Tidak perlu AI'], items: [['Fikirkan sepuluh permainan untuk parti kawan-kawan', 0, 'Tiada kerugian jika salah. Kalau tidak seronok, tukar sahaja.'], ['Merangka kontrak yang akan ditandatangani', 1, 'Draf menjimatkan masa, tetapi setiap fasal mesti dibaca oleh orang yang faham undang-undang.'], ['Menentukan sama ada pesakit patut dibedah', 2, 'Kosnya sangat tinggi. AI hanya boleh menjadi rujukan; keputusan terletak pada doktor dan pesakit.'], ['Menjumlahkan 200 nombor', 3, 'Kalkulator atau hamparan lebih laju dan tepat.'], ['Meringkaskan rakaman mesyuarat dalaman', 0, 'Guna sahaja dahulu. Untuk keputusan penting, dengar semula rakaman asal.'], ['Menjana kod pembayaran yang akan dilancarkan', 1, 'Mesti diuji dan disemak.'], ['Menolak permohonan pinjaman secara automatik', 2, 'Ini menjejaskan hak orang lain. Manusia mesti boleh campur tangan, menerangkan dan menerima rayuan.']] },
      terms: [['Halusinasi', 'Model menjana kandungan yang lancar tetapi tidak benar.'], ['Tarikh akhir pengetahuan', 'Titik masa tamatnya data latihan. Model sendiri tidak tahu apa yang berlaku selepasnya.'], ['Manusia dalam gelung', 'Manusia menyemak atau meluluskan pada bahagian penting, dalam bahasa Inggeris human-in-the-loop.']],
      q: [
        S('Model bahasa memberi satu peruntukan undang-undang yang anda tidak pernah dengar, lengkap dengan nombornya. Apa tindakan terbaik?', ['Semak teks asal di sumber rasmi', 'Ada nombor, jadi pasti benar', 'Tanya sekali lagi, percaya jika kedua-duanya sama', 'Terus masukkan ke dalam kontrak'], 'Model boleh mereka undang-undang palsu dengan format sempurna. Mengulangnya bukan bermakna mengesahkannya.'),
        S('Mengapa model mungkin memberi dua jawapan berbeza bagi soalan yang sama?', ['Penjanaan biasanya melibatkan pensampelan rawak', 'Ia melatih semula dirinya dengan soalan anda di antara dua percubaan itu', 'Ia ingat pernah menjawab, jadi sengaja mengubah ayat', 'Apabila pelayan sibuk, ia melangkau sebahagian pengiraan'], 'Model memberi taburan kebarangkalian, kemudian mencabut daripadanya. Bab 4 menerangkannya dengan terperinci.'),
        M('Bilakah manusia patut menyemak hasilnya?', ['Kesilapan membawa kos tinggi', 'Menjejaskan hak orang lain', 'Akan diterbitkan secara rasmi'], ['Mencari idea untuk percutian sendiri'], 'Lebih tinggi kos dan lebih luas kesannya, lebih penting semakan itu.')
      ]
    },
    {
      t: 'Matematik asas', hook: 'Anda tidak perlu pandai menyelesaikan soalan. Cukup faham empat gerak hati: vektor, matriks, kebarangkalian dan terbitan. Setiap tahap selepas ini menggunakannya.',
      body: R`
## Vektor: sebaris nombor
Mesin hanya kenal nombor, jadi semuanya perlu ditukar menjadi nombor dahulu. Sebuah rumah boleh ditulis sebagai ‹[luas 89, bilik 3, tingkat 12]›. Itulah **vektor**. Bayangkan ia sebagai satu titik dalam ruang, atau satu anak panah. Maka “adakah dua benda ini serupa” menjadi “adakah dua anak panah ini menghala ke arah yang sama”.
**Hasil darab titik** mendarab dua vektor kedudukan demi kedudukan, kemudian menjumlahkannya. Lebih sama arahnya, lebih besar nilainya. Buang kesan panjang, dan kita dapat **keserupaan kosinus**, daripada -1 (bertentangan) hingga 1 (sama arah). Carian, cadangan dan attention dalam model besar semuanya berasaskan ini.

## Matriks: banyak nombor sekali gus
**Matriks** ialah jadual nombor. Mendarab matriks dengan vektor bermaksud mengubah vektor itu: memutar, meregang atau mencampur. Satu lapisan rangkaian neural pada dasarnya ialah satu pendaraban matriks. GPU penting kerana ia boleh melakukan pendaraban dan penambahan besar-besaran serentak.

## Kebarangkalian: memberi markah kepada ketidakpastian
Model jarang berkata “pasti”. Ia berkata “92% kucing”. Pada setiap langkah, model bahasa memberi kebarangkalian kepada semua calon perkataan.
**Kebarangkalian bersyarat** bertanya: jika A sudah diketahui, berapa besar kemungkinan B? Selepas “Cuaca hari ini sangat”, perkataan “baik” jauh lebih mungkin daripada “meja”.

## Terbitan: arah mana menjadikannya lebih baik
**Terbitan** memberitahu anda: jika satu tombol dipulas sedikit, hasilnya naik atau turun, dan sebanyak mana. Jika tombolnya banyak, susun terbitan setiap tombol dalam satu baris, itulah **gradien**. Melatih model bermaksud melihat gradien berulang kali, dan memulas setiap tombol sedikit ke arah yang mengecilkan ralat.
> Turun bukit dengan mata tertutup: rasa dengan kaki sebelah mana lebih rendah, ambil satu langkah kecil ke situ, kemudian rasa lagi.

Dengan empat perkara ini, anda sudah boleh memahami semua tahap seterusnya.`,
      lab: { k: 'vec', title: 'Seret anak panah, lihat keserupaannya', ask: 'Seret hujung kedua-dua anak panah. Perhatikan: jika hanya panjang berubah, keserupaan kosinus tetap sama.' },
      terms: [['Vektor', 'Sebaris nombor yang tersusun, boleh dilihat sebagai titik atau anak panah dalam ruang.'], ['Matriks', 'Jadual nombor. Mendarabnya dengan vektor menghasilkan satu perubahan.'], ['Hasil darab titik', 'Darab dua vektor kedudukan demi kedudukan dan jumlahkan. Ia mengukur sama ada arahnya sama.'], ['Keserupaan kosinus', 'Tahap keserupaan arah tanpa mengira panjang, dari -1 hingga 1.'], ['Gradien', 'Terbitan semua parameter yang disusun bersama. Ia menunjuk arah ralat naik paling cepat.']],
      q: [
        S('Keserupaan kosinus dua vektor hampir 1. Apa maksudnya?', ['Arahnya hampir sama', 'Panjangnya mesti sama', 'Kedua-duanya serenjang', 'Salah satunya vektor sifar'], 'Jika serenjang nilainya 0, jika bertentangan -1. Panjang tidak menjejaskan keserupaan kosinus.'),
        S('Kira hasil darab titik vektor ‹[1, 2, 3]› dan ‹[2, 0, 1]›', ['5', '6', '9', '3'], '1×2 + 2×0 + 3×1 = 5.'),
        S('Semasa latihan, apa yang diberitahu oleh gradien?', ['Bagaimana ralat berubah jika setiap parameter digerakkan ke satu arah', 'Berapa banyak data latihan yang salah dan perlu dilabel semula', 'Ketepatan tertinggi yang akhirnya boleh dicapai model', 'Berapa epoch lagi sebelum latihan tamat'], 'Gerakkan parameter melawan arah gradien, dan ralat akan menurun.')
      ]
    }
  ]
}, 'ms', 1);
