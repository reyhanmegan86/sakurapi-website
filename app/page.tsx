"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight, ArrowUpRight, Wallet, ChartNoAxesCombined, PiggyBank,
  Sparkles, ReceiptText, ShieldCheck, Menu, X, ChevronDown, Check,
  Smartphone, Monitor, Download, CircleHelp, Instagram, Mail
} from "lucide-react";
import Phone3D from "./Phone3D";

const features = [
  { icon: Wallet, title: "Catat transaksi", desc: "Pantau pemasukan dan pengeluaran agar arus uang lebih mudah dipahami." },
  { icon: ChartNoAxesCombined, title: "Laporan keuangan", desc: "Lihat ringkasan dan statistik berdasarkan periode yang kamu pilih." },
  { icon: PiggyBank, title: "Target tabungan", desc: "Susun tujuan menabung dan pantau progres pencapaiannya." },
  { icon: Sparkles, title: "Insight keuangan", desc: "Dapatkan gambaran pola pengeluaran melalui fitur analisis." },
  { icon: ReceiptText, title: "Tagihan & pengingat", desc: "Bantu ingat jadwal tagihan agar pengelolaan keuangan lebih teratur." },
  { icon: ShieldCheck, title: "Privasi lebih terjaga", desc: "Data keuangan disimpan secara lokal di perangkat sesuai rancangan aplikasi." },
];

const downloads = [
  { icon: Smartphone, title: "SakuRapi untuk iPhone", desc: "File aplikasi (.ipa) versi 1.0.0. Membutuhkan iOS 16.4 atau lebih baru.", meta: "SakuRapi-unsigned.ipa, 16 MB", file: "/downloads/SakuRapi-unsigned.ipa", label: "Unduh SakuRapi" },
  { icon: Monitor, title: "Sideloadly untuk Windows", desc: "Program di laptop atau komputer untuk memasang file .ipa ke iPhone (64-bit).", meta: "Diunduh dari situs resmi sideloadly.io", file: "https://sideloadly.io", label: "Buka sideloadly.io" },
];

const steps: { title: string; items: string[] }[] = [
  { title: "Siapkan perlengkapan", items: ["Laptop atau komputer Windows, iPhone dengan iOS 16.4 ke atas, kabel data USB, koneksi internet, dan Apple ID.", "Unduh file SakuRapi dari menu Download, dan Sideloadly dari sideloadly.io."] },
  { title: "Pasang iTunes dan iCloud di komputer", items: ["Gunakan versi dari situs Apple, bukan dari Microsoft Store.", "Jika versi Microsoft Store sudah terpasang, hapus dulu lalu pasang versi dari Apple. Tautannya ada di sideloadly.io."] },
  { title: "Pasang Sideloadly", items: ["Buka file pemasang Sideloadly yang sudah diunduh, ikuti petunjuk sampai selesai, lalu jalankan Sideloadly."] },
  { title: "Hubungkan iPhone", items: ["Sambungkan iPhone ke komputer dengan kabel USB dan buka kunci layarnya.", "Ketuk Percayai (Trust) di iPhone, lalu masukkan kode sandi."] },
  { title: "Instal SakuRapi", items: ["Di Sideloadly, pilih iPhone kamu pada bagian iDevice.", "Klik ikon IPA lalu pilih SakuRapi-unsigned.ipa.", "Isi Apple ID, klik Start, lalu masukkan kata sandi dan kode verifikasi jika diminta.", "Tunggu sampai muncul tulisan Done."] },
  { title: "Verifikasi aplikasi di iPhone", items: ["Buka Pengaturan > Umum > VPN & Manajemen Perangkat.", "Ketuk Apple ID kamu di bagian Aplikasi Pengembang, lalu pilih Percayai."] },
  { title: "Aktifkan Mode Pengembang", items: ["Buka Pengaturan > Privasi & Keamanan > Mode Pengembang (paling bawah), lalu aktifkan.", "iPhone akan dimulai ulang. Setelah menyala, buka kunci dan konfirmasi Nyalakan.", "Buka SakuRapi."] },
];

const problems = [
  ["iPhone tidak terdeteksi", "Pastikan layar iPhone terbuka dan sudah memilih Percayai. Coba kabel atau port USB lain, dan cek iTunes dari situs Apple sudah terpasang."],
  ["Menu Mode Pengembang tidak muncul", "Selesaikan dulu instalasi lewat Sideloadly, lalu buka kembali menu Privasi & Keamanan."],
  ["Aplikasi tidak bisa dibuka setelah 7 hari", "Dengan Apple ID gratis, masa berlaku aplikasi hanya 7 hari. Instal ulang lewat Sideloadly dengan Apple ID yang sama. Jangan hapus aplikasinya agar data tidak hilang."],
];

const points = [
  ["Pemasukan, pengeluaran, dan transfer", "Cari dan saring riwayat", "Kategori bawaan atau buatan sendiri"],
  ["Periode minggu, bulan, tahun, atau kustom", "Dibandingkan dengan periode sebelumnya", "Komposisi pengeluaran per kategori"],
  ["Buat tujuan menabung", "Pantau progres", "Lihat riwayat setoran"],
  ["Insight lokal tanpa internet", "Analisis AI opsional dan online", "AI aktif hanya dengan persetujuanmu"],
  ["Tagihan rutin bulanan", "Status pembayaran", "Notifikasi lokal di perangkat"],
  ["Sembunyikan saldo di Beranda", "Data keuangan disimpan lokal", "Login memakai akun"],
];

const tours = [
  ["beranda", "Beranda", "Begitu dibuka, kamu langsung melihat saldo tercatat, selisih bulan ini, serta total pemasukan dan pengeluaran.", "Tombol cepat untuk Catat, Tabungan, Tagihan, dan Utang", "Grafik arus kas 6 bulan terakhir"],
  ["transaksi", "Transaksi", "Semua catatan terkumpul rapi per tanggal. Pemasukan berwarna hijau dan pengeluaran berwarna merah.", "Kolom pencarian transaksi", "Filter Semua, Keluar, Masuk, dan Transfer"],
  ["statistik", "Statistik", "Laporan dihitung langsung dari transaksi yang kamu catat, sehingga mudah melihat ke mana uang pergi.", "Kategori dengan pengeluaran terbesar", "Selisih bersih tiap periode"],
  ["asisten", "Asisten Keuangan", "Asisten membaca pola dari transaksi dan anggaranmu. Hasilnya bukan nasihat investasi profesional.", "Insight lokal dihitung di perangkat", "Analisis AI bersifat opsional"],
];

const faqs = [
  ["Apa itu SakuRapi?", "SakuRapi adalah aplikasi pengelolaan keuangan pribadi untuk membantu mencatat transaksi dan memantau kondisi keuangan."],
  ["Apakah SakuRapi tersedia untuk iPhone?", "Ya, untuk iOS 16.4 atau lebih baru. Aplikasi belum ada di App Store, jadi dipasang lewat komputer memakai Sideloadly. Ikuti menu Panduan."],
  ["Apakah data keuangan disimpan online?", "Berdasarkan rancangan saat ini, data keuangan disimpan secara lokal di perangkat. Supabase Auth digunakan untuk proses login."],
  ["Bagaimana jika saya membutuhkan bantuan?", "Kanal dukungan resmi akan ditampilkan di halaman ini setelah alamat email atau akun dukungan SakuRapi ditentukan."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openedFaq, setOpenedFaq] = useState<number | null>(0);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // progres halaman dan putaran ponsel mengikuti posisi scroll
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--page", String(max > 0 ? window.scrollY / max : 0));
      document.querySelectorAll<HTMLElement>(".stage").forEach((el) => {
        const r = el.getBoundingClientRect();
        const s = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        el.style.setProperty("--s", String(Math.max(-1, Math.min(1, s))));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  // efek 3D: posisi kursor memiringkan ponsel dan kartu
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
    const onMove = (e: PointerEvent) => {
      document.querySelectorAll<HTMLElement>(".tilt").forEach((el) => {
        const r = el.getBoundingClientRect();
        const inside = (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom);
        const clamp = (v: number) => Math.max(-0.5, Math.min(0.5, v));
        el.style.setProperty("--x", String(inside ? clamp((e.clientX - r.left) / r.width - 0.5) : 0));
        el.style.setProperty("--y", String(inside ? clamp((e.clientY - r.top) / r.height - 0.5) : 0));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const nav = [
    ["Fitur", "#fitur"], ["Tentang", "#tentang"], ["Tampilan", "#tampilan"], ["Download", "#download"], ["Panduan", "#panduan"], ["FAQ", "#faq"]
  ];

  return (
    <main>
      <div className="scroll-bar" aria-hidden="true" />
      <header className={`nav-wrap ${scrolled || menuOpen ? "scrolled" : ""}`}>
        <nav className="nav container">
          <a className="brand" href="#"><span className="brand-mark"><Wallet size={21}/></span><span>Saku<span>Rapi</span></span></a>
          <div className={`nav-links ${menuOpen ? "show" : ""}`}>
            {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
            <a className="nav-cta mobile-cta" href="#download">Unduh SakuRapi <ArrowUpRight size={16}/></a>
          </div>
          <a className="nav-cta desktop-cta" href="#download">Unduh aplikasi <ArrowUpRight size={16}/></a>
          <button className="menu-toggle" aria-label="Buka menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
        <div className="container hero-grid">
          <div className="hero-copy">
            
            <h1>Keuangan lebih rapi.<br/><em>Hidup lebih tenang.</em></h1>
            <p className="hero-desc">Satu tempat untuk mencatat uang masuk, mengatur pengeluaran, membangun tabungan, dan memahami kebiasaan finansialmu.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#download">Unduh SakuRapi <Download size={18}/></a>
              <a className="button button-ghost" href="#panduan">Lihat panduan instalasi</a>
            </div>
            <div className="hero-note"><ShieldCheck size={16}/> Dirancang untuk membantu mengelola keuangan pribadi</div>
          </div>
          <Phone3D />
        </div>
        <div className="container hero-bottom"><span>Dibuat untuk keuangan sehari-hari</span><div><span>Catat</span><i/><span>Atur</span><i/><span>Pahami</span></div></div>
      </section>

      <section className="intro section" id="tentang">
        <div className="container intro-grid">
          <div className="cube-wrap" aria-hidden="true"><div className="cube">{[Wallet, PiggyBank, ReceiptText, ShieldCheck, Sparkles, ChartNoAxesCombined].map((I,i) => <div className={`face f${i}`} key={i}><I size={46}/></div>)}</div></div>
          <div><h2>Bukan sekadar mencatat.<br/><em>Mulai memahami.</em></h2></div>
          <div className="intro-text"><p>SakuRapi membantu kamu melihat gambaran keuangan dalam satu aplikasi. Catat transaksi, pantau pengeluaran, siapkan tabungan, dan evaluasi kebiasaan finansial dengan lebih terarah.</p><a className="text-link" href="#fitur">Lihat apa saja yang bisa dilakukan <ArrowRight size={17}/></a></div>
        </div>
      </section>

      <section className="features section" id="fitur">
        <div className="container">
          <div className="section-heading"><div><h2>Semua lebih tertata,<br/><em>mulai dari hal kecil.</em></h2></div><p>Peralatan sederhana untuk membangun kebiasaan mengelola uang yang lebih baik.</p></div>
          <div className="feature-grid">
            {features.map(({icon: Icon,title,desc},i)=><article className="feature-card tilt" key={title}><div className="feature-icon"><Icon size={22}/></div><h3>{title}</h3><p>{desc}</p><ul className="points">{points[i].map(t => <li key={t}><Check size={14}/> {t}</li>)}</ul><a href="#download" aria-label={`Pelajari ${title}`}><ArrowUpRight size={18}/></a></article>)}
          </div>
        </div>
      </section>

      <section className="showcase section" id="tampilan">
        <div className="container showcase-grid">
          <div className="showcase-copy"><h2>Lihat kondisi uangmu<br/><em>dengan lebih jelas.</em></h2><p>Ringkasan, riwayat transaksi, dan statistik dirancang agar informasi keuangan lebih mudah dipahami. Fokus pada hal yang penting, tanpa tampilan yang berlebihan.</p><ul><li><Check size={17}/> Ringkasan pemasukan dan pengeluaran</li><li><Check size={17}/> Riwayat transaksi dan pencarian</li><li><Check size={17}/> Grafik sesuai periode pilihan</li></ul><a className="button button-light" href="#download">Jelajahi SakuRapi <ArrowRight size={17}/></a></div>
          <div className="tours">
            {tours.map(([f,title,desc,x,y]) => <article className="tour" key={f}>
              <div className="stage tilt"><div className="plate" /><img className="shot" src={`/screens/${f}.webp`} alt={`Halaman ${title} SakuRapi`} loading="lazy"/></div>
              <div><h3>{title}</h3><p>{desc}</p><ul><li><Check size={17}/> {x}</li><li><Check size={17}/> {y}</li></ul></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="download section" id="download">
        <div className="container">
          <h2>Download<br/><em>SakuRapi.</em></h2>
          <p className="section-lead">Unduh keduanya di laptop atau komputer, lalu ikuti panduan instalasi.</p>
          <div className="transfer" aria-hidden="true"><div className="laptop"><Monitor size={54}/><span>Komputer</span></div><div className="cable"><i/><i/><i/></div><div className="device"><Wallet size={30}/><span>iPhone</span></div></div>
          <div className="dl-grid">
            {downloads.map(({icon: Icon,title,desc,meta,file,label}) => <article className="dl-card tilt" key={file}><div className="feature-icon"><Icon size={22}/></div><h3>{title}</h3><p>{desc}</p><small>{meta}</small><a className="button dl-button" href={file} {...(file.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : { download: true })}>{file.startsWith("http") ? <ArrowUpRight size={17}/> : <Download size={17}/>} {label}</a></article>)}
          </div>
          <p className="dl-note">Sideloadly dibuat oleh pihak lain dan juga tersedia untuk macOS.</p>
        </div>
      </section>

      <section className="guide section" id="panduan">
        <div className="container guide-inner">
          <h2>Panduan<br/><em>instalasi.</em></h2>
          <p className="section-lead">Ikuti berurutan dari langkah pertama.</p>
          <ol className="steps">
            {steps.map(step => <li key={step.title}><h3>{step.title}</h3><ul>{step.items.map(item => <li key={item}>{item}</li>)}</ul></li>)}
          </ol>
          <h3 className="trouble-title">Kalau ada kendala</h3>
          {problems.map(([q,a]) => <details className="trouble" key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </section>

      <section className="faq section" id="faq">
        <div className="container faq-grid"><div><div className="orb" aria-hidden="true"><CircleHelp size={56}/></div><h2>Yang sering<br/><em>ditanyakan.</em></h2><p>Belum menemukan jawaban? Informasi dukungan resmi akan segera tersedia.</p><a className="text-link" href="mailto:halo@sakurapi.app">Hubungi tim SakuRapi <ArrowUpRight size={17}/></a></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={`faq-item ${openedFaq===i?"active":""}`} key={q}><button onClick={()=>setOpenedFaq(openedFaq===i?null:i)}><span>{q}</span><ChevronDown size={19}/></button>{openedFaq===i&&<p>{a}</p>}</div>)}</div></div>
      </section>

      <footer className="footer"><div className="floor" aria-hidden="true"/><div className="container"><div className="footer-top"><a className="brand brand-footer" href="#"><span className="brand-mark"><Wallet size={20}/></span><span>Saku<span>Rapi</span></span></a><p>Atur keuangan, jalani hari dengan lebih tenang.</p><a className="back-top" href="#">Kembali ke atas ↑</a></div><div className="footer-bottom"><span>© 2026 SakuRapi. Seluruh hak cipta dilindungi.</span><span>Dibuat untuk membantu keuangan lebih tertata.</span></div></div></footer>
    </main>
  );
}