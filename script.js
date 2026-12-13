const $ = id => document.getElementById(id);
const halaman = document.body.dataset.page;
const ambil = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const simpan = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

/* ===== 1. Data materi tutorial (dipakai semua halaman untuk hitung progres) ===== */
const materi = [
  {j:"Memasang dan menghapus paket", img:"paket-01.png", alt:"Terminal menjalankan zypper install", r:"zypper adalah pengelola paket openSUSE: install untuk memasang, remove untuk menghapus.", k:"sudo zypper refresh\nzypper search htop\nsudo zypper install htop\nsudo zypper remove htop", o:"zypper menampilkan daftar paket yang akan dipasang lalu meminta konfirmasi (y/n). Jelaskan output milikmu."},
  {j:"Mencari dan memperbarui paket", img:"paket-02.png", alt:"Terminal menjalankan zypper update", r:"Lihat detail paket dengan info, perbarui semua paket dengan update.", k:"zypper info htop\nsudo zypper update", o:"info menampilkan versi, ukuran, dan repositori paket. Jelaskan output milikmu."},
  {j:"Mengenal pengguna dan group", img:"pengguna-01.png", alt:"Terminal menjalankan perintah id dan groups", r:"Setiap pengguna punya UID dan tergabung dalam satu atau beberapa group.", k:"id\ngroups\nsudo useradd -m budi\nsudo passwd budi", o:"id menampilkan uid, gid, dan daftar group. Jelaskan output milikmu."},
  {j:"Memakai sudo", img:"sudo-01.png", alt:"Terminal menjalankan sudo whoami", r:"sudo menjalankan satu perintah dengan hak root.", k:"whoami\nsudo whoami", o:"Perintah kedua mencetak root. Setahuku di openSUSE sudo meminta kata sandi root, bukan kata sandi penggunamu; buktikan di mesinmu."},
  {j:"Melihat proses: ps dan top", img:"proses-01.png", alt:"Terminal menjalankan ps dan top", r:"ps memotret proses saat ini, top menampilkannya langsung. Keluar dari top dengan tombol q.", k:"ps aux | head\ntop", o:"Kolom PID adalah nomor proses, %CPU dan %MEM adalah pemakaian sumber daya. Jelaskan output milikmu."},
  {j:"Menghentikan proses: kill", img:"proses-02.png", alt:"Terminal menjalankan kill", r:"kill mengirim sinyal ke proses berdasarkan PID. Ganti PID dengan nomor dari ps.", k:"sleep 300 &\nps | grep sleep\nkill PID\nkill -9 PID", o:"kill biasa meminta proses berhenti baik-baik, kill -9 memaksa. Jelaskan hasilmu."}
];

/* ===== 2. Kameleon (SVG buatan sendiri) dan warnanya ===== */
const SVG = `<svg viewBox="0 0 120 70" role="img"><g stroke="#1f2123" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M26 46c-12 0-16-14-8-18s16 0 13 8c-2 6-9 4-8 0" fill="none" stroke-width="5" style="stroke:var(--aksen)"/><path d="M48 54v10M72 54v10" style="stroke:var(--aksen)" stroke-width="6"/><ellipse cx="58" cy="40" rx="34" ry="18" style="fill:var(--aksen)"/><path d="M70 26c6-12 22-14 30-6 6 6 4 16-4 18l-26 2z" style="fill:var(--aksen)"/><circle cx="92" cy="26" r="6" fill="#fff"/><circle cx="93" cy="26" r="2.5" fill="#1f2123"/></g></svg>`;
function warnai() {
  const p = ambil("selesai", []).length / materi.length;
  document.documentElement.style.setProperty("--aksen", `hsl(${20 + p * 140} ${p * 70}% 42%)`);
  document.querySelectorAll(".kameleon").forEach(e => { e.innerHTML = SVG; e.firstChild.setAttribute("aria-label", `Kameleon, ${Math.round(p * 100)} persen berwarna`); });
  if ($("progres-beranda")) $("progres-beranda").textContent = `Progres belajar: ${ambil("selesai", []).length} dari ${materi.length} materi selesai.`;
}

/* ===== 3. Navbar, footer, sumber rujukan (semua halaman) ===== */
const menu = [["beranda","index.html","Beranda"],["profil","profil.html","Profil"],["os","sistem-operasi.html","Arsitektur"],["instalasi","instalasi.html","Instalasi"],["tutorial","tutorial.html","Tutorial"],["rekomendasi","rekomendasi.html","Rekomendasi"],["tentang","tentang.html","Tentang"]];
$("navbar").innerHTML = `<div class="wrap"><a class="logo" href="index.html"><span class="kameleon mini"></span>Leap 15.0 untuk Pemula</a><button class="menu" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Utama">${menu.map(([k,h,t]) => `<a href="${h}" ${k===halaman?'class="aktif" aria-current="page"':""}>${t}</a>`).join("")}</nav></div>`;
document.querySelector(".menu").onclick = e => { const b = $("nav").classList.toggle("buka"); e.target.setAttribute("aria-expanded", b); };
$("footer").innerHTML = `<div class="wrap">Anugrah Firmansyah Ridwan &middot; NIM 102250006 &middot; Kelompok 4 &middot; openSUSE Leap 15.0</div>`;
document.querySelector("main").insertAdjacentHTML("beforeend", `<section class="rujukan"><b>Sumber rujukan</b><br><a href="https://en.opensuse.org/">Wiki openSUSE</a> &middot; <a href="https://doc.opensuse.org/">Dokumentasi openSUSE</a></section>`);
warnai();

/* ===== 4. Arsitektur: grid 4x4 ===== */
if (halaman === "os") {
  const kotak = [
    ["Aplikasi","Browser, editor, dan perangkat lunak kantor yang dipakai sehari-hari."],
    ["GNOME","Desktop bawaan instalasi kami; menyediakan jendela, panel, dan menu."],
    ["Shell Bash","Antarmuka teks untuk menjalankan perintah dan skrip."],
    ["YaST","Pusat pengaturan sistem: partisi, jaringan, pengguna, dan layanan."],
    ["zypper & RPM","Pengelola paket untuk memasang, memperbarui, dan menghapus perangkat lunak."],
    ["systemd","Proses pertama yang berjalan; mengatur layanan dan urutan booting."],
    ["Jaringan","Layanan jaringan seperti NetworkManager, firewalld, dan SSH."],
    ["glibc","Pustaka C standar, jembatan antara program dan kernel."],
    ["Kernel Linux","Inti sistem operasi. Leap 15.0 memakai kernel seri 4.12."],
    ["Proses","Kernel membagi waktu CPU ke banyak proses secara bergantian."],
    ["Memori","Memori virtual, paging, dan swap dikelola kernel."],
    ["Driver","Modul kernel yang menggerakkan disk, kartu jaringan, dan perangkat lain."],
    ["Btrfs","Sistem berkas bawaan untuk root, mendukung snapshot lewat Snapper."],
    ["XFS","Sistem berkas bawaan untuk partisi /home."],
    ["GRUB2","Bootloader yang memuat kernel saat komputer menyala."],
    ["Perangkat keras","CPU, RAM, disk, dan periferal yang dikelola sistem operasi."]
  ];
  const kisi = $("kisi");
  kisi.innerHTML = kotak.map(([n], i) => `<button aria-pressed="false" data-i="${i}"><b>${i+1}</b>${n}</button>`).join("");
  kisi.onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    kisi.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    const [n, d] = kotak[b.dataset.i];
    $("detail").innerHTML = `<strong>${n}</strong><br>${d}`;
  };
}


/* ===== 5. Instalasi: 30 gambar dari demo kelompok (assets/instal-01.png dst.) ===== */
if (halaman === "instalasi") {
  // Judul singkat tiap gambar; urutannya = nomor file. Tambahkan keterangan sendiri bila perlu.
  const tahap = [
    ["Tahap 1: Mengunduh ISO", ["Mencari installer di Google","Halaman unduhan openSUSE","Memilih ISO DVD x86_64","ISO mulai diunduh"]],
    ["Tahap 2: Membuat mesin virtual", ["Membuka VirtualBox","Nama mesin dan file ISO","Memori, CPU, dan disk","Ringkasan konfigurasi","Mesin virtual terbuat","Memeriksa media ISO di Storage"]],
    ["Tahap 3: Booting dan instalasi", ["Menjalankan mesin virtual","Menu boot openSUSE","Peringatan kunci repositori","Inisialisasi jaringan","Bahasa, keyboard, dan lisensi","Memilih System Role GNOME","Usulan partisi","Zona waktu sebelum diubah","Zona waktu Asia/Jakarta","Membuat pengguna lokal","Konfirmasi instalasi","Ringkasan pengaturan","Instalasi berjalan","Instalasi selesai dan reboot"]],
    ["Tahap 4: Tahap akhir", ["Mematikan mesin virtual","Pengaturan display","Melepas ISO dari drive","Boot dari hard disk","Logo Leap saat booting","Desktop GNOME tampil"]]
  ];
  let n = 0;
  $("langkah").innerHTML = tahap.map(([h, daftar]) => `<h2>${h}</h2><div class="galeri">` + daftar.map(j => {
    n++; const f = String(n).padStart(2, "0");
    return `<figure><h3>${n}. ${j}</h3><div class="ph">[ assets/instal-${f}.png ]</div><img loading="lazy" src="assets/instal-${f}.png" alt="Tangkapan layar: ${j}" onload="this.previousElementSibling.hidden=true" onerror="this.hidden=true"></figure>`;
  }).join("") + `</div>`).join("");
}

/* ===== 6. Tutorial ===== */
if (halaman === "tutorial") {
  let sel = ambil("selesai", []), a = 0, tab = "ringkasan";
  const tabs = [["ringkasan","Ringkasan"],["kode","Perintah dan output"],["catatan","Catatan pribadi"]];
  $("tabs").innerHTML = tabs.map(([k, t]) => `<button role="tab" data-t="${k}">${t}</button>`).join("");
  function gambar() {
    const m = materi[a], p = $("panel");
    $("judul").textContent = `${a + 1}. ${m.j}`;
    $("shot").innerHTML = `<div class="ph">[ Tangkapan layar assets/${m.img} ]</div><img src="assets/${m.img}" alt="${m.alt}" onload="this.previousElementSibling.hidden=true" onerror="this.hidden=true">`;
    document.querySelectorAll("#tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.t === tab));
    if (tab === "ringkasan") p.innerHTML = `<p>${m.r}</p>`;
    if (tab === "kode") {
      p.innerHTML = `<pre class="kode"></pre><p>${m.o}</p><button class="tombol" id="salin">Salin perintah</button>`;
      p.querySelector("pre").textContent = m.k.split("\n").map(l => "$ " + l).join("\n");
      $("salin").onclick = async () => { try { await navigator.clipboard.writeText(m.k); $("salin").textContent = "Tersalin"; } catch { $("salin").textContent = "Gagal, salin manual"; } setTimeout(() => $("salin").textContent = "Salin perintah", 1800); };
    }
    if (tab === "catatan") {
      p.innerHTML = `<textarea id="cat" aria-label="Catatan pribadi" placeholder="Tulis catatanmu di sini..."></textarea>`;
      $("cat").value = ambil("cat" + a, ""); $("cat").oninput = e => simpan("cat" + a, e.target.value);
    }
    $("daftar").innerHTML = materi.map((x, i) => `<li class="${i === a ? "aktif" : ""}"><input type="checkbox" data-i="${i}" aria-label="Selesai: ${x.j}" ${sel.includes(i) ? "checked" : ""}><button data-i="${i}">${i + 1}. ${x.j}</button></li>`).join("");
    $("bar").style.width = sel.length / materi.length * 100 + "%";
    $("progres").textContent = `${sel.length} dari ${materi.length} materi selesai`;
    $("selesaiBtn").textContent = sel.includes(a) ? "Batal selesai" : "Tandai selesai";
    warnai();
  }
  const toggle = i => { sel = sel.includes(i) ? sel.filter(x => x !== i) : [...sel, i]; simpan("selesai", sel); gambar(); };
  $("daftar").onclick = e => { const i = e.target.closest("[data-i]")?.dataset.i; if (i === undefined) return; if (e.target.type === "checkbox") toggle(+i); else { a = +i; gambar(); } };
  $("tabs").onclick = e => { if (e.target.dataset.t) { tab = e.target.dataset.t; gambar(); } };
  $("selesaiBtn").onclick = () => toggle(a);
  gambar();
}
