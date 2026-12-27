addWorld({
  name: 'Bab 4: Model Bahasa Besar', sub: 'Buka chatbot dan lihat cara ia berfungsi',
  boss: {
    name: 'Halusinasi', say: '“Saya bercakap begitu lancar. Takkanlah saya mereka-reka?”', win: 'Anda kini boleh menerangkan perjalanan penuh model bahasa besar, daripada latihan hingga jawapan. Bab seterusnya mengajar cara bercakap dengannya.',
    qs: [
      S('Mengapa model bahasa besar kadangkala “berkata karut dengan muka serius”?', ['Matlamatnya menyambung kandungan yang berkemungkinan tinggi, tanpa semakan fakta terbina dalam', 'Ia tahu jawapan betul, tetapi sengaja menambah kesilapan supaya perbualan lebih menarik', 'Parameternya semakin haus apabila digunakan, jadi lama-lama ia tersalah ingat', 'Ia mencari di internet setiap kali, dan banyak kandungan di internet salah'], 'Lancar dan benar ialah dua perkara berbeza. Apabila perlukan fakta, beri bahan, minta ia menyatakan sumber, kemudian semak.'),
      O('Susun proses menghasilkan model perbualan', ['Kumpul dan bersihkan teks yang sangat banyak', 'Pralatihan: belajar meramal token seterusnya', 'Instruction tuning: belajar menjawab seperti diminta', 'Penjajaran keutamaan: belajar jawapan yang lebih disukai manusia', 'Ujian keselamatan dan penilaian', 'Pelancaran'], 'Butirannya berbeza antara pasukan, tetapi jalan utamanya lebih kurang begini.'),
      S('Model ada 70 bilion parameter. Dengan pengkuantuman 4 bit, berapa memori diperlukan untuk pemberat sahaja?', ['Kira-kira 35 GB', 'Kira-kira 280 GB', 'Kira-kira 4 GB', 'Kira-kira 700 GB'], '70 bilion × 0.5 bait = 35 bilion bait, kira-kira 35 GB. Untuk menjalankannya perlu juga ruang bagi cache KV dan lain-lain.')
    ]
  },
  levels: [
    {
      t: 'Token: bata teks', hook: 'Model tidak pernah melihat “huruf”. Ia melihat sebaris nombor ID. Langkah ini menentukan bil anda dan menjelaskan beberapa tabiat pelik.',
      body: R`
## Daripada teks kepada nombor
Model hanya boleh memproses nombor, jadi **tokenizer** memotong teks menjadi kepingan kecil dahulu. Setiap kepingan dipanggil **token**, kemudian ditukar kepada nombor ID mengikut jadual kosa kata.
~~~
"Saya suka pembelajaran mesin"  →  ["Saya", " suka", " pembelajaran", " mesin"]  →  [5021, 2830, 7714, 3926]
~~~
Cara potong dan nombor di atas hanya contoh. Setiap keluarga model ada kosa katanya sendiri.

## Mengapa tidak dipotong mengikut huruf atau perkataan
- Mengikut huruf: kosa kata kecil, tetapi ayat menjadi sangat panjang.
- Mengikut perkataan penuh: kosa kata terlalu besar, dan perkataan baharu membuatnya buntu.
- Jalan tengahnya ialah **subkata**: perkataan biasa kekal utuh, yang jarang dipecahkan. Contohnya ‹unbelievable› boleh menjadi ‹un› + ‹believ› + ‹able›.

Algoritma paling biasa ialah **BPE (byte pair encoding)**: mula-mula setiap aksara ialah satu kepingan, kemudian **dua kepingan yang paling kerap muncul bersama** digabungkan berulang kali sehingga kosa kata cukup besar.

## Token dan dompet anda
- Kebanyakan perkhidmatan **mengenakan bayaran mengikut token**. Input dan output dikira berasingan, dan output biasanya lebih mahal.
- Panjang teks yang boleh dibaca model sekali gus juga dikira dalam token.
- Anggaran kasar: dalam bahasa Inggeris, 1 token lebih kurang 4 huruf. Bahasa lain, termasuk bahasa Melayu, sering memerlukan lebih banyak token bagi maksud yang sama, bergantung pada tokenizer. Untuk kiraan tepat, guna alat kiraan rasmi.

## Tabiat pelik yang dijelaskannya
- Tidak dapat mengira berapa r dalam ‹strawberry›: ia melihat beberapa bata, bukan huruf satu demi satu.
- Salah menjumlahkan nombor panjang: nombor itu dipotong menjadi bahagian yang tidak sekata.
- Maksud yang sama dalam bahasa lain mungkin berbeza kosnya.
> Seolah-olah anda hanya kenal kad bergambar “epal”. Apabila ditanya berapa huruf dalam perkataan itu, anda perlu ingat ejaannya dahulu.`,
      lab: { k: 'bpe', title: 'Bina tokenizer sendiri', ask: 'Ini algoritma BPE yang sebenar, dilatih serta-merta pada teks yang anda taip. Seret bilangan gabungan dan lihat kombinasi biasa melekat menjadi satu.' },
      more: 'Projek 4: model bahasa mini',
      terms: [['Token', 'Unit terkecil teks yang diproses model. Ia boleh jadi satu perkataan, sebahagian perkataan atau satu huruf.'], ['Tokenizer', 'Alat yang memotong teks menjadi token dan menukarnya kepada nombor ID.'], ['Kosa kata', 'Jadual yang memadankan setiap token dengan nombor ID.'], ['BPE', 'Algoritma yang membina kosa kata dengan menggabungkan kepingan berjiran yang paling kerap, berulang kali.']],
      q: [
        S('Mengapa model sering salah mengira bilangan sesuatu huruf dalam perkataan?', ['Ia melihat token, bukan huruf satu demi satu', 'Bahan bahasa Inggeris yang dipelajarinya terlalu sedikit, banyak perkataan belum dilihat', 'Suhu ditetapkan terlalu rendah, jadi jawapannya tidak fleksibel', 'Tetingkap konteks terlalu pendek untuk memuatkan seluruh perkataan'], 'Minta ia mengeja huruf satu demi satu dahulu, atau mengira dengan kod. Itu jauh lebih boleh dipercayai.'),
        O('Susun langkah BPE', ['Pecahkan teks menjadi aksara tunggal', 'Kira kekerapan dua kepingan berjiran', 'Gabungkan pasangan yang paling kerap', 'Ulang sehingga kosa kata cukup besar'], 'Inilah proses yang anda lihat apabila menyeret peluncur dalam makmal.'),
        S('Apakah cara paling boleh dipercayai untuk menganggar kos panggilan?', ['Guna alat kiraan token rasmi', 'Darab bilangan perkataan dengan 4, tepat untuk semua bahasa', 'Lihat saiz fail, 1 KB ialah 1 token', 'Jalankan sebulan dahulu, kemudian lihat bil'], 'Tokenizer setiap model berbeza, jadi bilangan perkataan hanya memberi anggaran kasar.')
      ]
    },
    {
      t: 'Embedding', hook: 'Nombor ID tiada makna sendiri. Beri setiap token satu koordinat, dan yang maksudnya serupa tinggal berdekatan.',
      body: R`
## Embedding perkataan
Nombor 88 dan 89 bersebelahan, tetapi tidak bermakna maksudnya serupa. Jadi model memberi setiap token satu vektor yang sangat panjang, biasanya ratusan hingga ribuan nombor. Inilah **embedding**. Nombornya diperoleh melalui latihan: perkataan yang kerap muncul dalam konteks serupa perlahan-lahan menjadi dekat.
> Seperti peta bandar: buah-buahan tinggal di satu kawasan, haiwan di satu kawasan, nama bandar di kawasan lain. “Kucing” dan “anjing” berjiran, jauh dari “kalkulus”.

## Arah juga ada makna
Contoh klasik:
~~~
raja - lelaki + perempuan ≈ permaisuri
Paris - Perancis + Jepun ≈ Tokyo
~~~
Pola ini terkenal dalam vektor perkataan awal. Ia hanya anggaran dan tidak sentiasa benar.

## Satu perkataan, maksud berbeza
Dalam “buku itu di atas meja” dan “buku jarinya sakit”, perkataan “buku” membawa maksud berbeza. word2vec yang awal memberi setiap perkataan satu vektor tetap, jadi tidak dapat membezakannya. Vektor dalam model bahasa besar berubah mengikut konteks. Selepas diproses lapisan demi lapisan, dua “buku” itu sampai ke tempat yang berbeza.

## Ayat dan dokumen juga boleh menjadi vektor
**Model embedding** khas boleh menukar seluruh petikan menjadi satu vektor. Maka:
- **Carian semantik**: tanya “macam mana nak dapat duit balik” dan jumpa artikel “Proses bayaran balik”, walaupun hampir tiada perkataan yang sama.
- **Cadangan, membuang pendua, pengelompokan**: bandingkan sahaja jarak vektor.
- **RAG**: watak utama bab 6, yang menggunakannya untuk mencari bahan.

## Maklumat kedudukan
Attention sendiri tidak mengenal urutan, jadi model perlu diberitahu kedudukan setiap token. Ini dipanggil **pengekodan kedudukan**. Yang biasa sekarang ialah **rotary position embedding (RoPE)**.
!! Vektor daripada model embedding yang berbeza tidak boleh dibandingkan. Jika model ditukar, vektor semua dokumen mesti dikira semula.`,
      lab: { k: 'embed', title: 'Peta perkataan', ask: 'Klik satu perkataan dan lihat siapa paling dekat. Kemudian cuba “aritmetik vektor”. Koordinat ini disusun sendiri dalam dua dimensi sebagai contoh. Model sebenar ada ratusan hingga ribuan dimensi.' },
      terms: [['Embedding', 'Mewakili token, ayat atau gambar sebagai vektor, supaya maksud yang serupa berada berdekatan.'], ['Carian semantik', 'Mencari mengikut maksud, bukan padanan perkataan yang tepat.'], ['Vektor kontekstual', 'Perkataan yang sama mempunyai vektor berbeza dalam ayat berbeza.'], ['Pengekodan kedudukan', 'Maklumat yang memberitahu model kedudukan setiap token dalam urutan.']],
      q: [
        S('Pengguna mencari “komputer saya lembap, apa patut dibuat”, dan sistem menemui “Cara meningkatkan prestasi”. Apa yang membolehkannya?', ['Vektor semantiknya berdekatan', 'Kedua-duanya mengandungi kata kunci yang sama sebiji', 'Cadangan rawak', 'Saiz failnya sama'], 'Perkataannya hampir tidak bertindih, tetapi maksudnya dekat.'),
        S('Anda menukar model embedding dalam stor vektor daripada A kepada B. Apa perlu dibuat?', ['Kira semula vektor semua dokumen dengan B', 'Tiada apa-apa, vektor boleh dikongsi antara semua model', 'Cukup kira vektor bagi dokumen baharu selepas ini', 'Skalakan vektor lama kepada panjang yang sama, kemudian campurkan'], 'Sistem koordinat dua model itu berbeza, jadi membandingkannya tiada makna.'),
        S('Dari mana datangnya nilai dalam vektor perkataan?', ['Dipelajari semasa latihan', 'Diisi satu demi satu oleh ahli bahasa', 'Dikira daripada bilangan huruf', 'Dijana secara rawak dan tidak berubah lagi'], 'Perkataan dalam konteks serupa akan dilatih ke kedudukan yang berdekatan.')
      ]
    },
    {
      t: 'Dalam Transformer', hook: 'Apabila membaca “ia”, anda secara semula jadi melihat ke belakang untuk mencari apa yang dirujuk. Itulah kerja attention.',
      body: R`
## Self-attention: setiap perkataan bertanya kepada yang lain
Setiap token menyediakan tiga perkara:
- **Query (pertanyaan)**: apa yang saya cari?
- **Key (kunci)**: siapa saya, dan bagaimana saya boleh ditemui?
- **Value (kandungan)**: selepas menemui saya, maklumat apa yang boleh diambil?

Hasil darab titik antara Query sendiri dengan Key semua token memberi tahap perkaitan. Softmax menukarnya kepada pemberat yang berjumlah 1, kemudian semua Value dicampur mengikut pemberat itu.
~~~
Attention(Q, K, V) = softmax(Q · Kᵀ / √d) · V
~~~
Pembahagian dengan √d mengelakkan hasil darab titik menjadi terlalu besar. Jika tidak, Softmax terlalu ekstrem dan model sukar belajar.
> Di perpustakaan, anda mahu mencari tentang “syarikat Apple” (Query). Anda melihat label pada tulang buku (Key), membaca lebih lama buku yang lebih berkaitan, dan akhirnya menggabungkan isinya (Value) menjadi nota.

## Multi-head: melihat dari beberapa sudut serentak
Dalam **multi-head attention**, beberapa set QKV bekerja selari. Ada yang memerhati tatabahasa, ada yang memerhati rujukan, ada yang memerhati perkataan berjiran. Akhirnya hasilnya disambung.

## Causal mask: tidak boleh mengintai
Semasa menjana teks, satu perkataan hanya boleh melihat perkataan sebelumnya. Yang selepasnya ditutup. Jika tidak, model terus nampak jawapan semasa latihan.

## Satu lapisan Transformer
1. Multi-head self-attention: perkataan bertukar maklumat.
2. Sambungan baki dan normalisasi.
3. **Rangkaian feed-forward**: setiap kedudukan memproses sendiri. Banyak pengetahuan dipercayai disimpan di sini.
4. Sekali lagi sambungan baki dan normalisasi.

Sesetengah pelaksanaan meletakkan normalisasi sebelum setiap sublapisan. Susun puluhan hingga lebih seratus lapisan seperti ini, tambah lapisan output yang memberi markah kepada setiap token dalam kosa kata, dan itulah rangka model bahasa besar.

## Tiga jenis

| Jenis | Ciri | Contoh |
| Pengekod sahaja | Melihat seluruh teks dua hala, mahir memahami | BERT |
| Penyahkod sahaja | Hanya melihat teks sebelumnya, mahir menjana | GPT, Claude, Llama, Qwen, DeepSeek |
| Pengekod dan penyahkod | Baca dahulu baru tulis, sesuai untuk terjemahan | T5, Transformer asal |`,
      lab: { k: 'attn', title: 'Klik satu perkataan, lihat siapa yang dilihatnya', ask: 'Lebih pekat warnanya, lebih besar pemberatnya. Bandingkan “ia” dalam dua ayat: perkataan terakhir ditukar, dan rujukan “ia” juga berubah (pemberat hanya contoh).' },
      terms: [['Transformer', 'Struktur rangkaian yang berteraskan self-attention, asas model bahasa besar.'], ['Self-attention', 'Mekanisme yang membolehkan setiap kedudukan mengumpul maklumat daripada kedudukan lain mengikut tahap perkaitan.'], ['Query, Key, Value', 'Pertanyaan, label padanan dan kandungan dalam attention.'], ['Multi-head attention', 'Beberapa set attention berjalan selari untuk mencari hubungan dari sudut berbeza.'], ['Causal mask', 'Menutup perkataan selepasnya semasa menjana, supaya hanya teks sebelumnya boleh dilihat.'], ['Rangkaian feed-forward', 'Bahagian lapisan Transformer yang memproses setiap kedudukan secara berasingan.']],
      q: [
        S('Dalam attention, apa yang menentukan “siapa dilihat lebih banyak”?', ['Tahap padanan antara Query dan Key', 'Jarak dua perkataan dalam ayat, makin dekat makin besar pemberatnya', 'Panjang vektor Value, makin panjang makin besar pemberatnya', 'Kekerapan perkataan itu dalam data latihan'], 'Hasil darab titik Q dan K melalui Softmax menjadi pemberat.'),
        S('Mengapa causal mask digunakan semasa melatih model generatif?', ['Mengelakkan model mengintai jawapan selepasnya', 'Mengurangkan separuh pengiraan supaya kos latihan juga separuh', 'Menutup maklumat peribadi dalam ayat untuk melindungi privasi', 'Mengelakkan model mengingati kandungan yang terlalu lama'], 'Semasa meramal perkataan ke-5, hanya 4 perkataan pertama boleh digunakan.'),
        S('Apakah kelebihan utama Transformer berbanding RNN?', ['Memproses seluruh jujukan secara selari dan menghubungkan perkataan yang jauh secara terus', 'Tidak perlu maklumat kedudukan, ia tahu urutan perkataan dengan sendirinya', 'Pengiraan tidak bertambah dengan panjang ayat, jadi semua artikel sama laju', 'Parameternya lebih sedikit, dan mudah dilatih di telefon'], 'Harganya: pengiraan attention biasa bertambah mengikut kuasa dua panjang.')
      ]
    },
    {
      t: 'Satu token setiap kali', hook: 'Sepanjang mana pun jawapan, ia diteka satu token demi satu token. Anda boleh melaras keberaniannya.',
      body: R`
## Penjanaan autoregresif
1. Baca semua teks setakat ini.
2. Beri setiap token dalam kosa kata satu kebarangkalian.
3. Pilih satu mengikut peraturan tertentu.
4. Sambungkannya di hujung dan kembali ke langkah 1, sehingga penanda “tamat” dipilih atau had panjang dicapai.

Sebab itu jawapan muncul secara **penstriman**, dan sebab itu juga ia tidak boleh kembali mengubah perkataan yang sudah ditulis.

## Cara memilih token seterusnya
- **Greedy**: sentiasa pilih yang paling tinggi kebarangkaliannya. Stabil, tetapi mudah berulang dan kaku.
- **Suhu (temperature)**: melaras jurang antara kebarangkalian. Hampir 0, ia hampir sentiasa memilih yang pertama. Makin tinggi, makin sekata dan makin mengejutkan.
- **Top-k**: cabut daripada k teratas sahaja.
- **Top-p (nucleus sampling)**: jumlahkan dari yang tertinggi sehingga mencapai p (contohnya 0.9), dan cabut hanya daripada kumpulan itu. Bilangan calon berubah secara automatik.

> Suhu rendah seperti menghafal skema jawapan. Suhu tinggi seperti berimprovisasi dengan bebas.

## Cara menetapkannya
- Mengeluarkan maklumat, mengelaskan, menulis kod: suhu rendah.
- Sumbang saran, menulis cerita: tinggi sedikit.
- Suhu 0 pun **tidak menjamin** hasil yang sama setiap kali, kerana pengiraan selari pada perkakasan membawa perbezaan kecil.
!! Sesetengah model baharu tidak lagi menerima parameter seperti suhu dan top-p, sebaliknya menawarkan pilihan seperti “tahap pemikiran”. Baca dokumen terkini model anda sebelum menulis kod.

## Pembelajaran dalam konteks
Parameter model tidak berubah, tetapi ia boleh terus belajar daripada beberapa contoh yang anda beri. Ini dipanggil **pembelajaran dalam konteks**. Ia asas kejuruteraan prompt, yang dibincangkan dalam bab 5.`,
      lab: { k: 'sample', title: 'Laras suhu, cabut satu perkataan', ask: 'Ayatnya ialah “Cuaca hari ini sungguh”. Seret suhu dan Top-p untuk melihat kebarangkalian berubah, kemudian cabut 20 kali.' },
      terms: [['Autoregresif', 'Menjana satu token setiap kali, kemudian menggunakannya sebagai input untuk menyambung.'], ['Suhu', 'Parameter yang mengawal tahap rawak output.'], ['Top-p', 'Mencabut hanya daripada calon yang jumlah kebarangkaliannya mencapai p.'], ['Output penstriman', 'Dihantar sambil dijana, jadi pengguna tidak perlu menunggu semuanya siap.'], ['Pembelajaran dalam konteks', 'Mempelajari tugas daripada contoh dalam prompt sahaja, tanpa mengubah parameter.']],
      q: [
        S('Apa jadi pada output apabila suhu sangat rendah?', ['Lebih tertumpu, hampir sentiasa memilih perkataan paling berkemungkinan', 'Lebih tepat, kerana suhu rendah membuat model menyemak fakta', 'Lebih pendek, kerana suhu rendah mengurangkan panjang output', 'Lebih kreatif, kerana suhu rendah menyamakan peluang setiap perkataan'], 'Suhu tidak mengubah pengetahuan, hanya cara memilih.'),
        S('Apakah maksud Top-p = 0.9?', ['Jumlahkan dari yang tertinggi hingga 90%, dan cabut hanya daripada calon ini', 'Simpan hanya perkataan dengan kebarangkalian melebihi 90%', 'Setiap kali ada 90% peluang memilih perkataan paling berkemungkinan', 'Simpan 90% pertama kosa kata dan cabut daripadanya'], 'Ekor panjang yang berkebarangkalian rendah dipotong, jadi pilihan pelik berkurang.'),
        O('Susun proses menjana satu token', ['Baca semua teks setakat ini', 'Kira kebarangkalian setiap calon', 'Cabut satu mengikut peraturan', 'Sambung di hujung dan teruskan'], 'Gelung ini berulang ratusan hingga ribuan kali.')
      ]
    },
    {
      t: 'Bagaimana LLM dibina', hook: 'Membaca sebanyak mungkin, belajar mengikut arahan, kemudian belajar pertimbangan. Model perbualan melalui tiga relau.',
      body: R`
## Relau pertama: pralatihan
Dengan teks yang sangat banyak (laman web, buku, kod dan lain-lain), model membuat satu perkara: meramal token seterusnya. Bunyinya mudah, tetapi untuk meneka dengan tepat ia perlu menguasai tatabahasa, pengetahuan am, logik, malah sedikit penaakulan.
Langkah ini paling mahal, menggunakan ribuan hingga puluhan ribu cip selama berminggu-minggu hingga berbulan-bulan. Hasilnya dipanggil **model asas**, yang hanya tahu menyambung teks. Tanya “Apakah ibu negara Perancis?”, ia mungkin menyambung “Apakah ibu negara Jerman?”, kerana ia menyangka ini kertas ujian.

## Relau kedua: instruction tuning (SFT)
Tunjukkan banyak pasangan “arahan dan jawapan ideal”, dan ia belajar **menjawab**, bukan menyambung.

## Relau ketiga: penjajaran keutamaan
Jawapan yang baik bukan satu sahaja. Bagaimana ia tahu yang mana lebih disukai manusia?
- **RLHF**: manusia membandingkan dua jawapan dan memilih yang lebih baik. **Model ganjaran** dilatih daripadanya, kemudian pembelajaran pengukuhan membuat model mengejar markah tinggi.
- **DPO**: melangkau model ganjaran dan terus berlatih dengan pasangan “lebih baik” dan “kurang baik”. Lebih mudah.
- **RLAIF dan kaedah perlembagaan**: tulis satu set prinsip dan biar AI menilai mengikutnya, supaya kurang pelabelan manusia.

## Model penaakulan: fikir dahulu, baru jawab
**Model penaakulan**, yang popular sejak 2024, menulis proses berfikir sebelum menjawab. Ia dilatih dengan pembelajaran pengukuhan pada soalan yang **boleh disahkan betul salahnya** (matematik, kod), dan hanya jawapan betul diberi ganjaran. Hasilnya, ketepatan soalan sukar jelas meningkat. Harganya, lebih perlahan dan lebih mahal.
Menggunakan lebih banyak pengiraan semasa menjawab dipanggil **test-time compute**.

## Penyulingan: guru mengajar murid
Latih model kecil dengan output model besar, dan ia mempelajari sebahagian besar kebolehannya dengan kos jauh lebih rendah. Ini dipanggil **penyulingan pengetahuan**. Pastikan syarat perkhidmatan membenarkannya.
!! Penjajaran menjadikan model lebih membantu dan selamat, tetapi tidak menghapuskan halusinasi, dan boleh menjadikannya cenderung mengampu. Apabila anda silap, kadangkala ia bersetuju sahaja.`,
      lab: { k: 'tabs', title: 'Satu soalan, jawapan empat peringkat', ask: 'Soalan: “Sebatang bet dan sebiji bola berharga RM11. Bet itu RM10 lebih mahal daripada bola. Berapakah harga bola?” Jawapan ini contoh yang ditulis mengikut prestasi biasa setiap peringkat.', tabs: [
        ['Model asas', '“Sebuah buku nota dan sebatang pen berharga RM8. Buku nota RM6 lebih mahal daripada pen. Berapakah harga pen? Sebuah cawan dan…”\n\nIa menyambung kertas ujian, bukan menjawab anda.'],
        ['Selepas instruction tuning', '“Harga bola ialah RM1.”\n\nIa sudah pandai menjawab, tetapi mengikut gerak hati, dan salah.'],
        ['Selepas penjajaran keutamaan', '“Soalan yang menarik! Bola RM1 dan bet RM10. Mahu saya beri satu soalan lagi?”\n\nNadanya lebih mesra dan kemas, tetapi masih salah.'],
        ['Model penaakulan', '(Berfikir: andaikan bola x, maka bet x + 10. x + x + 10 = 11, jadi x = 0.5. Semak: bet 10.5, jumlah 11, beza 10. Betul.)\n\n“Bola RM0.50 dan bet RM10.50.”'] ] },
      terms: [['Pralatihan', 'Peringkat belajar meramal token seterusnya daripada teks yang sangat banyak.'], ['SFT (instruction tuning)', 'Mengajar model menjawab seperti diminta dengan pasangan “arahan dan jawapan”.'], ['RLHF', 'Kaedah memperbaiki model dengan pembelajaran pengukuhan berdasarkan keutamaan manusia.'], ['DPO', 'Latihan terus dengan pasangan keutamaan, tanpa model ganjaran berasingan.'], ['Model penaakulan', 'Model yang berfikir agak lama sebelum menjawab.'], ['Penyulingan pengetahuan', 'Melatih model kecil dengan output model besar.'], ['Model ganjaran', 'Model yang belajar memberi markah kepada jawapan, digunakan dalam pembelajaran pengukuhan.']],
      q: [
        S('Model asas yang baru selesai pralatihan ditanya satu soalan. Apa yang mungkin dibuatnya?', ['Menulis lebih banyak soalan, bukan menjawab', 'Dengan sopan berkata ia pembantu dan bertanya bantuan yang diperlukan', 'Enggan menjawab kerana belum mempelajari apa-apa pengetahuan', 'Mencari di internet secara automatik dan merumuskan hasilnya'], 'Yang dipelajarinya ialah menyambung teks, belum lagi “menjawab”.'),
        S('Apakah maksud “HF” dalam RLHF?', ['Maklum balas manusia', 'Frekuensi tinggi', 'Kerosakan perkakasan', 'Rangka kerja hiper'], 'Human Feedback: manusia membandingkan jawapan mana yang lebih baik.'),
        S('Tugas manakah sesuai untuk model penaakulan?', ['Matematik berbilang langkah, perancangan, kod yang rumit', 'Menyemak maklumat masa nyata seperti waktu dan cuaca', 'Menukar teks kepada huruf besar atau membalas ucapan tetap', 'Cadangan taipan yang mesti muncul dalam milisaat'], 'Menggunakannya untuk tugas mudah adalah perlahan dan membazir.')
      ]
    },
    {
      t: 'Skala dan penjimatan', hook: 'Parameter, tetingkap konteks, pengkuantuman, MoE: faham istilah ini dan anda boleh membaca spesifikasi mana-mana model.',
      body: R`
## Hukum skala
Kajian mendapati apabila saiz model, data dan kuasa pengkomputeran bertambah bersama, loss menurun mengikut pola yang boleh diramal. Ini dipanggil **hukum skala (scaling laws)**. Ia memberi keyakinan untuk melabur besar. Namun kualiti data dan kaedah latihan sama penting, dan model kecil juga makin kuat.

## Tetingkap konteks
**Tetingkap konteks** ialah had token yang boleh dilihat model sekali gus, termasuk prompt sistem, sejarah perbualan, bahan dan jawapannya sendiri. Kini ia antara puluhan ribu hingga lebih sejuta.
Tetingkap besar tidak bermakna setiap sudut diingati dengan baik. Apabila bahan terlalu panjang, kandungan di tengah lebih mudah terlepas, dan kos serta masa menunggu bertambah.

## Cache KV
Apabila menjana token baharu, Key dan Value semua token sebelumnya tidak perlu dikira semula. Simpan sahaja. Ini dipanggil **cache KV**. Ia mempercepat penjanaan dengan ketara tetapi memakan banyak memori grafik. **Prompt caching** yang ditawarkan banyak perkhidmatan dibina atasnya: bahagian awal yang tidak berubah lebih murah apabila diguna semula.

## Campuran pakar (MoE)
Bahagikan model besar kepada banyak “pakar”, dan panggil beberapa sahaja bagi setiap token. Jumlah parameternya banyak, tetapi yang digunakan setiap kali sedikit: kuat dan jimat.
> Hospital ada beratus-ratus doktor. Untuk satu lawatan, anda hanya perlu berjumpa dua tiga jabatan.

## Pengkuantuman
Parameter biasanya disimpan sebagai nombor perpuluhan 16 bit. Mampatkan kepada 8 atau 4 bit, dan saiznya mengecil separuh hingga tiga suku, biasanya dengan sedikit kehilangan kualiti. Inilah sebab utama komputer peribadi boleh menjalankan model terbuka.
~~~
pemberat ≈ bilangan parameter × bit setiap parameter ÷ 8
7 bilion parameter, 4 bit: 7 bilion × 0.5 bait ≈ 3.5 GB
~~~

## Pemberat terbuka dan tertutup

| | Pemberat terbuka (banyak versi Llama, Qwen, DeepSeek, Mistral) | Melalui API (seperti GPT, Claude, Gemini) |
| Data | Boleh kekal sepenuhnya pada mesin sendiri | Dihantar kepada penyedia, lihat syarat |
| Kos | Tanggung perkakasan dan penyelenggaraan sendiri | Bayar mengikut penggunaan |
| Kebolehan | Cepat mengejar, banyak pilihan | Biasanya paling terkehadapan |
| Penyesuaian | Boleh fine-tune secara mendalam | Terhad kepada fungsi yang ditawarkan |
!! “Pemberat terbuka” tidak bermakna “guna sesuka hati”. Baca lesennya sebelum guna secara komersial.`,
      lab: { k: 'mem', title: 'Mampukah komputer saya menjalankannya', ask: 'Pilih bilangan parameter dan bit pengkuantuman untuk menganggar memori yang diperlukan.' },
      terms: [['Hukum skala', 'Prestasi meningkat mengikut pola yang boleh diramal apabila model, data dan kuasa pengkomputeran bertambah.'], ['Tetingkap konteks', 'Had jumlah token yang boleh diproses model sekali gus.'], ['Cache KV', 'Menyimpan Key dan Value yang sudah dikira untuk mempercepat penjanaan token demi token.'], ['MoE (campuran pakar)', 'Struktur yang mengaktifkan sebahagian parameter “pakar” sahaja setiap kali.'], ['Pengkuantuman', 'Menyimpan parameter dengan bit yang lebih sedikit untuk mengecilkan saiz dan memori.'], ['Pemberat terbuka', 'Parameter model diterbitkan dan boleh dimuat turun serta dijalankan sendiri.']],
      q: [
        S('Apakah kelebihan utama model MoE?', ['Jumlah parameter banyak, tetapi hanya sebahagian dikira setiap kali', 'Semua pakar mengira setiap kali, kemudian mengundi jawapan', 'Pakar manusia menyemak di belakang tabir, jadi lebih tepat', 'Model besar dipecahkan dan disimpan dalam komputer pengguna'], 'Mengimbangkan kebolehan dan kos menjalankannya.'),
        S('Model 7 bilion parameter dikuantumkan kepada 4 bit. Berapa memori untuk pemberatnya?', ['3.5 GB', '28 GB', '70 GB', '0.4 GB'], '7 bilion × 0.5 bait = 3.5 bilion bait.'),
        S('Anda memasukkan seluruh buku 500,000 token ke dalam tetingkap besar. Apa yang paling perlu diperhatikan?', ['Kos dan masa menunggu bertambah, dan butiran di tengah mungkin terlepas', 'Model akan ingat buku itu selama-lamanya dan memetiknya untuk orang lain', 'Parameter model bertambah, jadi panggilan seterusnya perlu lebih memori', 'Tiada kos langsung selagi tidak melebihi had tetingkap'], 'Muat tidak bermakna patut dimasukkan semua. Bab 5 membincangkan kejuruteraan konteks.')
      ]
    },
    {
      t: 'Lihat, dengar, cakap', hook: 'Gambar, bunyi dan video semuanya boleh menjadi token. Selepas menjadi token, kaedah yang sama boleh digunakan.',
      body: R`
## Bagaimana gambar dibaca
1. Potong gambar menjadi petak kecil (patch), contohnya 14×14 piksel setiap satu.
2. Tukar setiap petak menjadi vektor, seperti satu “token visual”.
3. Susun bersama token teks dan hantar ke model.

Jadi gambar juga dikira sebagai token dan ada kosnya. Lebih tinggi resolusi, lebih mahal.

## Memadankan gambar dengan teks: CLIP
**CLIP** dilatih dengan ratusan juta pasangan “gambar dan keterangan”. Vektor pasangan yang sepadan didekatkan, yang tidak sepadan dijauhkan. Ini dipanggil **pembelajaran kontrastif**. Maka kita boleh mencari gambar dengan teks, dan mengarahkan penjanaan gambar dengan teks.

## Bunyi
- **Pengecaman pertuturan (ASR)**: suara menjadi teks, contohnya Whisper. Bunyi ditukar dahulu menjadi **spektrogram**, iaitu graf frekuensi mengikut masa.
- **Sintesis pertuturan (TTS)**: teks menjadi suara. Beberapa saat sampel sudah cukup untuk meniru suara, jadi ada risiko penipuan.
- **Model suara masa nyata**: terus mendengar dan bercakap, mengekalkan nada dan jeda.

## Video
Video ialah susunan gambar ditambah masa. Yang sukar ialah konsisten: orang yang sama tidak boleh tiba-tiba bertukar baju sesaat kemudian.

## Apa yang boleh dibuat
- Ambil gambar invois dan borang tuntutan diisi secara automatik.
- Muat naik tangkapan skrin laman web dan dapatkan kodnya.
- Pantau kamera dan kesan ada orang terjatuh.
- Mengendalikan komputer: melihat skrin dan menentukan di mana perlu klik.

## Di mana ia sering silap membaca gambar
- Mengira banyak objek yang serupa.
- Kedudukan, sudut dan bacaan skala yang tepat.
- Tulisan yang sangat kecil atau kabur.
!! Apabila model membaca tangkapan skrin jadual, sentiasa semak secara rawak jumlah wang dan nombor rujukan. Jika fail asal boleh diperoleh, jangan guna tangkapan skrin.`,
      lab: { k: 'patch', title: 'Satu gambar bersamaan berapa token', ask: 'Ubah saiz gambar dan saiz petak, dan lihat berapa kepingan yang terhasil. Formula caj setiap penyedia berbeza. Ini hanya menunjukkan prinsipnya.' },
      terms: [['Multimodal', 'Boleh memproses pelbagai input atau output seperti teks, imej dan bunyi.'], ['CLIP', 'Model yang dilatih secara kontrastif dengan pasangan gambar dan teks supaya berkongsi satu ruang vektor.'], ['Pembelajaran kontrastif', 'Kaedah latihan yang mendekatkan sampel sepadan dan menjauhkan yang tidak sepadan.'], ['ASR dan TTS', 'Pengecaman pertuturan dan sintesis pertuturan.'], ['Patch', 'Petak kecil yang dipotong daripada gambar. Setiap satu sepadan dengan satu token visual.']],
      q: [
        S('Mengapa menghantar gambar besar beresolusi tinggi lebih mahal daripada gambar kecil?', ['Lebih banyak token visual yang terhasil', 'Model perlu dilatih semula dengan gambar ini dahulu', 'Gambar besar perlu model yang lebih besar untuk membukanya', 'Masa muat naik lebih lama dan caj dikira setiap saat'], 'Guna resolusi tinggi hanya apabila butiran tidak jelas. Selain itu, kecilkan dahulu.'),
        S('Apakah matlamat latihan CLIP?', ['Mendekatkan vektor gambar dan teks yang berpasangan', 'Melukis gambar piksel demi piksel berdasarkan teks', 'Memilih satu daripada seribu label bagi setiap gambar', 'Memampatkan gambar sambil mengekalkan kejelasan'], 'Inilah pembelajaran kontrastif.'),
        M('Apabila model multimodal membaca tangkapan skrin, apa yang perlu disemak dengan teliti?', ['Jumlah wang dan nombor rujukan yang panjang', 'Tulisan yang sangat kecil', 'Bilangan objek yang serupa'], ['Tema umum gambar itu'], 'Maksud umum biasanya boleh dipercayai. Nombor dan bilangan yang tepat mudah silap.')
      ]
    }
  ]
}, 'ms', 4);
