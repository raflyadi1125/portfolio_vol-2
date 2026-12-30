import { useRef, useState } from "react";

const file = (name) => `/certificates/${name}`;

export const certificates = [
  { title: "Informatika Coding Camp season-4", issuer: "Himpunan Mahasiswa Teknik Informatika", year: "2024/2025", image: file("sertifikat mengikuti kegiatan ICC season 4.png") },
  { title: "Peringkat-2 Kelas XII IPA A", issuer: "Madrasah Aliyah Plus Al-Hikam", year: "2024", image: file("sertifikat mendapatkan rangking 2.png") },
  { title: "Panitia Ramadhan Berkah Jilid IX", issuer: "Senat Fakultas Teknik", year: "2025", image: file("sertifikat panitia ramadan berkah jilid 9.jpg") },
  { title: "Kegiatan Mahasiswa Baru (PKKMB)", issuer: "Universitas Islam Nusantara", year: "2024", image: file("sertifikat mengikuti PKKMB.PNG") },
  { title: "BootCamp Bahasa Pemrograman C++", issuer: "Dilesin", year: "2024", image: file("sertifikat mengikuti bootcamp tentang C++.jpg") },
];

function Certificates() {
  const dialog = useRef(null);
  const [selected, setSelected] = useState(null);

  const open = (certificate) => {
    setSelected(certificate);
    dialog.current.showModal();
  };

  return (
    <>
      {certificates.map((item) => (
        <button key={item.title} type="button" onClick={() => open(item)}
          className="w-72 shrink-0 snap-start rounded-2xl border border-line bg-surface/60 p-3 text-left transition-transform hover:-translate-y-1">
          <img src={item.image} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" />
          <span className="mt-3 block font-semibold text-ink">{item.title}</span>
          <span className="block text-sm text-ink/60">{item.issuer} · {item.year}</span>
        </button>
      ))}

      {/* Tutup dengan Esc atau klik */}
      <dialog ref={dialog} onClick={() => dialog.current.close()} className="max-w-[90vw] rounded-2xl bg-transparent p-0 backdrop:bg-black/80">
        {selected && <img src={selected.image} alt={selected.title} className="max-h-[85vh] rounded-2xl" />}
      </dialog>
    </>
  );
}

export default Certificates;