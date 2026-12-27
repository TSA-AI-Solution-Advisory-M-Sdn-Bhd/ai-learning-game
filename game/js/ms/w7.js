addWorld({
  name: 'Bab 7: Membina Projek', sub: 'Daripada folder kosong hingga produk yang boleh dilancarkan',
  boss: {
    name: 'Gangguan Sistem', say: '“Tapi di komputer awak boleh jalan, kan?”', win: 'Anda sudah pandai membina projek lengkap: persekitaran, struktur, versi, kunci, antara muka, ujian, pelancaran, pemantauan.',
    qs: [
      O('Apakah urutan yang wajar untuk membina projek dari kosong?', ['Cipta folder dan mulakan Git', 'Cipta persekitaran maya', 'Tulis .gitignore dan letak kunci dalam .env', 'Tulis versi terkecil yang boleh berjalan', 'Tambah ujian', 'Lancarkan', 'Pantau dan perbaiki'], 'Pastikan selamat dan boleh diundur dahulu, kemudian tambah fungsi sedikit demi sedikit.'),
      S('Anda tersalah commit kunci API dan push ke repositori awam. Apa yang perlu dibuat dahulu?', ['Terus batalkan kunci itu di platform, kemudian buat yang baharu', 'Terus commit sekali lagi dengan baris itu dipadam', 'Jadikan repositori peribadi supaya orang tidak nampak', 'Perhatikan bil beberapa hari, bertindak jika ada yang pelik'], 'Ia masih ada dalam sejarah, dan bot mungkin mengambilnya dalam beberapa minit. Batalkan dahulu, bersihkan kemudian.'),
      M('Apa yang perlu terus dipantau selepas projek AI dilancarkan?', ['Kualiti jawapan dan maklum balas pengguna', 'Kos', 'Masa tindak balas dan kadar ralat'], ['Kelajuan menaip pengaturcara', 'Panjang nama repositori'], 'Kualiti, kos, kelajuan dan kestabilan, keempat-empatnya perlu dilihat.')
    ]
  },
  levels: [
    {
      t: 'Ruang kerja', hook: 'Membuka tetingkap terminal hitam buat kali pertama memang menakutkan. Sebenarnya arahan yang biasa digunakan hanya belasan sahaja.',
      body: R`
## Alat yang perlu disediakan
- **Terminal**: Mac sudah ada aplikasi “Terminal”. Di Windows, guna PowerShell atau WSL.
- **Python**: bahasa paling biasa dalam bidang AI, sebaiknya 3.10 ke atas.
- **Penyunting kod**: VS Code, Cursor atau PyCharm, semuanya boleh.
- **Git**: mengurus versi kod, diterangkan dua tahap selepas ini.

## Arahan terminal yang paling biasa

| Arahan | Fungsi |
| ‹pwd› | Saya berada dalam folder mana |
| ‹ls› | Apa yang ada di sini |
| ‹cd folder› | Masuk ke folder, ‹cd ..› untuk naik satu tingkat |
| ‹mkdir nama› | Cipta folder baharu |
| ‹python3 main.py› | Jalankan program Python |

Tekan ‹Tab› untuk melengkapkan nama, ‹↑› untuk arahan sebelumnya, dan ‹Ctrl + C› untuk menghentikan program.

## Persekitaran maya: satu kotak alat setiap projek
Projek A perlu versi 1.0 sesuatu pustaka, projek B perlu 2.0. Jika dipasang bersama, berlaku pertembungan. **Persekitaran maya** memberi setiap projek kotak alatnya sendiri.
~~~
python3 -m venv .venv            # cipta
source .venv/bin/activate        # masuk (Mac, Linux)
.venv\Scripts\activate           # masuk (Windows)
pip install requests             # pasang pustaka
pip freeze > requirements.txt    # catat apa yang digunakan dan versinya
deactivate                       # keluar
~~~
**uv** ialah alat baharu yang makin popular. Ia menggabungkan semua kerja ini dan sangat pantas: ‹uv init›, ‹uv add requests›, ‹uv run main.py›.

> Persekitaran maya seperti set periuk berasingan bagi setiap masakan. Kuali untuk menumis cili tidak digunakan untuk memasak bubur manis.

## Membaca mesej ralat
Baca ralat **dari baris terakhir ke atas**: baris terakhir menyatakan apa yang silap, baris di atas menunjukkan fail dan baris mana.
- ‹ModuleNotFoundError›: pustaka belum dipasang, atau terlupa masuk ke persekitaran maya.
- ‹SyntaxError›: cara penulisan salah, biasanya tertinggal kurungan atau titik bertindih.
- ‹IndentationError›: inden tidak sejajar.
- ‹command not found›: belum dipasang, atau nama tersalah eja.
!! Jangan jalankan arahan yang anda tidak faham, terutamanya yang ada ‹rm -rf› atau ‹sudo›. Fahami maksud setiap bahagian dahulu.`,
      lab: { k: 'terminal', title: 'Terminal latihan: persekitaran pertama', ask: 'Taip arahan di sini. Komputer anda tidak terjejas.', set: 'env' },
      terms: [['Terminal', 'Tetingkap untuk mengendalikan komputer dengan arahan teks.'], ['Persekitaran maya', 'Set pustaka Python yang berasingan bagi setiap projek.'], ['pip dan uv', 'Alat untuk memasang dan mengurus pustaka Python.'], ['requirements.txt', 'Fail yang menyenaraikan pustaka projek dan versinya.'], ['Kebergantungan', 'Pustaka luar yang diperlukan untuk menjalankan projek.']],
      q: [
        S('Program melaporkan ‹ModuleNotFoundError: No module named requests›. Apakah yang paling mungkin?', ['Pustaka ini belum dipasang, atau anda belum masuk ke persekitaran maya', 'Ada ralat sintaks, tertinggal kurungan atau tanda petikan', 'Versi Python terlalu baharu dan tidak lagi menyokong cara ini', 'Komputer tiada internet, jadi modul tidak ditemui'], 'Lihat dahulu sama ada (.venv) muncul di hadapan baris arahan.'),
        S('Mengapa setiap projek perlu persekitaran maya sendiri?', ['Mengelakkan versi pustaka projek yang berbeza bertembung', 'Supaya program lebih laju dan kurang memori', 'Supaya orang lain tidak nampak kod dan kunci anda', 'Python mewajibkannya, jika tidak program tidak bermula'], 'Tidak saling mengganggu, dan orang lain mudah membina semula persekitaran anda.'),
        O('Susun langkah menyediakan persekitaran projek baharu', ['mkdir untuk mencipta folder', 'cd untuk masuk ke folder', 'Cipta persekitaran maya', 'Aktifkan persekitaran maya', 'Pasang pustaka yang diperlukan'], 'Jika urutannya salah, pustaka akan terpasang di tempat lain.')
      ]
    },
    {
      t: 'Struktur projek', hook: 'Struktur folder yang baik membolehkan anda mencari sesuatu sekali pandang, walaupun tiga bulan kemudian.',
      body: R`
## Struktur permulaan yang praktikal
~~~
my-ai-app/
├── README.md            apa ini dan cara menjalankannya
├── requirements.txt     senarai kebergantungan
├── .gitignore           fail yang tidak masuk ke repositori
├── .env.example         tetapan yang diperlukan (nama sahaja)
├── .env                 kunci sebenar (jangan commit)
├── app/                 program utama
│   ├── main.py          titik masuk
│   ├── config.py        membaca tetapan
│   ├── llm.py           semua kod yang memanggil model di sini
│   └── prompts/         templat prompt, diurus seperti kod
├── static/              halaman frontend
├── tests/               ujian automatik
├── evals/               soalan penilaian dan skrip markah
├── data/                data (fail besar tidak masuk Git)
└── Dockerfile           cara membungkus
~~~
Tidak perlu lengkap dari awal. Mulakan dengan ‹main.py› dan ‹README.md›, yang lain ditambah apabila perlu.

## Tiga prinsip
1. **Satu fail, satu tugas**. Kod yang memanggil model dikumpulkan dalam ‹llm.py›, jadi menukar model hanya perlu ubah satu tempat.
2. **Asingkan tetapan daripada kod**. Kunci, nama model dan port diletakkan dalam pemboleh ubah persekitaran.
3. **Prompt ialah sebahagian daripada kod**. Simpan sebagai fail berasingan supaya perubahannya direkodkan dan boleh diundur.

## README sekurang-kurangnya ada lima perkara
Apa ini, cara memasang, cara menjalankan, cara menguji, dan apa yang ada dalam setiap folder.
> Masuk ke dapur: pisau di rak pisau, garam di rak rempah, kuali di tepi dapur. Tidak perlu bertanya, terus boleh dicapai.

## Projek pembelajaran mesin perlu simpan lebih sedikit
- ‹notebooks/›: buku nota Jupyter untuk meneroka. Setelah jelas, pindahkan bahagian berguna ke dalam kod sebenar.
- ‹models/›: fail model yang sudah dilatih, dinamakan dengan nombor versi.
- Rekod eksperimen: data, parameter dan markah bagi setiap latihan.
!! Jangan commit data atau model bersaiz beberapa GB ke dalam Git. Letak dalam storan objek, atau guna alat seperti Git LFS dan DVC.`,
      lab: { k: 'sorter', title: 'Di mana patut diletak', ask: 'Letakkan setiap benda di tempat yang sesuai.', bins: ['app/', 'tests/ atau evals/', '.env', 'README.md', 'data/, di luar repositori'], items: [['Fungsi yang memanggil model', 0, 'Kumpulkan dalam app/llm.py.'], ['Kunci API', 2, 'Hanya dalam .env di mesin sendiri, atau tetapan rahsia platform pelancaran.'], ['Cara memulakan projek ini', 3, 'README ialah perkara pertama yang dilihat orang dalam repositori.'], ['Program yang menyemak pengiraan bayaran balik', 1, 'Ini ujian automatik.'], ['5 GB gambar latihan', 4, 'Git tidak sesuai untuk menyimpan fail besar.'], ['Templat prompt sistem', 0, 'Letak dalam app/prompts/ dan urus bersama kod.'], ['50 soalan standard dengan jawapan, dan skrip markah', 1, 'Ini set penilaian, letak dalam evals/.']] },
      terms: [['README', 'Buku panduan projek, fail pertama yang dilihat dalam repositori.'], ['Fail titik masuk', 'Tempat program mula berjalan, biasanya dipanggil main.py.'], ['Pemboleh ubah persekitaran', 'Nilai tetapan di luar program yang dibaca oleh program.'], ['Buku nota Jupyter', 'Alat meneroka yang membolehkan anda menulis kod sambil melihat hasil.']],
      q: [
        S('Mengapa semua kod yang memanggil model dikumpulkan dalam satu fail?', ['Menukar model, menambah cuba semula atau merekod kos hanya di satu tempat', 'Supaya model nampak semua kod dan menjawab lebih tepat', 'Python hanya membenarkan satu fail dalam projek menggunakan rangkaian', 'Setiap panggilan lebih murah selepas digabungkan'], 'Jika bertaburan di dua puluh tempat, setiap perubahan perlu dibuat dua puluh kali.'),
        S('Bagaimana cara terbaik mengurus templat prompt?', ['Simpan sebagai fail dan masukkan ke kawalan versi bersama kod', 'Tulis terus dalam fungsi di mana ia digunakan', 'Simpan dalam sejarah sembang sahaja dan cari apabila perlu', 'Tulis semula daripada ingatan setiap kali supaya ada idea baharu'], 'Apabila prompt berubah, tingkah laku berubah, jadi ia mesti boleh dijejaki.'),
        S('Apakah kegunaan ‹.env.example›?', ['Memberitahu orang tetapan yang perlu diisi, tanpa nilai sebenar', 'Menyimpan kunci sebenar, orang tidak perasan kerana namanya example', 'Program membacanya dahulu, jika tiada baru mencari .env', 'Menerangkan gaya kod dan struktur folder sebagai ganti README'], 'Rakan baharu menyalinnya, menamakannya .env, dan mengisi nilai sendiri.')
      ]
    },
    {
      t: 'Git: mesin masa', hook: 'Jika rosak boleh undur, beberapa orang boleh mengubah serentak, dan setiap perubahan diketahui siapa yang buat dan mengapa.',
      body: R`
## Tiga tempat
1. **Kawasan kerja**: fail yang sedang anda sunting.
2. **Staging**: perubahan yang dipilih untuk disimpan (‹git add›).
3. **Repositori**: titik simpanan rasmi (‹git commit›).

Selepas itu boleh push ke repositori jauh seperti GitHub (‹git push›).
> Kawasan kerja ialah meja, staging ialah memasukkan ke dalam kotak, commit ialah menutup dan melabel kotak, push ialah menghantarnya ke gudang.

## Arahan yang digunakan setiap hari
~~~
git init                        # mula mengurus folder ini
git status                      # keadaan sekarang (semak ini jika tidak pasti)
git add main.py                 # pilih perubahan
git commit -m "Tambah streaming"   # simpan
git log --oneline               # lihat sejarah
git diff                        # lihat apa yang berubah
git push                        # muat naik ke repositori jauh
git pull                        # ambil perubahan orang lain
~~~

## Cawangan: dunia selari
Mahu mencuba fungsi baharu tetapi takut rosak? Buka satu **cawangan**. Jika berjaya, gabungkan semula. Jika gagal, buang sahaja.
~~~
git switch -c add-rag           # cipta cawangan dan tukar kepadanya
git switch main                 # kembali ke cawangan utama
git merge add-rag               # gabungkan hasilnya
~~~
Dalam pasukan, biasanya dibuat **Pull Request (PR)** di GitHub. Rakan menyemak, ujian automatik lulus, kemudian baru digabungkan.

## Konflik
Dua orang mengubah baris yang sama dan Git tidak tahu mahu ikut siapa, jadi ia menandakan tempat itu untuk anda pilih. Buka fail, simpan kandungan yang betul, padam penanda, dan commit sekali lagi.

## Tabiat baik
- Satu commit satu perkara, dan mesejnya menerangkan “mengapa”.
- Commit dalam langkah kecil, setiap kali siap satu bahagian.
- Commit dahulu sebelum meminta AI menulis kod, supaya sentiasa boleh undur.
!! ‹git reset --hard› dan ‹git push --force› boleh menghilangkan kerja selama-lamanya. Fikir dahulu sebelum menjalankannya. Pengguna baharu elakkan dahulu.`,
      lab: { k: 'terminal', title: 'Terminal latihan: commit pertama', ask: 'Ikut tugas dan lalui seluruh proses, daripada mula hingga menggabungkan cawangan.', set: 'git' },
      terms: [['Git', 'Alat kawalan versi yang merekodkan setiap perubahan fail.'], ['Commit', 'Titik simpanan yang ada penerangan.'], ['Cawangan (branch)', 'Garis pembangunan berasingan yang tidak menjejaskan yang lain.'], ['Pull Request', 'Permintaan menggabungkan cawangan ke cawangan utama, untuk disemak orang lain.'], ['Konflik', 'Dua perubahan bertindih, dan manusia perlu memilih yang mana disimpan.']],
      q: [
        O('Susun langkah memuat naik satu perubahan ke GitHub', ['Ubah fail', 'git add', 'git commit', 'git push'], 'Sunting, pilih, simpan, muat naik.'),
        S('Tidak pasti keadaan sekarang. Apa yang dijalankan dahulu?', ['git status', 'git push --force', 'git reset --hard', 'rm -rf .git'], 'Ia hanya melihat dan tidak mengubah apa-apa, malah mencadangkan langkah seterusnya.'),
        S('Anda mahu mencuba idea yang mungkin merosakkan projek. Apakah cara terbaik?', ['Cipta cawangan baharu', 'Terus ubah cawangan utama', 'Padam repositori dahulu', 'Tutup Git'], 'Jika rosak, tukar semula ke cawangan utama.')
      ]
    },
    {
      t: 'Menjaga kunci', hook: 'Satu kunci API yang bocor boleh menyebabkan bil yang sangat besar dalam satu malam. Tahap ini pendek, tetapi ikut setiap peraturannya.',
      body: R`
## Empat peraturan tegas
1. Kunci **tidak ditulis dalam kod**.
2. Kunci **tidak di-commit ke Git**.
3. Kunci **tidak diletak di frontend**. Apa sahaja dalam halaman web boleh dilihat dengan menekan F12.
4. Kunci **tidak dihantar dalam sembang, tangkapan skrin atau tiket**.

## Cara yang betul
**Langkah 1**: cipta fail ‹.env› di folder utama projek:
~~~
AI_API_KEY=ganti-dengan-kunci-sebenar-anda
AI_MODEL=claude-opus-5-6
~~~
**Langkah 2**: tulis dalam ‹.gitignore› supaya Git mengabaikannya:
~~~
.env
.venv/
__pycache__/
data/
~~~
**Langkah 3**: program membacanya daripada pemboleh ubah persekitaran:
~~~
import os
key = os.environ.get("AI_API_KEY")
if not key:
    raise SystemExit("AI_API_KEY tiada, lihat .env.example")
~~~
Perhatian: Python tidak membaca ‹.env› secara automatik. Guna pustaka seperti ‹python-dotenv›, atau tulis beberapa baris untuk memuatkannya.

## Bagaimana dengan frontend
Pelayar → **backend anda** (menyimpan kunci) → servis AI. Pengguna hanya bercakap dengan backend anda, dan backend boleh mengehadkan penggunaan setiap orang.

## Perlindungan tambahan
- Tetapkan **had perbelanjaan bulanan** dan amaran di platform.
- Guna kunci berbeza untuk pembangunan dan produksi.
- Beri kebenaran yang perlu sahaja, dan tukar kunci secara berkala.
- Semasa melancarkan, guna fungsi “secrets” atau “environment variables” platform.
- Sesetengah platform menyokong log masuk pelayar atau kelayakan sementara, jadi kunci tidak perlu disimpan lama.

## Jika kunci bocor
**Terus batalkan dan ganti**, semak rekod penggunaan, kemudian bersihkan sejarah. Memadamnya dalam commit baharu tidak cukup, kerana ia masih boleh ditemui dalam rekod lama.
!! Tulis ‹.gitignore› dahulu, baru letak kunci. Jika terbalik, ia mudah bocor pada commit pertama.`,
      lab: { k: 'sorter', title: 'Boleh masuk repositori awam?', ask: 'Tentukan tempat setiap benda.', bins: ['Boleh di-commit', 'Jangan sekali-kali di-commit'], items: [['.env', 1, 'Ada kunci sebenar di dalamnya.'], ['.env.example', 0, 'Hanya nama pemboleh ubah, tiada nilai sebenar.'], ['requirements.txt', 0, 'Orang lain memerlukannya untuk memasang kebergantungan.'], ['senarai-pelanggan.csv', 1, 'Melibatkan maklumat peribadi.'], ['.gitignore', 0, 'Ia memang patut di-commit.'], ['Folder .venv', 1, 'Saiznya besar dan berbeza pada setiap komputer. Bina semula daripada senarai kebergantungan.'], ['config.py yang mengandungi kata laluan pangkalan data', 1, 'Pindahkan kata laluan ke pemboleh ubah persekitaran dahulu, baru commit kod.'], ['Folder tests', 0, 'Ujian ialah sebahagian projek, tetapi jangan letak data pengguna sebenar.']] },
      terms: [['Kunci API', 'Rentetan aksara yang membuktikan identiti dan digunakan untuk bil. Anggap seperti kata laluan.'], ['.env', 'Fail yang menyimpan pemboleh ubah persekitaran mesin ini. Jangan di-commit.'], ['.gitignore', 'Senarai yang memberitahu Git fail mana perlu diabaikan.'], ['Penggiliran kunci', 'Menukar kunci secara berkala atau selepas bocor.']],
      q: [
        S('Aplikasi web perlu memanggil AI. Di mana kunci patut diletakkan?', ['Pemboleh ubah persekitaran di pelayan backend', 'Dalam JavaScript halaman web', 'Dalam komen HTML', 'Dalam cache pelayar pengguna'], 'Semua yang ada di frontend adalah terbuka.'),
        S('Semasa menulis ‹.env› dalam .gitignore, anda dapati ia sudah lama di-commit. Apa lagi yang perlu dibuat?', ['Berhenti menjejaki fail itu dan ganti kunci di dalamnya', 'Tiada, menulisnya dalam .gitignore akan membersihkan sejarah secara automatik', 'Tukar nama fail dan commit sekali lagi supaya orang tidak jumpa', 'Tiada, selagi repositori kini peribadi'], '.gitignore tidak berkesan pada fail yang sudah dijejaki, dan nilai lama masih ada dalam sejarah.'),
        M('Amalan manakah mengurangkan kerugian jika kunci bocor?', ['Menetapkan had perbelanjaan', 'Mengasingkan pembangunan dan produksi', 'Menukar secara berkala'], ['Seluruh syarikat berkongsi satu kunci', 'Menulisnya dalam README supaya mudah dicari'], 'Anggap ia pasti bocor suatu hari nanti, dan hadkan kerugian lebih awal.')
      ]
    },
    {
      t: 'Frontend dan backend', hook: 'Frontend ialah ruang kedai, backend ialah dapur, pangkalan data ialah stor. Satu soalan melalui semuanya.',
      body: R`
## Tiga lapisan
- **Frontend**: halaman yang dilihat pengguna. HTML untuk kandungan, CSS untuk gaya, JavaScript untuk tindakan. Projek lebih besar menggunakan rangka kerja seperti React atau Vue.
- **Backend**: mengendalikan permintaan, menyimpan kunci dan memanggil model. Python sering guna **FastAPI**, JavaScript sering guna Node.js atau Next.js.
- **Pangkalan data**: menyimpan pengguna, perbualan dan bahan. Untuk permulaan guna **SQLite** (hanya satu fail). Untuk kegunaan sebenar, **PostgreSQL** sering dipilih.

## HTTP: cara kedua-duanya bercakap
- ‹GET›: mengambil sesuatu. ‹POST›: menghantar sesuatu.
- Kod status: 200 berjaya, 400 permintaan salah, 401 belum log masuk, 404 tidak ditemui, 429 terlalu kerap, 500 ralat pelayan.

## Backend yang paling kecil
~~~
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Ask(BaseModel):
    question: str

@app.post("/api/chat")
def chat(body: Ask):
    answer = ask_model(body.question)   # daripada llm.py anda
    return {"answer": answer}
~~~
Jalankan dan buka ‹/docs› untuk melihat dokumentasi antara muka yang dijana secara automatik.

## Mahu lihat hasil dengan cepat
Tidak mahu menulis frontend? Dengan **Streamlit** atau **Gradio**, belasan baris Python sudah menghasilkan halaman dengan kotak input. Sesuai untuk demo dan alat dalaman.

## Yang mesti dibuat dengan baik oleh backend
1. **Semak input**: panjang, jenis, kosong atau tidak.
2. **Had kadar**: berapa kali seminit bagi seorang, supaya bil tidak melambung.
3. **Had masa dan ralat**: jika model tidak bertindak balas, beri pengguna ayat yang jelas, bukan halaman kosong.
4. **Penstriman**: hantar teks sedikit demi sedikit ke frontend dengan SSE.
5. **Cegah XSS**: paparkan output model sebagai teks biasa, jangan masukkan terus sebagai HTML.

## Menjadikan halaman web sebuah aplikasi: PWA
PWA ialah halaman web yang boleh dipasang dan digunakan tanpa internet, tanpa perlu gedung aplikasi. Permainan ini ialah satu contoh. Buka folder ‹game› dan anda akan nampak tiga perkara:
- **Manifest** ‹manifest.webmanifest›: nama, ikon dan warna aplikasi.
- **Service Worker** ‹sw.js›: pembantu kecil di antara halaman dan rangkaian. Ia menyimpan salinan fail pada peranti dan menggunakannya apabila tiada internet.
- **HTTPS**: laman awam memerlukannya sebelum boleh dipasang. ‹localhost› di komputer sendiri dikecualikan.

Yang boleh digunakan di luar talian hanyalah antara muka dan kandungan yang disimpan. Bertanya kepada model besar tetap memerlukan internet.

> Pelanggan (frontend) tidak boleh masuk ke dapur mengambil pisau (kunci). Mereka memesan, pelayan menyampaikan, dan dapur menghantar makanan yang siap.`,
      lab: { k: 'steps', title: 'Ikuti perjalanan satu soalan', ask: 'Pengguna menaip “Esok nak pakai baju apa?” di halaman web dan menekan Hantar.', steps: [
        ['Pelayar', 'Menyemak input tidak kosong, memaparkan “Sedang berfikir”, kemudian menghantar:\nPOST /api/chat  {"question":"Esok nak pakai baju apa?"}'],
        ['Backend: di pintu masuk', 'Sudah log masuk? ✓  Panjang sesuai? ✓  Kali ke berapa minit ini? Kali ke-2, belum melebihi had ✓'],
        ['Backend: menyediakan konteks', 'Mengambil bandar pengguna dan beberapa pusingan perbualan terakhir daripada pangkalan data, menyemak cuaca esok, dan menyusun prompt.'],
        ['Backend → servis AI', 'Menghantar permintaan dengan kunci (hanya ada di backend), dengan had masa 30 saat.'],
        ['Servis AI → backend → pelayar', 'Jawapan mengalir balik sedikit demi sedikit. Backend memajukannya, dan pengguna terus nampak teks.'],
        ['Penutup', 'Menyimpan pusingan ini dalam pangkalan data serta merekod token dan masa yang digunakan. Jika ralat, ditulis ke log untuk disiasat.'] ] },
      more: 'Projek 10: templat laman web AI lengkap',
      terms: [['PWA', 'Progressive web app: halaman web yang boleh dipasang seperti aplikasi dan dibuka walaupun tiada internet.'], ['Frontend dan backend', 'Frontend ialah antara muka pengguna, backend mengurus logik, data dan kunci.'], ['FastAPI', 'Rangka kerja backend Python yang popular dan menjana dokumentasi antara muka secara automatik.'], ['Kod status HTTP', 'Nombor yang menerangkan hasil permintaan, contohnya 200, 404, 500.'], ['SSE', 'Teknik pelayan menghantar teks berterusan ke pelayar, sering digunakan untuk penstriman.'], ['XSS', 'Serangan yang menyelitkan skrip jahat ke dalam kandungan halaman web.'], ['Had kadar', 'Mengehadkan bilangan permintaan dalam satu tempoh.']],
      q: [
        S('Mengapa pelayar tidak dibenarkan terus memanggil servis AI?', ['Kunci akan terdedah dan penggunaan tidak dapat dikawal', 'Peraturan keselamatan pelayar melarang semua laman web luar', 'Servis AI hanya menerima permintaan daripada Python', 'Pelayar terlalu perlahan, jadi jawapan menjadi pendek'], 'Backend ialah tempat menyimpan kunci dan menguatkuasakan peraturan.'),
        S('Antara muka memulangkan 401. Apa maksudnya?', ['Pengesahan identiti gagal', 'Terlalu banyak permintaan, dihadkan', 'Ralat dalaman pelayan', 'Halaman yang dicari tidak wujud'], 'Semak status log masuk atau kunci.'),
        S('Bagaimana jawapan model patut dipaparkan di halaman web?', ['Sebagai teks biasa, atau ditapis dahulu demi keselamatan', 'Terus dimasukkan ke innerHTML', 'Dijalankan sebagai skrip', 'Disimpan sebagai .exe'], 'Output model mungkin mengandungi kod jahat, jadi jangan dipercayai.')
      ]
    },
    {
      t: 'Ujian dan evals', hook: '“Saya cuba beberapa kali, rasa okey” tidak dikira. Tanpa penilaian, setiap perubahan prompt seperti berjudi.',
      body: R`
## Ujian biasa: betul tetap betul, salah tetap salah
~~~
def test_discount():
    assert price_after_discount(100, 0.2) == 80
~~~
Jalankan dengan ‹pytest›. Tulis ujian untuk semua kod yang **hasilnya pasti** (pengiraan, penghuraian, semakan kebenaran). Semasa menguji, guna jawapan model palsu sebagai ganti panggilan sebenar. Laju dan percuma.

## Evals: memberi markah kepada perkara yang tidak pasti
Jawapan model sedikit berbeza setiap kali, jadi tidak boleh sekadar menyemak “sama”. Caranya ialah menyediakan satu set soalan dan melihat markah keseluruhan.

**Langkah 1, kumpul soalan**. Mula dengan 20 hingga 50 soalan sebenar, termasuk soalan biasa, soalan sukar, soalan yang patut ditolak, dan soalan yang pernah dijawab salah.

**Langkah 2, pilih cara memberi markah**. Jika cara di atas sudah cukup, jangan guna yang di bawah:
1. **Semakan kod**: adakah mengandungi nombor tertentu, JSON sah, kategori betul? Paling laju dan stabil.
2. **Model sebagai juri**: beri kriteria yang jelas dan minta model lain memberi markah. Laraskan dahulu dengan markah manusia.
3. **Semakan manusia**: paling boleh dipercayai dan paling mahal. Guna untuk semakan rawak dan penentukuran.

**Langkah 3, jalankan setiap kali ada perubahan** dan bandingkan dengan versi lepas:
~~~
Versi   Kadar lulus   Purata kos   Purata masa
v1      72%           $0.0044      3.2 s
v2      86%           $0.0048      3.4 s    ← guna ini
v3      87%           $0.0134      9.8 s    ← baik sedikit sahaja, tidak berbaloi
~~~

## Kitaran
Lihat contoh gagal → cari punca yang sama → ubah satu perkara → jalankan semula → tambah kegagalan baharu ke set soalan.
> Set soalan seperti buku kesilapan. Makin lama makin tebal, dan anda tidak jatuh ke lubang yang sama dua kali.

!! Model yang menjadi juri mungkin berat kepada jawapan yang lebih panjang atau yang diletakkan dahulu. Kocok urutannya, dan minta ia menulis alasan sebelum memberi markah.`,
      lab: { k: 'evals', title: 'Patutkah prompt baharu dilancarkan', ask: 'Keputusan dua versi prompt bagi 8 soalan. Lihat jumlah dahulu, kemudian setiap soalan, baru buat keputusan.' },
      more: 'Projek 9: alat penilaian',
      terms: [['Ujian unit', 'Program yang menyemak sama ada sebahagian kecil kod berfungsi seperti dijangka.'], ['Evals (penilaian)', 'Mengukur kualiti sistem AI dengan satu set soalan dan kriteria markah.'], ['Juri LLM', 'Menggunakan model untuk memberi markah kepada jawapan model lain mengikut kriteria.'], ['Regresi (kemerosotan)', 'Perubahan yang merosakkan fungsi yang dahulunya elok.'], ['Mock', 'Menggunakan pengganti palsu bagi servis sebenar semasa menguji.']],
      q: [
        S('Untuk menyemak “adakah model mengeluarkan tarikh dalam format yang betul”, apa digunakan dahulu?', ['Semakan kod', 'Mesyuarat tiga pakar', 'Model sebagai juri', 'Ikut perasaan'], 'Jika kod boleh menentukannya, jangan guna cara yang lebih mahal dan kurang stabil.'),
        S('Markah prompt baharu naik daripada 80% ke 84%, tetapi “soalan yang patut ditolak” jatuh daripada 100% ke 60%. Apa patut dibuat?', ['Jangan lancarkan, baiki bahagian penolakan dahulu', 'Terus lancarkan, jumlah lebih tinggi bermakna lebih baik', 'Buang kategori ini kerana ia menurunkan markah', 'Guna dua versi bergilir-gilir untuk purata'], 'Jumlah markah boleh menyembunyikan kemerosotan kategori kritikal, jadi lihat mengikut kategori.'),
        S('Mengapa ujian automatik menggunakan jawapan model palsu?', ['Laju, percuma, dan hasilnya stabil', 'Model sebenar tidak boleh digunakan dalam persekitaran ujian', 'Jawapan palsu lebih menunjukkan tahap model daripada yang sebenar', 'Supaya penilaian tidak diperlukan lagi'], 'Panggilan sebenar diserahkan kepada evals.')
      ]
    },
    {
      t: 'Bungkus dan lancar', hook: '“Tapi di komputer saya boleh!” Docker dan pelancaran automatik wujud untuk menamatkan ayat ini.',
      body: R`
## Docker: bungkus sekali dengan persekitarannya
**Imej** ialah program yang dibungkus bersama persekitarannya. **Kontena** ialah imej yang sedang berjalan. Di mana-mana mesin pun sama.
~~~
FROM python:3.13-slim              # mula daripada sistem kecil
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["python", "server.py"]        # arahan mula
~~~
~~~
docker build -t my-app .
docker run -p 8000:8000 --env-file .env my-app
~~~
> Seperti kontena kapal: apa pun isinya, pelabuhan dan lori mengendalikannya dengan cara yang sama.

Ingat untuk menulis ‹.dockerignore› supaya ‹.env› dan ‹.venv› tidak turut dibungkus.

## Di mana hendak dilancarkan

| Cara | Sesuai untuk | Contoh |
| Hos frontend dan full-stack | Halaman web, antara muka kecil | Vercel, Netlify, Cloudflare |
| Platform kontena | Aplikasi yang ada backend | Railway, Render, Fly.io, Cloud Run |
| Pelayan awan | Kawalan penuh | Alibaba Cloud, Tencent Cloud, AWS, Azure |
| Platform GPU | Menjalankan model sendiri | GPU di setiap awan, Modal, Hugging Face |
Aplikasi yang hanya memanggil API **tidak perlu GPU**. Pelayan paling murah sudah cukup.

## Menjalankan model terbuka sendiri
- Komputer peribadi: **Ollama** atau **LM Studio**, muat turun dan terus berbual.
- Perkhidmatan sebenar: **vLLM** atau **SGLang**, cekap melayan ramai orang serentak.

## CI/CD: semak dan lancar secara automatik
**Continuous integration (CI)**: setiap commit menjalankan ujian secara automatik. **Continuous deployment (CD)**: jika lulus, terus dilancarkan. GitHub Actions ialah pilihan biasa.

## Melancarkan dengan selamat
1. Lancarkan ke **persekitaran ujian** dahulu dan cuba sendiri.
2. **Pelancaran berperingkat**: beri kepada 5% pengguna dahulu dan lihat metriknya.
3. Sediakan **pengunduran satu klik**.
!! Semak sebelum melancarkan: tiada kunci yang terbungkus, HTTPS dihidupkan, had penggunaan ditetapkan, halaman ralat tidak mendedahkan maklumat dalaman, dan anda tahu cara mengundur.`,
      lab: { k: 'terminal', title: 'Terminal latihan: bungkus dan jalankan', ask: 'Masukkan aplikasi ke dalam kontena, kemudian mulakan.', set: 'docker' },
      terms: [['Docker', 'Alat yang membungkus program bersama persekitarannya.'], ['Imej dan kontena', 'Imej ialah templat yang siap dibungkus, kontena ialah yang sedang berjalan.'], ['CI/CD', 'Proses ujian automatik dan pelancaran automatik.'], ['Pelancaran berperingkat', 'Membiarkan sebahagian kecil pengguna mencuba versi baharu dahulu.'], ['Ollama', 'Alat untuk menjalankan model terbuka dengan mudah di komputer peribadi.'], ['vLLM', 'Rangka kerja berkapasiti tinggi untuk menyediakan model besar sebagai perkhidmatan.']],
      q: [
        S('Apakah masalah utama yang diselesaikan oleh Docker?', ['Persekitaran berbeza apabila bertukar mesin', 'Menulis kod terlalu perlahan dan perlu autolengkap', 'Jawapan model kurang tepat dan perlu lebih bahan', 'Beberapa orang mengubah kod serentak dan saling menimpa'], 'Kebergantungan dan sistem dibungkus bersama, jadi sama di mana-mana.'),
        S('Aplikasi anda hanya memanggil API model orang lain. Perlukah pelayannya ada GPU?', ['Tidak perlu', 'Sekurang-kurangnya 8', 'Mesti ada, jika tidak tidak boleh ke internet', 'Pada waktu malam sahaja'], 'Pengiraan dibuat pada mesin mereka.'),
        O('Susun langkah melancarkan versi baharu dengan selamat', ['Ujian automatik lulus', 'Lancarkan ke persekitaran ujian', 'Pelancaran kepada sebahagian kecil pengguna', 'Perhatikan metrik', 'Buka kepada semua'], 'Jika mana-mana langkah tidak kena, undur.')
      ]
    },
    {
      t: 'Selepas lancar', hook: 'Pelancaran bukan penamat. Pengguna sebenar akan bertanya perkara yang tidak pernah anda bayangkan.',
      body: R`
## Rekod setiap panggilan
Masa, pengguna (tanpa identiti), versi prompt, model, token input dan output, tempoh, sebab berhenti, kos, penilaian pengguna. Barulah kejadian boleh dibina semula apabila ada masalah.
Bagi permintaan berbilang langkah, guna **trace** untuk menghubungkan setiap langkah: berapa lama carian, alat mana yang gagal. Piawaian biasa ialah OpenTelemetry, dan ada juga alat khas seperti Langfuse dan LangSmith.

## Empat jenis metrik yang dipantau
- **Kualiti**: kadar suka, kadar diserahkan kepada manusia, markah sampel.
- **Kelajuan**: **masa token pertama (TTFT)** dan jumlah masa. Lihat **P95**, iaitu selambat mana 5% yang paling lambat. Purata boleh menipu.
- **Kos**: setiap panggilan, setiap pengguna, setiap tugas yang siap.
- **Kestabilan**: kadar ralat, kadar tamat masa, bilangan kali dihadkan.

## Urutan menjimatkan wang
1. **Buang input yang tidak berguna**: sejarah terlalu panjang, bahan tidak berkaitan.
2. **Prompt caching**: letak kandungan tetap di depan.
3. **Pemprosesan kelompok**: guna antara muka batch untuk tugas yang tidak mendesak, selalunya ada diskaun.
4. **Pengagihan**: soalan mudah ke model kecil.
5. **Hadkan panjang output**: output biasanya lebih mahal daripada input.
6. **Cache jawapan**: soalan yang sama sebiji terus dipulangkan jawapan lama.

Buat tiga yang pertama dahulu. Hampir tiada kesan pada kualiti.

## Cara menjadi lebih laju
- Hidupkan penstriman, paling terasa bezanya.
- Jalankan serentak langkah yang boleh selari.
- Kurangkan ulang-alik dan pendekkan prompt.
- Guna model yang lebih kecil atau laju, dan sahkan kualitinya dengan evals.

## Data akan berubah
Cara pengguna bertanya, produk dan peraturan semuanya berubah. Ini dipanggil **drift**. Setiap minggu baca beberapa puluh perbualan sebenar dan tambah kegagalan baharu ke set penilaian. Apabila menaik taraf model, jalankan penilaian dahulu sebelum bertukar.
!! Log mungkin mengandungi maklumat peribadi. Buang nama, nombor telefon dan nombor kad pengenalan dahulu, dan tetapkan tempoh simpanan serta siapa yang boleh melihatnya.`,
      lab: { k: 'cost', title: 'Berapa jimat dengan cache dan pengagihan', ask: 'Pada kos asas, tambah kadar cache dan peratus yang dihantar ke model kecil. Bacaan cache dianggarkan 10% daripada harga input. Kos menulis ke cache tidak termasuk.', more: true },
      terms: [['Kebolehcerapan', 'Kebolehan memahami keadaan dalaman sistem melalui log, metrik dan trace.'], ['Trace', 'Rekod yang menghubungkan semua langkah bagi satu permintaan.'], ['TTFT', 'Masa dari permintaan dihantar hingga perkataan pertama kelihatan.'], ['P95', '95% permintaan lebih laju daripada nilai ini. Ia menunjukkan bahagian yang paling lambat.'], ['Drift', 'Data sebenar berubah mengikut masa dan menyebabkan prestasi merosot.'], ['LLMOps', 'Amalan melancarkan, memantau dan memperbaiki aplikasi model besar secara berterusan.']],
      q: [
        S('Anda mahu pengguna rasa lebih laju. Apakah cara paling mudah dan berkesan?', ['Output penstriman', 'Besarkan tulisan', 'Panjangkan had masa', 'Tambah prompt sistem'], 'Jumlah masa sama, tetapi teks kelihatan dalam masa sesaat.'),
        S('Purata tindak balas 2 saat, P95 ialah 15 saat. Apa maksudnya?', ['Sebahagian kecil pengguna menunggu sangat lama', 'Kebanyakan pengguna menunggu kira-kira 15 saat', 'Purata salah dikira, sepatutnya lebih 8 saat', '95% permintaan gagal'], 'Purata menyembunyikan ekornya, jadi siasat bahagian yang lambat secara khusus.'),
        S('Anda mahu mengurangkan kos hampir tanpa menjejaskan kualiti. Apa dibuat dahulu?', ['Buang konteks yang tidak berguna dan manfaatkan prompt caching', 'Terus tukar ke model paling kecil supaya kos paling rendah', 'Tutup log dan pemantauan untuk mengurangkan beban', 'Tetapkan suhu kepada 0 supaya setiap jawapan lebih murah'], 'Buat pengoptimuman yang tiada kesan sampingan dahulu, kemudian baru pertimbangkan pilihan lain.')
      ]
    }
  ]
}, 'ms', 7);
