addWorld({
  name: 'Bab 3: Pembelajaran Mendalam', sub: 'Lapisan neuron yang belajar melihat dan mendengar',
  boss: {
    name: 'Kotak Hitam', say: '“Saya ada berjuta-juta parameter. Bolehkah anda terangkan apa yang saya kira?”', win: 'Anda kini memahami rangkaian neural: neuron, backpropagation, konvolusi, rekuren, resapan. Bab seterusnya masuk ke dalam model bahasa besar.',
    qs: [
      S('Apa berlaku jika semua fungsi pengaktifan dalam rangkaian neural dibuang?', ['Berapa banyak lapisan pun, ia sama seperti satu transformasi linear', 'Latihan lebih laju dan tepat kerana kurang satu pengiraan', 'Semua gradien menjadi 0 dan parameter tidak dapat dikemas kini', 'Output hanya boleh 0 atau 1, tidak boleh perpuluhan'], 'Transformasi linear yang disusun bertindih tetap linear. Ketaklinearan datang daripada fungsi pengaktifan.'),
      S('Anda mahu mengesan kecacatan permukaan komponen, tetapi hanya ada 800 gambar. Apakah permulaan paling wajar?', ['Fine-tune model yang sudah dilatih dengan set gambar yang besar', 'Latih rangkaian gergasi dari kosong, kerana lebih banyak parameter kurang perlu data', 'Latih 800 gambar ini beribu-ribu epoch sehingga ralat menjadi 0', 'Minta model bahasa besar menulis peraturan bagi setiap kecacatan'], 'Ini pembelajaran pindahan: pengetahuan asas tentang tepi dan tekstur boleh terus diguna semula.'),
      M('Pernyataan manakah yang betul?', ['Backpropagation mengira gradien setiap parameter', 'Kernel berkongsi pemberat yang sama di seluruh gambar', 'Model resapan memulihkan imej daripada hingar langkah demi langkah'], ['RNN boleh memproses semua perkataan dalam ayat serentak', 'Lebih besar kadar pembelajaran, lebih baik hasil latihan'], 'RNN mesti membaca satu perkataan demi satu. Inilah masalah yang diselesaikan oleh Transformer.')
    ]
  },
  levels: [
    {
      t: 'Satu neuron', hook: 'Bahagian terkecil rangkaian neural hanya buat tiga perkara: darab input dengan pemberat, jumlahkan, dan lalukan melalui satu suis.',
      body: R`
## Mari buka dan lihat
~~~
z = w1 × x1 + w2 × x2 + b      jumlah berpemberat dahulu
output = pengaktifan(z)        kemudian melalui suis
~~~
- **Input x**: contohnya “selapar mana” dan “sedekat mana dengan rumah”.
- **Pemberat w**: betapa pentingnya setiap faktor. Nombor negatif bermakna ia menghalang.
- **Bias b**: tinggi rendahnya ambang.
- **Fungsi pengaktifan**: menentukan berapa banyak isyarat yang dikeluarkan.
> Patutkah keluar makan? Rasa lapar sangat penting (pemberat besar), hujan menghalang (pemberat negatif), dan anda memang malas (bias negatif). Jika jumlahnya melepasi ambang, anda keluar.

## Mengapa perlu fungsi pengaktifan
Darab dan tambah hanya boleh melukis garis lurus, sedangkan kebanyakan pola sebenar melengkung. Fungsi pengaktifan menambah kebolehan “membelok”. Dengan banyak lapisan, bentuk serumit mana pun boleh dibina.

| Fungsi | Rupanya | Kegunaan |
| ReLU | Negatif jadi 0, positif kekal | Pilihan biasa untuk lapisan tersembunyi |
| Sigmoid | Dimampatkan antara 0 dan 1 | Mengeluarkan kebarangkalian “ya” |
| Tanh | Dimampatkan antara -1 dan 1 | Rangkaian rekuren terdahulu |
| Softmax | Sekumpulan nombor jadi kebarangkalian yang berjumlah 1 | Lapisan output banyak kelas, pilihan perkataan model bahasa |
| GELU, SwiGLU | Versi licin ReLU | Biasa dalam model bahasa besar |

## Apa yang tidak mampu dibuat oleh satu neuron
Satu neuron hanya boleh melukis satu garis lurus. Bagi masalah **XOR**, iaitu “keluarkan 1 hanya jika dua input berbeza”, tiada satu garis lurus pun boleh memisahkannya. Pada 1969 had ini ditunjukkan dan memadamkan gelombang semangat pertama. Penyelesaiannya mudah: tambah satu lapisan lagi.`,
      lab: { k: 'neuron', title: 'Laras satu neuron sendiri', ask: 'Titik emas mesti jatuh di kawasan terang, titik biru di kawasan gelap. Laras pemberat dan bias. Selesaikan AND dahulu, kemudian cuba XOR dan lihat mengapa ia mustahil.' },
      terms: [['Neuron', 'Unit yang menjumlahkan input berpemberat dan melalukannya melalui fungsi pengaktifan.'], ['Pemberat', 'Tahap kepentingan setiap input.'], ['Bias', 'Nombor yang melaras ambang pencetus.'], ['Fungsi pengaktifan', 'Fungsi yang menambah ketaklinearan kepada rangkaian, contohnya ReLU.'], ['Softmax', 'Menukar sekumpulan skor kepada kebarangkalian yang berjumlah 1.']],
      q: [
        S('Input ‹x = [2, 3]›, pemberat ‹[1, -1]›, bias 0 dan fungsi pengaktifan ReLU. Apakah outputnya?', ['0', '-1', '5', '1'], '2×1 + 3×(-1) = -1, dan ReLU menukar nombor negatif kepada 0.'),
        S('Apakah yang menukar skor 10 kelas kepada kebarangkalian yang berjumlah 1?', ['Softmax', 'ReLU', 'Ralat kuasa dua min', 'One-hot encoding'], 'Softmax biasanya diletakkan di lapisan terakhir apabila kelasnya banyak.'),
        S('Mengapa satu neuron tidak dapat menyelesaikan XOR?', ['Ia hanya boleh memisahkan dengan satu garis lurus', 'Output XOR kadang-kadang 0, kadang-kadang 1, jadi tiada pola', 'Pemberat tidak boleh negatif, jadi “berbeza” tidak dapat dinyatakan', 'Data latihan hanya empat, terlalu sedikit untuk dipelajari'], 'Tambah satu lapisan tersembunyi, dan ia boleh melukis dua garis lalu menggabungkannya.')
      ]
    },
    {
      t: 'Backprop', hook: 'Dengan berjuta-juta parameter, bagaimana kita tahu ke arah mana setiap satu perlu dilaras? Mula dari hasil, kemudian jejaki tanggungjawab ke belakang lapisan demi lapisan.',
      body: R`
## Rupa sebuah rangkaian
**Lapisan input** menerima data, beberapa **lapisan tersembunyi** di tengah menapis maklumat, dan **lapisan output** memberi jawapan. Apabila lapisan tersembunyi banyak, ia dipanggil pembelajaran “mendalam”.
Mengira data dari depan ke belakang sekali dipanggil **forward pass**. Hasilnya ramalan, dan apabila dibandingkan dengan jawapan betul, kita dapat loss.

## Menjejak tanggungjawab ke belakang
**Backpropagation** menggunakan **petua rantai** daripada kalkulus: kesan satu pemberat terhadap ralat akhir ialah hasil darab semua kesan di sepanjang laluan. Pengiraan bermula dari lapisan output, dan lapisan di hadapan terus menggunakan hasil yang sudah dikira oleh lapisan di belakang. Jadi sekali laluan balik sudah memberi semua gradien.
> Masakan terlalu masin. Tanya tukang masak berapa banyak garam, kemudian pembantu semasin mana perapannya, kemudian pembeli kicap jenama apa. Setiap orang menanggung bahagiannya dan melaras sedikit lain kali.

## Satu latihan yang lengkap
~~~
for epoch in banyak epoch:
    for batch in set latihan:
        ramalan = rangkaian(batch)         # forward pass
        loss = banding(ramalan, jawapan)
        gradien = backpropagation(loss)
        parameter = parameter - kadar pembelajaran × gradien
~~~
Dalam kerja sebenar, rangka kerja seperti PyTorch melakukan **pembezaan automatik**, jadi anda hanya menulis bahagian hadapan. Tetapi menulisnya sendiri sekali menjawab banyak persoalan, dan itulah yang dibuat dalam projek 3.

## Masalah apabila lapisan banyak
- **Gradien lenyap**: banyak nombor kurang daripada 1 didarab bersama, dan hampir tiada yang sampai ke depan, jadi lapisan awal tidak belajar.
- **Gradien meletup**: banyak nombor lebih daripada 1 didarab bersama, dan nombornya menjadi terlalu besar.

Cara biasa mengatasinya: fungsi pengaktifan seperti ReLU, nilai awal yang munasabah, lapisan normalisasi, gradient clipping, dan **sambungan baki (residual)**. Sambungan baki membuka laluan terus untuk isyarat, jadi rangkaian beratus-ratus lapisan pun boleh dilatih.`,
      lab: { k: 'nn', title: 'Lihat rangkaian kecil belajar di depan mata', ask: 'Rangkaian ini benar-benar dilatih dalam pelayar anda. Pilih satu corak, klik “Mula latihan”, dan lihat garis pemisah melengkung sedikit demi sedikit. Kurangkan neuron tersembunyi kepada 1 atau 2, kemudian cuba lingkaran.' },
      more: 'Projek 3: rangkaian neural dari kosong',
      terms: [['Forward pass', 'Data dikira dari lapisan input ke lapisan output untuk mendapat ramalan.'], ['Backpropagation', 'Menggunakan petua rantai untuk mengira gradien setiap parameter dari belakang ke depan.'], ['Lapisan tersembunyi', 'Lapisan di antara lapisan input dan lapisan output.'], ['Gradien lenyap', 'Selepas didarab melalui banyak lapisan, gradien menghampiri 0 dan lapisan hadapan tidak dapat belajar.'], ['Sambungan baki (residual)', 'Laluan yang membolehkan input melangkau beberapa lapisan dan terus ditambah, supaya rangkaian dalam mudah dilatih.'], ['Pembezaan automatik', 'Fungsi rangka kerja yang mengira gradien secara automatik.']],
      q: [
        O('Susun satu lelaran latihan', ['Forward pass untuk mendapat ramalan', 'Kira loss', 'Backpropagation untuk mendapat gradien', 'Optimizer mengemas kini parameter'], 'Dalam projek 3 anda menulis empat langkah ini sendiri.'),
        S('Backpropagation bergantung pada alat matematik apa?', ['Petua rantai', 'Teorem Pythagoras', 'Pilih atur dan gabungan', 'Pembundaran'], 'Kesan di sepanjang laluan didarab bersama, satu bahagian demi satu bahagian.'),
        S('Sambungan baki terutamanya membantu masalah apa?', ['Rangkaian dalam sukar dilatih', 'Data latihan terlalu sedikit, jadi model mudah overfitting', 'Saiz gambar berbeza, jadi tidak boleh dimasukkan dalam satu batch', 'Apabila label salah, model belajar perkara yang salah'], 'Gradien boleh kembali ke lapisan hadapan melalui laluan terus.')
      ]
    },
    {
      t: 'Seni melatih', hook: 'Rangkaian yang sama, ada orang berjaya melatihnya, ada yang tidak. Bezanya sering pada beberapa tombol ini.',
      body: R`
## Parameter dan hiperparameter
**Parameter** dipelajari secara automatik semasa latihan. **Hiperparameter** anda tetapkan sebelum latihan: kadar pembelajaran, saiz batch, bilangan lapisan, lebar setiap lapisan, bilangan epoch. Sentiasa lihat set pengesahan apabila melarasnya.

## Optimizer: cara berbeza menuruni bukit
- **SGD**: lihat sekumpulan kecil data dan ambil satu langkah ke bawah. Mudah, tetapi berayun kiri kanan dalam lembah yang panjang dan sempit.
- **Momentum**: membawa kelajuan, melepasi lekuk kecil dan kurang berayun.
- **Adam**: melaras saiz langkah bagi setiap parameter secara berasingan. Cepat menumpu dan menjadi pilihan lalai yang biasa. Model besar sering menggunakan versi yang diperbaiki, **AdamW**.

## Kadar pembelajaran tidak semestinya tetap
Cara biasa ialah **warm-up** dahulu (naik daripada nilai yang sangat kecil), kemudian turun perlahan-lahan. Stabil pada awal, halus pada akhir.

## Bahagian yang menstabilkan latihan
- **Normalisasi**: mengembalikan nilai setiap lapisan ke julat yang sesuai. Rangkaian imej sering guna BatchNorm, Transformer sering guna LayerNorm atau RMSNorm.
- **Dropout**: memadamkan sebahagian neuron secara rawak semasa latihan. Semasa inferens semuanya hidup.
- **Gradient clipping**: memotong gradien yang terlalu besar supaya satu langkah tidak terpelanting.

## Senarai semak apabila latihan tidak bergerak
1. Ambil 10 data sahaja dan lihat sama ada rangkaian boleh menghafalnya sepenuhnya. Jika tidak, mungkin ada pepijat dalam kod.
2. Lihat lengkung loss: jika tidak bergerak, kadar pembelajaran mungkin terlalu kecil; jika melompat-lompat, mungkin terlalu besar.
3. Semak sama ada input sudah diseragamkan dan label sepadan dengan data.
4. Ubah satu tombol sahaja setiap kali dan catat hasilnya.

## Pembelajaran pindahan: berdiri di atas bahu orang lain
Melatih dari kosong mahal. Cara yang lebih biasa ialah mengambil model **pralatih** dan melakukan **fine-tuning** dengan sedikit data anda sendiri.
!! Pembaziran paling biasa bagi orang baharu ialah melaras kadar pembelajaran sebelum melihat data. Setengah jam melihat 100 data dengan mata sendiri selalunya lebih berguna daripada sehari melaras parameter.`,
      lab: { k: 'optim', title: 'Perlumbaan tiga optimizer', ask: 'Lembah sempit yang sama, titik mula yang sama. Lihat bagaimana SGD, momentum dan Adam sampai ke tengah.' },
      terms: [['Hiperparameter', 'Pilihan yang ditetapkan manusia sebelum latihan, contohnya kadar pembelajaran dan bilangan lapisan.'], ['Optimizer', 'Kaedah mengemas kini parameter berdasarkan gradien, contohnya SGD dan Adam.'], ['Lapisan normalisasi', 'Struktur yang menstabilkan julat nilai setiap lapisan.'], ['Dropout', 'Memadamkan sebahagian neuron secara rawak semasa latihan untuk mengurangkan overfitting.'], ['Pembelajaran pindahan', 'Menggunakan kebolehan yang dipelajari dalam satu tugas untuk tugas lain.'], ['Fine-tuning', 'Meneruskan latihan model pralatih dengan data anda sendiri.']],
      q: [
        S('Yang manakah hiperparameter?', ['Kadar pembelajaran', 'Pemberat sesuatu neuron selepas latihan', 'Nilai loss', 'Salah satu sampel latihan'], 'Pemberat dipelajari, kadar pembelajaran anda yang tetapkan.'),
        S('Rangkaian tidak dapat menghafal walaupun 10 data. Apa yang patut disyaki dahulu?', ['Ada pepijat dalam kod atau pemprosesan data', 'Data terlalu sedikit, perlu kumpul berpuluh ribu lagi sebelum mula', 'Model overfitting, jadi tambah regularisasi yang lebih kuat', 'Tugas terlalu mudah, jadi rangkaian rasa tidak perlu belajar'], 'Ujian overfitting dengan sampel kecil ialah cara paling murah mencari pepijat.'),
        S('Semasa inferens, Dropout patut:', ['Ditutup supaya semua neuron bekerja', 'Dikekalkan pada kadar yang sama seperti latihan, jika tidak hasilnya tidak sepadan', 'Dinaikkan kepada 100% supaya inferens paling laju', 'Dihidupkan hanya apabila inputnya gambar'], 'Terlupa menukar ke mod inferens ialah pepijat yang sangat biasa.')
      ]
    },
    {
      t: 'Konvolusi: melihat', hook: 'Gambar ialah grid nombor yang besar. Rangkaian konvolusi menggerakkan tetingkap kecil merentasi gambar, daripada tepi, ke bentuk, kemudian ke objek.',
      body: R`
## Gambar di mata mesin
Gambar berwarna 224×224 ialah 224 × 224 × 3 = 150,528 nombor. Setiap nombor ialah kecerahan satu piksel dalam saluran merah, hijau atau biru.
Jika setiap piksel disambung ke setiap neuron, bilangan parameter akan meletup. Dan jika kucing itu beralih sedikit ke kanan, ia tidak lagi dikenali.

## Kernel: tetingkap kecil yang bergerak
**Kernel** biasanya hanya 3×3. Ia bergerak petak demi petak di atas gambar. Di setiap tempat, nombor dalam tetingkap didarab dengan pemberatnya dan dijumlahkan, menghasilkan gambar baharu yang dipanggil **peta ciri**.
- Ada kernel yang bertindak balas pada garis menegak, ada pada garis mendatar. Latihan mempelajari kernel yang diperlukan.
- Satu kernel mengimbas seluruh gambar dan **berkongsi pemberat**, jadi parameternya sedikit, dan kucing dikenali sama ada di kiri atau kanan.
> Seperti menggerakkan kad lut sinar bercetak “garis menegak” perlahan-lahan di atas gambar. Apabila sepadan, lampu menyala.

## Dibina lapisan demi lapisan
1. Lapisan awal: tepi, warna, tekstur.
2. Lapisan tengah: mata, roda, tingkap.
3. Lapisan akhir: seluruh wajah, seluruh kereta.

**Pooling** menggabungkan petak yang berjiran, contohnya mengambil nilai terbesar. Gambar mengecil, medan pandangan membesar. Lapisan bersambung penuh di hujung mengeluarkan kelasnya.

## Tugas penglihatan yang biasa

| Tugas | Soalan yang dijawab | Contoh |
| Pengelasan imej | Apa ini | Kucing atau anjing |
| Pengesanan objek | Ada apa, dan di mana | YOLO melukis kotak pada orang dan kereta |
| Segmentasi semantik | Setiap piksel milik apa | Membuang latar, imej perubatan |
| Pengecaman wajah | Siapa ini | Membuka kunci telefon |
| OCR | Apa yang tertulis | Mengimbas invois |

Rangkaian terkenal termasuk LeNet, AlexNet, VGG dan ResNet. Kini **Vision Transformer (ViT)** juga popular, tetapi pada peranti kecil rangkaian konvolusi masih cekap.`,
      lab: { k: 'conv', title: 'Lukis sesuatu, lihat apa yang kernel nampak', ask: 'Lukis dalam petak “Corak anda”, tukar kernel, dan lihat di mana peta ciri menyala.' },
      terms: [['Piksel dan saluran', 'Piksel ialah petak terkecil imej. Gambar berwarna ada tiga saluran: merah, hijau dan biru.'], ['Kernel', 'Tetingkap pemberat kecil yang bergerak di atas gambar untuk mengesan satu corak setempat.'], ['Peta ciri', 'Hasil selepas kernel mengimbas seluruh gambar.'], ['Pooling', 'Operasi menggabungkan kawasan berjiran dan mengecilkan saiz.'], ['Pengesanan objek', 'Mencari objek dalam gambar serta kedudukannya.'], ['ViT', 'Model penglihatan yang memotong gambar menjadi petak kecil dan memprosesnya dengan Transformer.']],
      q: [
        S('Apakah kelebihan terbesar apabila kernel berkongsi pemberat di seluruh gambar?', ['Parameter sedikit, dan objek dikenali walaupun beralih tempat', 'Gambar menjadi lebih jelas, tepi dan warnanya lebih ketara', 'Tidak perlu data latihan lagi, kernel boleh disalin daripada formula', 'Setiap kedudukan mempelajari cara pengesanannya sendiri'], '“Pengesan garis menegak” yang sama berguna di mana-mana.'),
        S('Anda mahu tahu kedudukan setiap kereta dalam gambar. Tugas mana yang dipilih?', ['Pengesanan objek', 'Pengelasan imej', 'Pengelompokan', 'Regresi harga rumah'], 'Pengelasan hanya memberitahu “ada kereta”. Pengesanan memberi kotak kedudukannya.'),
        O('Dari lapisan cetek ke dalam, apa yang biasanya dipelajari rangkaian konvolusi?', ['Tepi dan warna', 'Tekstur dan bentuk mudah', 'Bahagian seperti mata dan roda', 'Seluruh wajah dan seluruh kereta'], 'Daripada mudah kepada rumit, digabung lapisan demi lapisan.')
      ]
    },
    {
      t: 'RNN ke attention', hook: 'Ayat ada urutan. Rangkaian awal membaca satu perkataan demi satu, dan apabila sampai ke hujung, permulaannya sudah lupa.',
      body: R`
## Data jujukan
Teks, pertuturan, harga saham dan rekod jantung semuanya ada urutan. Rangkaian biasa tidak tahu urutan: baginya “anjing gigit orang” dan “orang gigit anjing” lebih kurang sama.

## RNN: membaca sambil mengingat
**Rangkaian neural rekuren (RNN)** mengemas kini **keadaan tersembunyi** setiap kali membaca satu perkataan dan membawanya ke langkah berikutnya. Ia seperti nota kecil dalam poket yang mencatat apa yang sudah dibaca.

Ada dua kelemahan:
- **Pelupa**: nota itu kecil dan ditulis semula setiap langkah, jadi maklumat di awal ayat panjang cepat pudar.
- **Perlahan**: setiap perkataan mesti menunggu yang sebelumnya, jadi kebolehan selari GPU tidak dapat digunakan.

## LSTM dan GRU: menambah suis
**LSTM** menambah “get”: get lupa menentukan apa yang dibuang, get input apa yang diingat, get output apa yang digunakan sekarang. **GRU** ialah versi yang lebih ringkas. Kedua-duanya jelas mengurangkan sifat pelupa, tetapi masih perlahan.

## Pengekod dan penyahkod
Dalam terjemahan, **pengekod** membaca seluruh teks asal dan memampatkannya menjadi satu vektor. **Penyahkod** kemudian menulis terjemahan daripada vektor itu. Masalahnya, sepanjang mana pun teks asal, ia mesti muat dalam vektor yang sama.

## Attention: melihat semula teks asal
Pada 2014, penyelidik membolehkan penyahkod melihat semula semua kedudukan dalam teks asal setiap kali menulis satu perkataan, dan menentukan di mana perlu memberi tumpuan. Inilah **mekanisme attention**.
> Dahulu, anda membaca seluruh artikel, menutup buku dan menterjemah daripada ingatan. Kini buku itu terbuka di sebelah, dan anda melihat ayat yang sedang diterjemah.

Transformer pada 2017 pergi lebih jauh: jika attention begitu berguna, buang sahaja rekuren dan guna attention semata-mata. Semua perkataan diproses serentak, latihan menjadi jauh lebih laju, dan bermulalah zaman model bahasa besar.`,
      lab: { k: 'memory', title: 'Lihat bagaimana ingatan pudar', ask: 'Perkataan pertama dalam ayat ialah maklumat penting. Seret panjang ayat dan bandingkan berapa banyak yang masih diingat oleh RNN, LSTM dan attention (model ringkas).' },
      terms: [['Data jujukan', 'Data yang ada urutan, contohnya teks dan pertuturan.'], ['RNN', 'Rangkaian yang membaca jujukan langkah demi langkah dan mengemas kini keadaan tersembunyi.'], ['LSTM', 'Rangkaian rekuren yang menggunakan get untuk mengawal ingat dan lupa.'], ['Pengekod dan penyahkod', 'Yang pertama memampatkan input menjadi perwakilan, yang kedua menjana output daripadanya.'], ['Mekanisme attention', 'Semasa memproses setiap kedudukan, ia menentukan secara dinamik kedudukan lain yang perlu dirujuk.']],
      q: [
        S('Apakah punca asas latihan RNN perlahan?', ['Mesti dikira langkah demi langkah mengikut urutan, sukar dibuat selari', 'Parameternya jauh lebih banyak daripada Transformer, jadi setiap kemas kini lama', 'Manusia perlu menandakan struktur tatabahasa setiap ayat dahulu', 'Ia hanya boleh dijalankan pada CPU, tidak menyokong GPU'], 'Transformer memproses semua perkataan serentak, jadi jauh lebih laju.'),
        S('Apakah fungsi “get” dalam LSTM?', ['Mengawal apa yang diingat, dilupakan dan dikeluarkan', 'Menentukan sama ada ayat itu digunakan untuk latihan, bagi menapis data kotor', 'Memotong ayat panjang dan membahagikannya kepada GPU yang berbeza', 'Memeriksa sama ada pengguna ada kebenaran menggunakan model'], 'Berapa luas get dibuka juga dipelajari.'),
        S('Mekanisme attention menyelesaikan halangan apa dalam model terjemahan awal?', ['Seluruh ayat dimampatkan menjadi satu vektor bersaiz tetap', 'Kamus dua bahasa berbeza saiz, jadi perkataan tidak dapat dipadankan satu lawan satu', 'Terjemahan hanya boleh ditulis dari perkataan terakhir ke depan', 'Data latihan tiada tanda baca, jadi ayat tidak dapat dipisahkan'], 'Dengan attention, setiap perkataan boleh terus merujuk mana-mana kedudukan dalam teks asal.')
      ]
    },
    {
      t: 'Model yang mencipta', hook: 'AI melukis bukan dengan memotong dan menampal. Model resapan belajar menukar segumpal hingar menjadi gambar, langkah demi langkah.',
      body: R`
## Tiga generasi kaedah
- **VAE (variational autoencoder)**: memampatkan gambar ke dalam ruang kecil, kemudian memulihkannya. Ambil mana-mana titik dalam ruang itu dan gambar baharu boleh dipulihkan. Stabil, tetapi agak kabur.
- **GAN (generative adversarial network)**: **penjana** membuat yang palsu, **pendiskriminasi** menangkap yang palsu. Kedua-duanya bersaing sehingga hasilnya makin nampak benar. Gambarnya jelas, tetapi latihannya sukar distabilkan.
- **Model resapan (diffusion)**: salah satu kaedah utama penjanaan imej dan video hari ini.

## Bagaimana model resapan belajar
1. **Tambah hingar**: ambil gambar sebenar dan taburkan hingar sedikit demi sedikit sehingga tinggal bintik-bintik sahaja. Langkah ini tidak perlu dipelajari.
2. **Belajar membuang hingar**: rangkaian melihat gambar berhingar dan meneka hingar yang ditambah.
3. **Jana**: mula daripada hingar rawak, ulang “teka hingar, buang sedikit”. Selepas beberapa puluh langkah, muncul gambar yang baharu.
> Pengukir melihat bongkah batu dan berkata: “Arcanya sudah ada di dalam. Saya hanya membuang yang berlebihan.”

## Bagaimana teks mengarahkan gambar
Semasa latihan, gambar dipasangkan dengan penerangannya supaya rangkaian merujuk vektor teks semasa membuang hingar. Untuk lebih menepati penerangan, naikkan **kekuatan panduan (CFG)**. Terlalu tinggi, gambar menjadi kaku dan herot.
**Resapan ruang laten** memampatkan gambar dahulu, membuang hingar dalam ruang kecil, kemudian membesarkannya semula. Ini menjimatkan banyak pengiraan.

## Beberapa tetapan yang akan anda jumpa

| Tetapan | Fungsi |
| Langkah | Berapa kali hingar dibuang. Terlalu sedikit kasar, terlalu banyak membazir masa |
| Seed | Titik mula rawak. Dengan seed dan tetapan sama, hasilnya lebih kurang boleh diulang |
| Kekuatan panduan | Setakat mana ia mengikut penerangan |
| Prompt negatif | Perkara yang tidak mahu muncul |

Satu lagi jalan ialah penjanaan **autoregresif**: imej dipotong menjadi token dan dijana sekeping demi sekeping seperti menulis. Banyak model multimodal menggunakan atau mencampurkan cara ini. Penjanaan bunyi dan video juga lebih kurang sama ideanya.
!! Gambar yang dijana mungkin melanggar hak imej orang, tanda dagangan atau hak cipta, dan boleh digunakan untuk menyebar fitnah. Bab 8 membincangkannya.`,
      lab: { k: 'diffuse', title: 'Daripada hingar kepada corak', ask: 'Seret peluncur untuk melihat hingar ditambah dan dibuang. Ini menunjukkan prinsipnya. Model sebenar perlu meneka hingar itu sendiri.' },
      terms: [['Model resapan', 'Model yang belajar membuang hingar langkah demi langkah dan menjana kandungan daripada hingar rawak.'], ['GAN', 'Kaedah penjanaan dengan penjana dan pendiskriminasi yang saling bersaing.'], ['VAE', 'Model generatif yang memampatkan data ke ruang laten dan memulihkannya.'], ['Ruang laten', 'Ruang perwakilan dalaman selepas dimampatkan.'], ['Seed rawak', 'Nombor yang menentukan titik mula rawak, digunakan untuk mengulang hasil.'], ['Kekuatan panduan', 'Mengawal setakat mana hasil mengikut penerangan teks.']],
      q: [
        O('Susun proses model resapan menjana satu gambar', ['Ambil hingar rawak', 'Rangkaian menganggar hingar di dalamnya', 'Buang sebahagian hingar', 'Ulang banyak langkah', 'Dapat imej yang jelas'], 'Penerangan teks memandu setiap langkah membuang hingar.'),
        S('Apakah tugas pendiskriminasi dalam GAN?', ['Membezakan gambar sebenar dengan gambar buatan penjana', 'Meletakkan tera air pada gambar yang dijana supaya boleh dijejaki', 'Memampatkan gambar menjadi gambar kecil dalam ruang laten', 'Mengarahkan penjana apa yang perlu dilukis berdasarkan teks'], 'Kedua-duanya bersaing, dan ini mendorong penjana membuat yang makin nampak benar.'),
        S('Anda mahu menghasilkan gambar yang hampir sama sekali lagi dengan penerangan yang sama. Apa yang mesti ditetapkan?', ['Seed rawak dan tetapan lain', 'Cukup dengan prompt yang sama', 'Format dan nama fail gambar', 'Komputer dan skrin yang sama'], 'Seed yang berbeza bermakna hingar permulaan yang berbeza.')
      ]
    }
  ]
}, 'ms', 3);
