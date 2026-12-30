import Reveal from "./Reveal";
import { useState } from "react";

// Di Vercel isi VITE_API_URL dengan alamat backend, tanpa garis miring di akhir
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const EMPTY = { name: "", email: "", message: "" };

function useContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const onChange = ({ target }) =>
    setValues((current) => ({ ...current, [target.name]: target.value }));

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setStatus(null);
    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const { message } = await response.json();
      setStatus({ message, isError: !response.ok });
      if (response.ok) setValues(EMPTY);
    } catch (error) {
      console.error(error);
      setStatus({ message: "Terjadi kesalahan pada server", isError: true });
    } finally {
      setIsLoading(false);
    }
  };

  return { values, status, isLoading, onChange, onSubmit };
}

const links = [
  { label: "Email", handle: "adirafli0112@gmail.com", url: "https://mail.google.com/mail/?view=cm&fs=1&to=adirafli0112@gmail.com" },
  { label: "GitHub", handle: "raflyadi1125", url: "https://github.com/raflyadi1125" },
  { label: "LinkedIn", handle: "Adi Rafli", url: "https://www.linkedin.com/in/adi-rafli-116729348/" },
];

const fields = [
  { name: "name", label: "Nama", type: "text" },
  { name: "email", label: "Email", type: "email" },
];

const card = "rounded-3xl border border-line bg-surface/60 p-6 shadow-lg";
const input = "w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink outline-none focus:border-accent";

function Contact() {
  const { values, status, isLoading, onChange, onSubmit } = useContactForm();

  return (
    <section id="contact" className="bg-bg px-5 py-24 sm:px-10">
      <h2 className="text-center text-4xl font-bold text-ink sm:text-5xl">Contact</h2>

      <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2">
        <Reveal>
          <form onSubmit={onSubmit} className={`${card} space-y-3`}>
            {fields.map(({ name, label, type }) => (
              <input key={name} name={name} type={type} placeholder={label} aria-label={label}
                required value={values[name]} onChange={onChange} className={input} />
            ))}
            <textarea name="message" rows={5} placeholder="Pesan" aria-label="Pesan"
              required value={values.message} onChange={onChange} className={`${input} resize-none`} />
            <button type="submit" disabled={isLoading}
              className="w-full rounded-xl bg-accent py-3 font-semibold text-on-accent disabled:opacity-60">
              {isLoading ? "Mengirim..." : "Kirim Pesan"}
            </button>
            {status && (
              <p role="status" className={status.isError ? "text-red-500" : "text-accent"}>
                {status.message}
              </p>
            )}
          </form>
        </Reveal>

        <Reveal delay={150}>
          <div className={card}>
            <h3 className="mb-4 text-xl font-semibold text-ink">Find Me</h3>
            {links.map(({ label, handle, url }) => (
              <a key={label} href={url} target="_blank" rel="noreferrer"
                className="mb-3 flex justify-between gap-3 rounded-xl border border-line bg-bg p-4 no-underline transition-transform hover:-translate-y-1">
                <span className="font-semibold text-ink">{label}</span>
                <span className="truncate text-ink/60">{handle} ↗</span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;