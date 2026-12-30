import Timeline from "./Timeline";

const doc = (url, label = "Lihat dokumentasi") => [{ label, url }];

const experiences = [
  { title: "Koordinator Pengembangan Sumber Daya Mahasiswa", subtitle: "Senat Mahasiswa Fakultas Teknik dan Pertanian", period: "2026 - Now",
    text: "Mengoordinasikan tim yang beranggotakan 9 orang pada bidang pengembangan sumber daya mahasiswa." },
  { title: "Ketua", subtitle: "HIMATIF", period: "2025 - 2026",
    text: "Memimpin organisasi mahasiswa dalam menjalankan program kerja, mengoordinasikan pengurus, serta mengembangkan kegiatan yang mendukung peningkatan kemampuan dan kontribusi mahasiswa Teknik Informatika.",
    links: doc("https://www.instagram.com/p/DUgoAHRklRD/") },
  { title: "Pengembangan Website HIMATIF", subtitle: "HIMATIF", period: "2026",
    text: "Mengembangkan website organisasi menggunakan teknologi web modern untuk menyediakan informasi dan kebutuhan digital organisasi.",
    links: doc("https://github.com/himatifuninus/profile-HIMATIF", "GitHub") },
  { title: "Sekretaris", subtitle: "UKM BIAS Nusantara", period: "2025 - 2026",
    text: "Bertanggung jawab dalam pengelolaan administrasi organisasi, penyusunan dokumen, pencatatan kegiatan, serta membantu koordinasi dan pelaksanaan berbagai program kerja UKM BIAS Nusantara.",
    links: doc("https://www.instagram.com/p/DXO_ZYlE-B2/?img_index=2") },
  { title: "Mentor LDKM", subtitle: "Fakultas Teknik",
    text: "Membimbing 8 peserta sebagai mentor pada kegiatan LDKM Fakultas Teknik." },
  { title: "Mentor PKKMB", subtitle: "Universitas Islam Nusantara",
    text: "Membimbing 20 peserta sebagai mentor pada kegiatan PKKMB tingkat universitas." },
];

const Experience = () => <Timeline title="Experience" items={experiences} />;

export default Experience;