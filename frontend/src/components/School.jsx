import Timeline from "./Timeline";

const maps = (query) => [
  { label: "Google Maps", url: `https://www.google.com/maps/search/?api=1&query=${query}` },
];

const education = [
  { title: "Universitas Islam Nusantara", subtitle: "Teknik Informatika · Bandung", period: "2024 - Now", links: maps("Universitas+Islam+Nusantara+Bandung") },
  { title: "MA Plus Al-Hikam", subtitle: "SMA · Sumedang", period: "2021 - 2024", links: maps("MA+Plus+Al-Hikam") },
  { title: "Mts PPTQ Assalaam", subtitle: "SMP · Bandung", period: "2018 - 2021", links: maps("Mts+PPTQ+Assalaam") },
  { title: "SDN 158 Babakan Sari Babakan Surabaya", subtitle: "SD · Bandung", period: "2012 - 2018", links: maps("SDN+158+Babakan+Sari+Babakan+Surabaya") },
];

const School = () => <Timeline title="Education" items={education} />;

export default School;