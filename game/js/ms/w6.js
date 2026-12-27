addWorld({
  name: 'Bab 6: Seni Bina Aplikasi', sub: 'API, carian, alat, ejen',
  boss: {
    name: 'Gelung Tanpa Henti', say: '“Biar saya panggil alat sekali lagi. Sekali saja. Sekali lagi…”', win: 'Anda sudah kenal semua komponen: API, RAG, alat, ejen, MCP. Bab seterusnya memasangnya dalam projek sebenar.',
    qs: [
      S('Peraturan syarikat berubah setiap bulan. Pekerja mahu bertanya bila-bila masa dan melihat sumbernya. Apakah pilihan pertama?', ['RAG: cari peraturan terkini dan minta model menjawab berdasarkan teks asal', 'Fine-tuning: latih semula setiap bulan supaya model menghafal semua peraturan', 'Prompt panjang: masukkan semua peraturan setiap tahun dalam prompt sistem setiap kali', 'Tanya terus: pilih model terbaharu, ia akan tahu peraturan syarikat'], 'Pengetahuan yang kerap berubah dan perlu sumber ialah kekuatan RAG.'),
      O('Susun satu pusingan lengkap tool calling', ['Program menghantar soalan dan penerangan alat kepada model', 'Model memulangkan nama alat dan parameternya', 'Program anda menjalankan alat', 'Program menghantar hasil kembali kepada model', 'Model menulis jawapan akhir berdasarkan hasil itu'], 'Model hanya “meminta untuk menggunakan sesuatu”. Yang benar-benar bertindak ialah program anda.'),
      S('Langkah tugas ini tetap: baca borang, semak, tulis ke pangkalan data, hantar e-mel. Apa patut digunakan?', ['Program biasa atau aliran tetap, dan guna model hanya di bahagian yang perlu memahami teks', 'Sistem multi-ejen autonomi yang berbincang langkah mana dahulu', 'Satu ejen dengan semua alat, yang menentukan urutan setiap kali', 'Model khas yang di-fine-tune untuk belajar menulis ke pangkalan data mengikut urutan'], 'Jika aliran tetap boleh menyelesaikannya, jangan serahkan kepada ejen untuk berimprovisasi.')
    ]
  },
  levels: [
    {
      t: 'Panggilan API pertama', hook: 'Di sebalik halaman sembang hanyalah satu permintaan HTTP. Kuasai langkah ini dan AI boleh masuk ke dalam program anda sendiri.',
      body: R`
## Apa itu API
**API** ialah persetujuan cara program bercakap antara satu sama lain. Program anda menghantar permintaan mengikut format, dan pihak sana memulangkan hasil mengikut format.
> Seperti borang pesanan di restoran: anda tidak perlu masuk ke dapur. Tulis dengan jelas dan makanan akan sampai.

## Panggilan paling ringkas
Contoh ini menggunakan SDK Python Anthropic. Penyedia lain lebih kurang sama:
~~~
import anthropic

client = anthropic.Anthropic()        # membaca log masuk atau kunci dari persekitaran

response = client.messages.create(
    model="claude-opus-5-6",          # model yang digunakan
    max_tokens=16000,                 # panjang maksimum jawapan
    system="Anda guru yang penyabar.",     # prompt sistem
    messages=[
        {"role": "user", "content": "Apa itu API?"}
    ],
)

for block in response.content:        # jawapan mungkin ada beberapa bahagian
    if block.type == "text":
        print(block.text)
~~~

## Mesej dan peranan
- ‹system›: tetapan jangka panjang daripada pembangun.
- ‹user›: kata-kata pengguna.
- ‹assistant›: jawapan model sebelum ini.

Oleh sebab antara muka ini tanpa keadaan, untuk terus berbual anda perlu menyimpan senarai ini sendiri dan menghantar seluruh sejarah setiap kali.

## Tiga perkara yang perlu diurus dengan baik
1. **Sebab berhenti**: adakah jawapan sudah lengkap? Mungkin tamat biasa, sampai had panjang, mahu memanggil alat, atau enggan menjawab. Lihat sebabnya dahulu, baru guna kandungannya.
2. **Ralat dan cuba semula**: terlalu banyak permintaan memberi 429, servis sibuk memberi 5xx. Tunggu sebentar dan cuba lagi, gandakan masa menunggu setiap kali. Ini dipanggil **exponential backoff**. Banyak SDK rasmi sudah menyediakannya.
3. **Output penstriman**: papar sambil dijana, supaya pengguna tidak menunggu halaman kosong.

## Cara mengira kos
~~~
kos = token input × harga input + token output × harga output
~~~
Harga biasanya dinyatakan bagi setiap sejuta token. Rujuk harga di laman rasmi pada hari itu.
!! Kunci ialah dompet. Jangan sekali-kali menulisnya dalam kod atau halaman web. Bab 7 menerangkan cara menyimpannya.`,
      lab: { k: 'cost', title: 'Kira kos setiap bulan', ask: 'Masukkan anggaran anda. Harga ini hanya contoh, sila tukar kepada harga rasmi model anda.' },
      more: 'Projek 5: chatbot baris arahan',
      terms: [['API', 'Antara muka yang dipersetujui untuk program saling memanggil.'], ['SDK', 'Pustaka kod rasmi yang memudahkan panggilan.'], ['Peranan mesej', 'system, user, assistant: menunjukkan siapa yang berkata.'], ['Exponential backoff', 'Menunggu sebelum mencuba semula selepas gagal, dan menggandakan masa menunggu setiap kali.'], ['Had kadar (rate limit)', 'Had permintaan atau token dalam satu tempoh masa.'], ['Sebab berhenti', 'Medan yang menerangkan mengapa model berhenti menjana.']],
      q: [
        S('Dalam perbualan berbilang pusingan melalui API, siapa menyimpan sejarah?', ['Program anda, dan menghantarnya bersama setiap permintaan', 'Model sendiri, ia sentiasa ingat perbualan dengan setiap pengguna', 'Penyedia, yang menyambung kandungan lepas berdasarkan kunci', 'Tidak perlu disimpan, model boleh membuat kesimpulan daripada soalan baharu'], 'Antara muka asas tanpa keadaan. Sesetengah platform ada fungsi sesi, tetapi itu disimpan berasingan.'),
        S('Anda menerima ralat 429. Apa patut dibuat?', ['Tunggu sebentar dan cuba lagi, makin lama setiap kali', 'Terus hantar berulang kali sehingga berjaya', 'Tukar kunci baharu supaya kuota dikira semula', 'Kunci sudah tidak sah, perlu mohon semula'], '429 bermaksud permintaan terlalu kerap.'),
        S('Jawapan terputus di tengah ayat. Apa yang disemak dahulu?', ['Sama ada sebab berhenti ialah had panjang maksimum', 'Sama ada rangkaian perlahan sehingga separuh ayat hilang', 'Sama ada suhu terlalu rendah sehingga tiada apa hendak dikata', 'Sama ada anda lupa menulis “sila habiskan” dalam prompt'], 'Naikkan max_tokens, atau minta jawapan yang lebih pendek.')
      ]
    },
    {
      t: 'RAG: ujian buka buku', hook: 'Menjawab daripada ingatan ialah ujian tutup buku. Mencari halaman yang betul dahulu, kemudian menjawab, itulah RAG.',
      body: R`
## Mengapa ia diperlukan
Model tidak tahu peraturan syarikat anda atau berita semalam. **RAG (retrieval-augmented generation)** mencari petikan berkaitan daripada bahan anda dahulu, kemudian menyerahkannya kepada model bersama soalan.
Kelebihannya: pengetahuan boleh dikemas kini bila-bila masa tanpa latihan semula, jawapan boleh menyatakan sumber, dan kebenaran boleh dikawal mengikut orang.

## Peringkat persediaan (sekali, dan setiap kali bahan berubah)
1. **Baca**: keluarkan teks daripada PDF, laman web dan pangkalan data, buang pengepala dan pengaki.
2. **Potong (chunk)**: menjadi petikan beberapa ratus perkataan. Terlalu panjang tidak tepat, terlalu pendek hilang maksud.
3. **Embed**: tukar setiap petikan menjadi vektor dengan model embedding.
4. **Simpan**: bersama teks asal, tajuk, tarikh dan kebenaran.

## Peringkat soal jawab (setiap soalan)
1. Tukar soalan menjadi vektor juga.
2. Cari beberapa petikan yang paling dekat.
3. Susun prompt: “Jawab berdasarkan bahan di bawah sahaja dan nyatakan sumber. Jika tiada, katakan tiada.”
4. Model menulis jawapan.

~~~
Bahan:
[1] Pemulangan: boleh dimohon dalam 15 hari selepas diterima…
[2] Penghantaran: masalah kualiti ditanggung kedai…

Soalan: Baju berlubang. Siapa bayar kos penghantaran pulang?
Keperluan: jawab berdasarkan bahan sahaja, letak nombor di hujung ayat.
~~~

## Apabila salah, kenal pasti separuh mana yang gagal
- **Salah cari**: petikan yang betul langsung tidak ditemui. Ubah cara memotong atau cara mencari.
- **Salah tulis**: petikan ditemui, tetapi model salah menjawab. Ubah prompt atau tukar model.

Cetak petikan yang ditemui dan lihat dahulu. Kebanyakan masalah terus jelas.
!! RAG mengurangkan halusinasi tetapi tidak menghapuskannya. Jika bahan itu lapuk atau bercanggah, jawapannya tetap salah.`,
      lab: { k: 'rag', title: 'Jalankan carian sebenar', ask: 'Di bawah ada 8 petikan bahan kedai. Masukkan soalan dan lihat bagaimana carian memberi markah, memilih, dan menyusun prompt. Di sini ia dikira mengikut pertindihan perkataan. Sistem sebenar kebanyakannya menggunakan model embedding.' },
      more: 'Projek 6: soal jawab dokumen (RAG)',
      terms: [['RAG', 'Mencari bahan berkaitan dahulu, kemudian model menjawab berdasarkannya.'], ['Chunking', 'Memotong dokumen panjang menjadi petikan kecil yang sesuai dicari.'], ['Carian Top-k', 'Mengambil k petikan yang paling dekat.'], ['Pangkalan pengetahuan', 'Koleksi bahan yang digunakan untuk carian.']],
      q: [
        O('Susun proses RAG menjawab soalan', ['Tukar soalan menjadi vektor', 'Cari petikan paling dekat dalam stor', 'Gabungkan petikan dan soalan menjadi prompt', 'Model menulis jawapan berdasarkan bahan', 'Sertakan sumber'], 'Memotong dan menyimpan perlu dibuat lebih awal dalam peringkat persediaan.'),
        S('RAG memberi jawapan salah. Apa yang disemak dahulu?', ['Sama ada petikan yang ditemui mengandungi jawapan betul', 'Sama ada model terlalu kecil dan perlu ditukar', 'Sama ada suhu terlalu tinggi dan perlu dijadikan 0', 'Sama ada prompt menyebut “sila jawab dengan tepat”'], 'Tentukan dahulu: “salah cari” atau “salah tulis”.'),
        S('Berbanding fine-tuning, bilakah RAG lebih sesuai?', ['Bahan kerap dikemas kini dan sumber perlu dinyatakan', 'Model perlu sentiasa menggunakan satu gaya dan nada', 'Model besar perlu dikecilkan untuk telefon', 'Tiada bahan bertulis, hanya beberapa contoh perbualan'], 'Ubah bahan dan ia terus berkesan, tanpa latihan semula.')
      ]
    },
    {
      t: 'Carian yang lebih baik', hook: 'RAG yang boleh berjalan siap dalam satu petang. Untuk menjadikannya bagus, usahanya ada pada chunking, carian hibrid dan reranking.',
      body: R`
## Cara memotong yang baik
- Potong di **sempadan semula jadi**: tajuk, perenggan, fasal. Jangan potong di tengah ayat.
- Biarkan sedikit **pertindihan** antara dua keping bersebelahan supaya maklumat penting tidak terpotong.
- Tambah konteks pada setiap keping: “Daripada buku panduan pekerja, bab 3, Cuti”. Jika tidak, tiada siapa faham ayat “paling lama 5 hari”.
- Jadual dan kod perlu dikekalkan utuh.

## Pangkalan data vektor
Jika bahan banyak, membandingkan satu demi satu terlalu perlahan. **Pangkalan data vektor** menggunakan indeks approximate nearest neighbour (ANN) seperti HNSW, mengorbankan sedikit ketepatan untuk kelajuan yang berkali-kali ganda.
Pilihan biasa: PostgreSQL dengan sambungan pgvector, Qdrant, Milvus, Weaviate, Chroma. Jika hanya beberapa ribu petikan, kira terus dalam memori sudah cukup, tidak perlu tergesa-gesa guna pangkalan data.

## Carian hibrid
- **Carian vektor** faham maksud, tetapi lemah pada nombor model, nama orang dan kod ralat.
- **Carian kata kunci (BM25)** sebaliknya, sangat kuat pada padanan tepat.

Jalankan kedua-duanya dan gabungkan kedudukannya. Biasanya lebih baik daripada guna satu sahaja.

## Reranking
Cari kira-kira 50 petikan secara kasar dahulu, kemudian **model reranker** meneliti hubungan setiap satu dengan soalan dan menyimpan 5 yang terbaik. Lambat sedikit, tetapi jauh lebih tepat.

## Menulis semula soalan
Pengguna bertanya “Yang itu pula?” Jika terus dicari, tiada hasil. Minta model menulis semula berdasarkan perbualan menjadi “Berapa lama waranti model X200?”, kemudian baru cari.

## Bagaimana tahu ia bertambah baik
Sediakan 30 hingga 50 soalan sebenar, tandakan di mana petikan yang betul, dan ukur:
- **Recall@k**: adakah k petikan teratas mengandungi petikan yang betul?
- **Kesetiaan**: bolehkah semua isi jawapan ditemui dalam bahan?
- **Perkaitan**: adakah soalan sebenar dijawab?
!! Tapis kebenaran semasa mencari. Jangan ambil fail sulit dahulu, kemudian berharap model tidak menyebutnya.`,
      lab: { k: 'chunk', title: 'Berapa besar satu keping', ask: 'Seret saiz keping dan pertindihan, dan lihat sama ada ayat penting terpotong.' },
      terms: [['Pangkalan data vektor', 'Pangkalan data khas untuk menyimpan vektor dan cepat mencari vektor yang serupa.'], ['ANN', 'Approximate nearest neighbour, menukar sedikit ketepatan dengan kelajuan.'], ['BM25', 'Algoritma klasik yang menyusun hasil mengikut padanan kata kunci.'], ['Carian hibrid', 'Menggabungkan carian vektor dengan carian kata kunci.'], ['Reranking', 'Menyusun semula petikan calon dengan model yang lebih teliti.'], ['Penulisan semula pertanyaan', 'Menukar soalan kabur kepada soalan lengkap yang sesuai dicari.']],
      q: [
        S('Pengguna mencari kod ralat “E-4031”, dan carian vektor tidak pernah menemuinya. Apakah pembaikan terbaik?', ['Tambah carian kata kunci dan buat carian hibrid', 'Besarkan setiap keping supaya memuatkan lebih banyak kod', 'Naikkan suhu supaya hasil carian lebih pelbagai', 'Tambah beberapa ayat meminta model mencari dengan teliti'], 'Padanan tepat seperti kod dan nombor model ialah kekuatan carian kata kunci.'),
        S('Apakah fungsi reranking?', ['Memberi markah lebih teliti kepada calon kasar dan menyimpan yang terbaik', 'Menyusun dokumen mengikut tarikh supaya yang terbaharu sentiasa di atas', 'Mengocok ayat dalam setiap petikan supaya model mudah faham', 'Memadam vektor berulang supaya pangkalan data lebih kecil'], 'Tebar jala luas dahulu, kemudian pilih dengan teliti.'),
        S('Mengapa keping perlu bertindih?', ['Supaya maklumat penting tidak terpotong di sempadan dua keping', 'Supaya setiap keping muncul dua kali dan markah keserupaannya berganda', 'Supaya semua keping sama panjang untuk pangkalan data vektor', 'Supaya jumlah token berkurang dan kos lebih jimat'], 'Pertindihan biasanya 10% hingga 20% daripada saiz keping.')
      ]
    },
    {
      t: 'Tool calling', hook: 'Model hanya boleh menulis. Beri ia alat, dan ia boleh menyemak cuaca, mengira dan mengubah jadual, tetapi yang benar-benar bertindak ialah program anda.',
      body: R`
## Cara ia berfungsi
Anda memberitahu model **nama, penerangan dan format parameter** setiap alat. Apabila ia rasa perlu, ia tidak terus menjawab, sebaliknya mengeluarkan permintaan berstruktur, contohnya:
~~~
{ "name": "get_weather", "input": { "city": "Kuala Lumpur" } }
~~~
Program anda menerimanya, benar-benar menyemak cuaca, dan menyerahkan hasil kepada model untuk disusun menjadi ayat biasa. Ini dipanggil **tool use atau function calling**.
> Model ialah pengurus di pejabat, alat ialah rakan sekerja yang berlari di luar. Pengurus menulis nota, rakan membuatnya dan melaporkan hasil.

## Mentakrifkan satu alat
~~~
{
  "name": "query_order",
  "description": "Semak status penghantaran mengikut nombor pesanan. Guna apabila pengguna bertanya tentang bungkusan, kurier atau penghantaran. Tidak boleh mengubah pesanan.",
  "input_schema": {
    "type": "object",
    "properties": {
      "order_id": { "type": "string", "description": "Nombor pesanan 8 aksara bermula dengan A" }
    },
    "required": ["order_id"]
  }
}
~~~

## Penerangan yang baik lebih penting daripada kod yang baik
- Nyatakan dengan jelas **bila perlu guna dan bila tidak**.
- Beri format dan contoh bagi setiap parameter.
- Alat tidak patut bertindih dan jangan terlalu banyak.
- Apabila gagal, pulangkan **mesej yang berguna**: “Pesanan A123 tidak ditemui, nombor pesanan mesti 8 aksara”. Model boleh membetulkannya sendiri.

## Keselamatan
Parameter daripada model ialah **input yang tidak boleh dipercayai**. Semak seperti borang yang diisi orang tidak dikenali:
- Semak jenis, julat dan pemilikan: adakah pesanan ini milik pengguna ini?
- Asingkan alat baca sahaja daripada alat yang mengubah data.
- Bayaran, pemadaman dan penghantaran mesej perlu disahkan manusia dahulu.
!! Jangan jalankan kod atau SQL tulisan model terus dalam persekitaran produksi. Guna sandbox dan akaun baca sahaja.`,
      lab: { k: 'steps', title: 'Tool calling langkah demi langkah', ask: 'Klik “Langkah seterusnya” dan ikuti satu pertanyaan dari mula hingga akhir. Perhatikan siapa yang membuat setiap langkah.', steps: [
        ['Program anda → model', 'Pengguna bertanya: “Bungkusan A1234567 saya sampai mana?”\nProgram menghantar soalan bersama penerangan alat query_order.'],
        ['Model → program anda', 'Sebab berhenti: mahu memanggil alat\n{ "name": "query_order", "input": { "order_id": "A1234567" } }\nPerhatikan: model tidak menyemak apa-apa. Ia hanya menulis satu nota.'],
        ['Program anda (semak)', 'Format nombor pesanan betul? ✓\nPesanan ini milik pengguna yang log masuk? ✓\nOperasi baca sahaja? ✓'],
        ['Program anda (jalankan)', 'Menyemak pangkalan data dan mendapat:\n{ "status": "dalam penghantaran", "city": "Ipoh", "eta": "esok" }'],
        ['Program anda → model', 'Tambah hasil alat ke dalam perbualan dan hantar satu lagi permintaan.\nJika semakan gagal, beritahu model tentang ralat itu juga. Jangan langkau secara senyap.'],
        ['Model → pengguna', '“Bungkusan anda kini di Ipoh dan dijangka sampai esok.”\nSebab berhenti: tamat biasa.'] ] },
      terms: [['Tool calling', 'Model mengeluarkan permintaan berstruktur, program menjalankannya dan memulangkan hasil. Juga dipanggil function calling.'], ['input_schema', 'JSON Schema yang menerangkan format parameter alat.'], ['Sandbox', 'Persekitaran terasing untuk menjalankan sesuatu tanpa menjejaskan sistem luar.'], ['Idempoten', 'Operasi yang sama dibuat beberapa kali memberi hasil yang sama seperti dibuat sekali.']],
      q: [
        S('Dalam tool calling, siapa yang sebenarnya menjalankan pertanyaan?', ['Program anda', 'Model itu sendiri', 'Pemalam pelayar pengguna', 'Pemacu kad grafik'], 'Model hanya meminta, jadi anda ada peluang untuk menyemak dan menyekat.'),
        S('Alat gagal dijalankan. Apa patut dibuat?', ['Pulangkan mesej ralat yang jelas kepada model', 'Pulangkan hasil palsu yang nampak munasabah supaya perbualan tidak terganggu', 'Jangan pulangkan apa-apa, model akan sedar dan mencuba semula', 'Terus tamatkan perbualan dan minta pengguna mula semula'], 'Dengan mesej ralat, ia boleh mengubah parameter dan mencuba semula, atau memberitahu pengguna.'),
        S('Model sering memanggil satu alat ketika tidak sepatutnya. Apa yang diubah dahulu?', ['Penerangan alat: nyatakan bila perlu guna dan bila tidak', 'Kelajuan alat, kerana alat yang perlahan lebih mudah disalah guna', 'Nama pemboleh ubah dalam kod alat: pendekkan', 'Panjang maksimum output model: kecilkan'], 'Model membuat keputusan berdasarkan penerangan.')
      ]
    },
    {
      t: 'Ejen', hook: 'Letakkan tool calling dalam gelung dan biar model menentukan langkah seterusnya sehingga tugas selesai. Itulah ejen.',
      body: R`
## Terasnya ialah satu gelung
~~~
while belum_selesai and langkah < had:
    keputusan = model(matlamat, sejarah, alat_tersedia)
    if keputusan ialah jawapan akhir:
        return jawapan
    hasil = jalankan_alat(keputusan)
    sejarah.append(keputusan, hasil)
~~~
Fikir satu langkah, buat satu langkah, lihat hasil, fikir lagi. Corak ini sering dipanggil **ReAct** (reasoning dan acting).

## Empat bahagian
- **Model**: otak, yang membuat pertimbangan.
- **Alat**: tangan dan kaki, untuk mencari, membaca dan menulis fail, serta menjalankan kod.
- **Ingatan**: jangka pendek ialah konteks semasa, jangka panjang ialah nota atau pangkalan data luar.
- **Pagar keselamatan**: had langkah, bajet, kebenaran, pengesahan manusia.

## Aliran kerja atau ejen

| | Aliran kerja | Ejen |
| Langkah | Anda tetapkan | Model tentukan semasa berjalan |
| Kelebihan | Stabil, murah, mudah diuji | Fleksibel, boleh menangani kejutan |
| Sesuai untuk | Tugas dengan langkah yang jelas | Tugas yang langkahnya tidak dapat dipastikan awal |
Mulakan dengan cara paling mudah. Guna ejen hanya apabila manfaat fleksibiliti melebihi kos dan ketidakpastian.

## Corak aliran kerja biasa
- **Rantaian**: satu langkah selepas satu langkah.
- **Penghalaan**: kelaskan dahulu, kemudian serahkan kepada proses yang berbeza.
- **Selari**: beberapa laluan serentak, digabungkan pada akhir.
- **Jana dan semak**: satu menulis, satu mencari silap, dan diulang.

## Multi-ejen
Seorang penyelaras membahagikan tugas kepada beberapa pembantu yang ada konteks sendiri. Sesuai untuk kerja kajian yang boleh dibuat selari. Harganya, lebih banyak token dan lebih sukar diselaraskan.

## Mengapa ejen hilang kawalan
- **Ralat terkumpul**: jika setiap langkah 95% boleh dipercayai, peluang 20 langkah semuanya betul hanya kira-kira 36%.
- **Berpusing di tempat sama**: mengulang tindakan gagal yang sama.
- **Tersasar**: terlupa matlamat asal.

Jadi beri ia cara untuk **mengesahkan** kerjanya sendiri: jalankan ujian, lihat tangkapan skrin, semak senarai.`,
      lab: { k: 'agent', title: 'Bagaimana kebolehpercayaan menurun', ask: 'Seret kadar kejayaan setiap langkah dan bilangan langkah, kemudian hidupkan “Semak setiap langkah dan cuba semula sekali” untuk melihat bezanya.' },
      more: 'Projek 7: ejen yang menggunakan alat',
      terms: [['Ejen (agent)', 'Sistem yang menentukan langkah sendiri dan memanggil alat untuk mencapai matlamat.'], ['ReAct', 'Corak penaakulan dan tindakan yang silih berganti.'], ['Aliran kerja', 'Proses yang langkahnya ditetapkan awal oleh pembangun.'], ['Penghalaan (routing)', 'Menentukan jenis dahulu, kemudian menghantar kepada cara pengendalian yang sesuai.'], ['Pagar keselamatan', 'Peraturan, kebenaran dan bajet yang mengehadkan tingkah laku ejen.'], ['Multi-ejen', 'Beberapa ejen membahagikan kerja untuk menyiapkan tugas.']],
      q: [
        S('Setiap langkah berjaya 90%. Berapa kebarangkalian 10 langkah berturut-turut semuanya berjaya?', ['35%', '90%', '100%', '10%'], '0.9 kuasa 10 kira-kira 0.35, jadi semakan dan cuba semula sangat penting.'),
        S('Tugas manakah lebih sesuai untuk ejen berbanding aliran kerja tetap?', ['Menyiasat ralat program yang puncanya tidak diketahui', 'Menghantar laporan format tetap kepada orang yang sama setiap 9 pagi', 'Menyemak borang, menulis ke pangkalan data, dan menghantar e-mel pengesahan', 'Mendarab harga semua produk dengan 1.1'], 'Apa yang disemak seterusnya bergantung pada penemuan langkah sebelumnya.'),
        M('Apakah pagar keselamatan yang patut ada pada ejen?', ['Had langkah atau bajet', 'Operasi berbahaya disahkan manusia', 'Keistimewaan minimum', 'Log yang lengkap'], ['Cuba semula tanpa had', 'Semua kebenaran akaun pentadbir'], 'Lukis sempadan dahulu sebelum memberinya kebebasan.')
      ]
    },
    {
      t: 'MCP: palam universal', hook: 'Dahulu setiap aplikasi perlu kod berasingan untuk setiap alat. MCP menyeragamkan palamnya.',
      body: R`
## Masalah yang diselesaikannya
Jika 5 aplikasi AI disambung ke 10 sistem satu demi satu, ada 50 set kod. **MCP (Model Context Protocol)** menetapkan antara muka yang sama. Setiap aplikasi melaksanakannya sekali, setiap sistem sekali, jadi 15 set sudah cukup.
> Dahulu setiap telefon ada port pengecas yang berbeza. Selepas diseragamkan, satu kabel boleh dipakai di mana-mana.

MCP diterbitkan oleh Anthropic pada November 2024, dan kini disokong oleh produk banyak syarikat.

## Tiga peranan
- **Hos (Host)**: aplikasi AI yang digunakan pengguna, contohnya aplikasi sembang atau pembantu pengaturcaraan.
- **Klien (Client)**: bahagian dalam hos yang menguruskan sambungan.
- **Pelayan (Server)**: pihak yang menyediakan kebolehan, contohnya kalendar, pangkalan data atau sistem fail.

## Apa yang boleh disediakan pelayan
- **Alat (Tools)**: tindakan yang boleh dipanggil model.
- **Sumber (Resources)**: bahan yang boleh dibaca.
- **Prompt (Prompts)**: templat prompt sedia ada.

## Rupa di sebaliknya
Mesej menggunakan format **JSON-RPC 2.0**. Pelayan tempatan berkomunikasi melalui input dan output standard (stdio), pelayan jauh melalui HTTP.
~~~
→ {"jsonrpc":"2.0","id":1,"method":"tools/list","params":{"_meta":{…}}}
← {"jsonrpc":"2.0","id":1,"result":{"resultType":"complete","tools":[…]}}
→ {"jsonrpc":"2.0","id":2,"method":"tools/call",
   "params":{"name":"add_note","arguments":{"text":"beli susu"},"_meta":{…}}}
~~~

## Protokol ini terus berkembang
Versi 2026-07-28 menjadi **tanpa keadaan**: tiada lagi jabat tangan dahulu, sebaliknya setiap permintaan membawa versi protokol dan kebolehan klien dalam ‹_meta›. Versi 2025-11-25 dan sebelumnya perlu menghantar ‹initialize› dahulu untuk membuka sesi. Pelayan yang menyokong kedua-duanya paling serasi, dan begitulah projek 8 ditulis.

## Peringatan keselamatan
- Memasang pelayan pihak ketiga bermakna menjalankan kod orang lain pada komputer anda. Pasang yang dipercayai sahaja.
- Penerangan alat sendiri mungkin mengandungi arahan jahat.
- Dengan stdio, maklumat nyahpepijat tidak boleh dicetak ke output standard, kerana ia akan merosakkan mesej protokol.
!! MCP hanya menyeragamkan palam. Ia tidak menilai sama ada benda yang dipalamkan itu selamat.`,
      lab: { k: 'steps', title: 'Lihat satu perbualan MCP', ask: 'Dalam aplikasi AI anda berkata: “Tolong catat: hantar laporan hari Jumaat.” Klik “Langkah seterusnya” untuk melihat apa yang berlaku di belakang tabir.', steps: [
        ['Hos memulakan pelayan', 'Aplikasi menjalankan mengikut tetapan: python3 server.py\nSelepas itu kedua-dua pihak menggunakan input dan output standard, satu mesej JSON setiap baris.'],
        ['Klien: apa yang awak boleh buat?', '{"jsonrpc":"2.0","id":1,"method":"tools/list",\n "params":{"_meta":{"io.modelcontextprotocol/protocolVersion":"2026-07-28", …}}}'],
        ['Pelayan: saya boleh buat ini', '{"jsonrpc":"2.0","id":1,"result":{"resultType":"complete",\n "tools":[{"name":"add_note","description":"Simpan satu nota", "inputSchema":{…}}]}}'],
        ['Model memutuskan untuk guna alat', 'Hos memberi senarai alat kepada model. Model membaca ayat anda dan memutuskan untuk memanggil add_note.\nAplikasi bertanya: “Benarkan simpan nota?” Anda menekan Benarkan.'],
        ['Klien: sila jalankan', '{"jsonrpc":"2.0","id":2,"method":"tools/call",\n "params":{"name":"add_note","arguments":{"text":"Hantar laporan hari Jumaat"}, …}}'],
        ['Pelayan: sudah siap', '{"jsonrpc":"2.0","id":2,"result":{"resultType":"complete",\n "content":[{"type":"text","text":"Nota ke-3 disimpan"}],"isError":false}}\n\nModel menjawab: “Sudah dicatat, hantar laporan hari Jumaat.”'] ] },
      more: 'Projek 8: tulis pelayan MCP sendiri',
      terms: [['MCP', 'Model Context Protocol, yang membolehkan aplikasi AI menyambung alat dan data dengan cara yang seragam.'], ['Host, Client, Server', 'Tiga peranan MCP: aplikasi, penyambung, dan penyedia kebolehan.'], ['JSON-RPC', 'Format komunikasi yang menggunakan JSON untuk “panggil kaedah dan pulangkan hasil”.'], ['stdio', 'Input dan output standard, saluran program tempatan menghantar mesej.']],
      q: [
        S('Apakah nilai utama MCP?', ['Antara muka seragam: tulis alat sekali, banyak aplikasi AI boleh guna', 'Menambah parameter model supaya kebolehannya meningkat tanpa latihan semula', 'Memberi kuasa pengkomputeran percuma supaya syarikat kecil boleh menjalankan model besar', 'Menjamin secara automatik semua alat yang disambung selamat dan boleh dipercayai'], 'Menukar M × N sambungan kepada M + N.'),
        S('Dalam pelayan MCP yang menggunakan stdio, apa jadi jika anda print maklumat nyahpepijat?', ['Ia bercampur dengan mesej protokol dan merosakkan komunikasi', 'Ia ditulis ke log sistem secara automatik untuk disiasat kemudian', 'Ia muncul dalam tetingkap sembang pengguna', 'Tiada kesan, klien mengabaikannya secara automatik'], 'Maklumat nyahpepijat perlu ditulis ke stderr atau fail log.'),
        S('Sebelum memasang pelayan MCP tulisan orang yang tidak dikenali, anda patut:', ['Semak sumber dan kodnya, dan hadkan kebenarannya', 'Terus pasang, protokolnya sudah menjamin keselamatan', 'Pasang dahulu, jika seminggu tiada masalah, ia selamat', 'Beri hak pentadbir supaya tiada ralat'], 'Ia program yang berjalan pada mesin anda.')
      ]
    },
    {
      t: 'Prompt, RAG, fine-tune', hook: 'Ubah ayat, tambah bahan, ubah model: setiap satu lebih mahal daripada yang sebelumnya. Ikut urutan. Kebanyakan projek tidak sampai ke langkah terakhir.',
      body: R`
## Diagnosis dahulu, baru beri ubat
- Model **tidak jelas dengan keperluan**? Ubah prompt.
- Model **kurang pengetahuan**? Guna RAG atau alat.
- Model **tidak konsisten**, sudah banyak contoh tetapi gaya atau format masih tidak dipelajari? Pertimbangkan fine-tuning.

## Perbandingan tiga jalan

| | Kejuruteraan prompt | RAG | Fine-tuning |
| Apa yang berubah | Ayat | Bahan yang dilihat | Parameter model |
| Masa untuk berkesan | Beberapa minit | Beberapa hari | Beberapa hari hingga minggu |
| Perlu | Idea yang jelas | Bahan yang kemas | Beberapa ratus contoh berkualiti atau lebih |
| Kemas kini pengetahuan | Ubah prompt | Tukar bahan sahaja | Latih semula |
| Sesuai untuk | Permulaan hampir semua keadaan | Pengetahuan peribadi atau kerap berubah | Gaya tetap, format khas, kurangkan masa tindak balas |

## Fine-tuning secara jimat
**LoRA**: bekukan model asal dan latih sedikit parameter tambahan sahaja, selalunya kurang 1% daripada asal. **QLoRA** pula mengkuantumkan model asal, jadi satu kad grafik pengguna pun berpeluang melakukan fine-tuning model beberapa bilion parameter.
~~~
{"messages": [
  {"role": "user", "content": "Baju ini luntur tak?"},
  {"role": "assistant", "content": "Hai! Untuk pakaian gelap, kami cadangkan basuh berasingan dengan air sejuk pada kali pertama ya :)"}
]}
~~~
Perlu beberapa ratus contoh seperti ini, berkualiti tinggi dan gaya yang seragam.

## Ketiga-tiganya boleh digabungkan
Produk yang matang selalunya begini: model kecil yang di-fine-tune mengelaskan permintaan, RAG memberi pengetahuan, dan prompt yang ditulis teliti mengawal jawapan.

## Urutan memilih model
1. Guna model paling kuat dahulu untuk membuktikan kerja ini **boleh dibuat**.
2. Sediakan penilaian supaya tahu tahap yang mencukupi.
3. Kemudian cuba model lebih murah dan lihat berapa markah yang jatuh.
4. Permintaan mudah ke model kecil, yang sukar sahaja ke model besar.
!! Cuba “mencurah” dokumen syarikat ke dalam model melalui fine-tuning ialah kesilapan paling biasa. Fine-tuning lebih sesuai mengajar tingkah laku, bukan mengingati fakta dengan tepat.`,
      lab: { k: 'decide', title: 'Tiga soalan, satu cadangan', ask: 'Jawab dengan memikirkan projek anda sendiri.' },
      terms: [['LoRA', 'Kaedah fine-tuning cekap yang hanya melatih sedikit parameter tambahan.'], ['QLoRA', 'LoRA pada model yang dikuantumkan, lebih menjimatkan memori grafik.'], ['PEFT', 'Nama umum bagi kaedah fine-tuning yang cekap parameter.'], ['Lupa teruk (catastrophic forgetting)', 'Selepas fine-tuning untuk tugas baharu, kebolehan asal merosot dengan ketara.']],
      q: [
        S('Bot khidmat pelanggan tidak dapat menjawab tentang polisi yang diterbitkan minggu lepas. Apa patut dibuat?', ['Tambah polisi baharu ke dalam bahan carian', 'Fine-tune model dengan polisi baharu supaya ia ingat', 'Rendahkan suhu supaya ia menjawab lebih berhati-hati', 'Tunggu penyedia mengemas kini data latihan'], 'Ini kekurangan pengetahuan. Tambah bahan dan ia terus berkesan.'),
        S('Mengapa LoRA menjimatkan sumber?', ['Ia membekukan model asal dan hanya melatih sedikit parameter tambahan', 'Ia memadam separuh parameter asal dan melatih semula yang selebihnya', 'Ia tidak perlu data latihan, cukup satu penerangan', 'Ia membuat latihan sekali semasa inferens'], 'Parameter tambahan sangat kecil dan boleh ditukar bila-bila masa.'),
        O('Susun urutan wajar memilih cara bagi projek baharu', ['Tulis prompt yang baik dahulu', 'Tambah RAG jika kurang pengetahuan', 'Guna penilaian untuk mencari masalah yang tinggal', 'Jika masih belum cukup, pertimbangkan fine-tuning'], 'Mula dengan yang murah, dan biar data menentukan setiap langkah.')
      ]
    }
  ]
}, 'ms', 6);
