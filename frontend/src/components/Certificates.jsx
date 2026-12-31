const file = (name) => `/certificates/${name}`;

export const certificates = [
  { title: "Informatika Coding Camp season-4", issuer: "Himpunan Mahasiswa Teknik Informatika", year: "2024/2025", image: file("sertifikat mengikuti kegiatan ICC season 4.png") },
  { title: "Peringkat-2 Kelas XII IPA A", issuer: "Madrasah Aliyah Plus Al-Hikam", year: "2024", image: file("sertifikat mendapatkan rangking 2.png") },
  { title: "Panitia Ramadhan Berkah Jilid IX", issuer: "Senat Fakultas Teknik", year: "2025", image: file("sertifikat panitia ramadan berkah jilid 9.jpg") },
  { title: "Kegiatan Mahasiswa Baru (PKKMB)", issuer: "Universitas Islam Nusantara", year: "2024", image: file("sertifikat mengikuti PKKMB.PNG") },
  { title: "BootCamp Bahasa Pemrograman C++", issuer: "Dilesin", year: "2024", image: file("sertifikat mengikuti bootcamp tentang C++.jpg") },
];