const stack = ["React", "HTML", "CSS", "JavaScript", "Tailwind CSS", "Node.js", "MySQL", "Prisma", "Git", "GitHub", "VS Code"];
const github = "https://github.com/";

export const projects = [
  { title: "Informatika Coding Camp Season 4 #FullStack", tech: stack, repo: "raflyadi1125/project_icc_full-stuck/tree/main",
    text: "Sebuah program organisasi mahasiswa yang mengajak para mahasiswa untuk belajar memahami frontend dan backend lalu membuat project-nya masing-masing." },
  { title: "Website HIMATIF", tech: ["React", "JavaScript", "CSS", "Node.js"], repo: "himatifuninus/profile-HIMATIF",
    text: "Website organisasi mahasiswa yang dikembangkan untuk menampilkan informasi, kegiatan, dan berbagai kebutuhan organisasi." },
  { title: "Informatika Coding Camp Season 5 #FullStack", tech: stack, repo: "raflyadi1125/ICC_Season_5",
    text: "Sebuah program organisasi mahasiswa yang mengajak para mahasiswa untuk belajar mendalami frontend dan backend dari project-nya yang sudah di buat." },
  { title: "Mini Cashier", tech: ["Python"], repo: "raflyadi1125/kasir-python",
    text: "Aplikasi kasir sederhana untuk membantu proses pencatatan produk, transaksi, dan perhitungan total pembayaran." },
  { title: "Portfolio Vol-1", tech: ["HTML"], repo: "raflyadi1125/raflyadi1125.github.io",
    text: "Website portofolio pribadi pertama yang dibuat untuk menampilkan profil, pengalaman, keahlian, dan kumpulan proyek/sertifikat yang telah saya selesaikan." },
];

function Projects() {
  return projects.map(({ title, text, tech, repo }) => (
    <article key={title} className="flex w-72 shrink-0 snap-start flex-col rounded-2xl border border-line bg-surface/60 p-5 transition-transform hover:-translate-y-1">
      <h3 className="text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-ink/70">{text}</p>
      <p className="mb-4 mt-3 text-xs text-ink/60">{tech.join(" · ")}</p>
      <a href={github + repo} target="_blank" rel="noreferrer" className="mt-auto w-fit rounded-full bg-accent px-5 py-2 text-sm font-semibold text-on-accent no-underline">
        GitHub ↗
      </a>
    </article>
  ));
}

export default Projects;