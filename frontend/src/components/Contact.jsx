import { useState } from "react";
import Reveal from "./Reveal";

const contacts = [
  {
    title: "Email",
    label: "My E-Mail",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=adirafli0112@gmail.com",
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M22 7l-10 6L2 7" />
      </>
    ),
  },
  {
    title: "WhatsApp",
    label: "My WhatsApp",
    href: "https://wa.me/6285150877963",
    icon: (
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    ),
  },
  {
    title: "GitHub",
    label: "My Github",
    href: "https://github.com/raflyadi1125",
    icon: (
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    ),
  },
  {
    title: "Linkedin",
    label: "My Linkedin",
    href: "https://www.linkedin.com/in/adi-rafli-116729348/",
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
];

// Alamat backend. Di Vercel (frontend) isi VITE_API_URL dengan alamat backend
// online, tanpa garis miring di akhir. Kalau kosong, memakai backend lokal.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const fieldClass =
  "box-border w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm text-ink outline-none transition-all duration-200 placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/25 sm:py-3.5 sm:text-base";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsLoading(true);
    setStatus("");
    setIsError(false);

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setIsError(true);
        setStatus(data.message);
        return;
      }

      setStatus(data.message);

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("Error:", error);
      setIsError(true);
      setStatus("Terjadi kesalahan pada server");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative isolate min-h-[80vh] overflow-hidden bg-surface/40 px-5 py-20 sm:px-6 sm:py-24 md:px-12 lg:px-24"
    >
      {/* Dekorasi latar */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-20 bottom-0 h-72 w-72 animate-float rounded-full bg-accent/15 blur-3xl sm:h-96 sm:w-96" />
      </div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-6 -z-10 select-none font-display text-[10rem] font-bold leading-none text-accent/10 sm:text-[16rem]"
      >
        07
      </span>

      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent sm:text-sm">
            <span className="h-px w-8 bg-accent" />
            Hubungi Saya
          </p>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="mb-4 mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-5xl md:mb-5 md:text-6xl">
            Let's Work <span className="text-accent">Together</span>
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="mb-10 max-w-2xl text-sm leading-7 text-ink/75 sm:text-base sm:leading-8 md:mb-14 md:text-lg">
            Jika kamu ingin berdiskusi mengenai project, kerja sama, atau
            peluang lainnya, jangan ragu untuk menghubungi saya.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
          {/* Kontak */}
          <div className="flex flex-col gap-3 sm:gap-4">
            {contacts.map((contact, index) => (
              <Reveal key={contact.title} delay={index * 90}>
                <a
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-bg p-4 no-underline transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg hover:shadow-accent/10 sm:p-5"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent/15 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-on-accent">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-5 w-5"
                    >
                      {contact.icon}
                    </svg>
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-ink sm:text-base">
                      {contact.title}
                    </span>
                    <span className="block text-sm text-ink/70 sm:text-base">
                      {contact.label}
                    </span>
                  </span>

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  >
                    <path d="M7 17L17 7M8 7h9v9" />
                  </svg>
                </a>
              </Reveal>
            ))}
          </div>

          {/* Form */}
          <Reveal delay={150}>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-3 rounded-3xl border border-line bg-bg p-5 sm:gap-4 sm:p-7 md:p-8"
            >
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Nama"
                aria-label="Nama"
                className={fieldClass}
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                aria-label="Email"
                className={fieldClass}
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Pesan"
                aria-label="Pesan"
                rows={6}
                className={`${fieldClass} resize-none`}
              ></textarea>

              <button
                type="submit"
                disabled={isLoading}
                className="group inline-flex items-center justify-center gap-2 rounded-full border-0 bg-accent px-6 py-3.5 text-sm font-semibold text-on-accent shadow-lg shadow-accent/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:text-base"
              >
                {isLoading ? "Mengirim..." : "Kirim Pesan"}
                {!isLoading && (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                )}
              </button>

              {status && (
                <p
                  role="status"
                  className={`rounded-xl border px-4 py-3 text-sm ${
                    isError
                      ? "border-red-500/50 bg-red-500/10 text-ink"
                      : "border-accent/40 bg-accent/10 text-ink"
                  }`}
                >
                  {status}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;