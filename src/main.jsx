import React, { useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import "./style.css";

/* ===== ASSETS: src/assets/ me in naamon se file rakho, apne aap lag jayegi =====
   photo.jpg · hero.mp4 (ya hero.jpg) · zapfuel.jpg · vyrox.jpg · zomato.jpg · portfolio.jpg */
const files = import.meta.glob("./assets/*.{jpg,jpeg,png,webp,mp4}", { eager: true, query: "?url", import: "default" });
const asset = name => Object.entries(files).find(([k]) => k.split("/").pop().split(".")[0] === name);

const EMAIL = "ayushamilai555@gmail.com", GITHUB = "https://github.com/ayushyadav-17", LINKEDIN = "https://linkedin.com/in/ayush-yadava12468383";
/* ===== PROJECTS: description, tags, link yahin badlo ===== */
const projects = [
  { id: "zapfuel", title: "ZapFuel", desc: "A store-style website for a protein brand: shakes and bars, a build-a-box option, a macros lab and a shopping bag, in a bold neon style.", tags: ["Web", "Neo-brutalism", "Vercel"], link: "https://zapfuel-app.vercel.app/", color: "#d9f94a", mark: "⚡︎" },
  { id: "vyrox", title: "Vyrox", desc: "A music streaming app with song search, Indian singer pages, a queue, a library, uploads and offline caching.", tags: ["Music", "Web Audio API", "Render"], link: "https://vyrox-music-player.onrender.com/", color: "#1d1d1b", mark: "VX" },
  { id: "zomato", title: "Zomato Clone", desc: "A Zomato-inspired food discovery website for Varanasi, built on the frontend with no backend.", tags: ["Frontend", "UI clone"], link: "", color: "#e8462f", mark: "Z" },
  { id: "portfolio", title: "Portfolio", desc: "This website: my work, learning and experiments in one place.", tags: ["React", "Vite", "Framer Motion"], link: "https://ayuxhyadav.netlify.app", color: "#2f6fed", mark: "AY" }
];
const answers = {
  "What are you learning?": "Frontend fundamentals, plus Node.js, APIs, databases and AI on the way to full-stack.",
  "What have you built?": "ZapFuel, Vyrox, a Zomato clone and this portfolio.",
  "Where do you study?": "BCA (2025–2028) at Rama University. Semester 3, with a 9.10 SGPA in semester 2.",
  "Are you open to internships?": "Yes. Email me at " + EMAIL + "."
};

const Reveal = ({ children, delay = 0, className }) => <motion.div className={className} initial={{ opacity: 0, y: 40, filter: "blur(12px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, amount: .2 }} transition={{ duration: .8, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
const Avatar = () => { const p = asset("photo"); return p ? <img className="avatar" src={p[1]} alt="Ayush Yadav" /> : <span className="avatar">AY</span> };

function Hero() {
  const ref = useRef(null), { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, .5], [.94, 1]), rotate = useTransform(scrollYProgress, [0, 1], [-40, 220]);
  const [tilt, setTilt] = useState({ x: 0, y: 0 }), media = asset("hero");
  const move = e => { const r = e.currentTarget.getBoundingClientRect(); setTilt({ x: ((e.clientY - r.top) / r.height - .5) * -30, y: ((e.clientX - r.left) / r.width - .5) * 50 }) };
  return <motion.div ref={ref} className="stage" style={{ scale }} onPointerMove={move} onPointerLeave={() => setTilt({ x: 0, y: 0 })}>
    {media ? (media[0].endsWith("mp4") ? <video src={media[1]} autoPlay muted loop playsInline /> : <img src={media[1]} alt="" />) :
      <div className="window"><div className="bar"><i /><i /><i /><span>ayush.jsx</span></div>
        <div className="scene" style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}><motion.div className="cube" style={{ rotateX: -18, rotateY: rotate }}>{["</>", "{ }", "AY", "( )", "#", "=>"].map((t, i) => <b key={t} className={"f" + i}>{t}</b>)}</motion.div></div></div>}
  </motion.div>
}

const Thumb = ({ p }) => { const img = asset(p.id); return img ? <img src={img[1]} alt={p.title + " screenshot"} /> : <span className="art" style={{ background: p.color, "--mark": p.id === "zapfuel" ? "#161614" : "#fff" }}><b>{p.mark}</b></span> };

function Work() {
  const [active, setActive] = useState(0);
  return <ul className="list">{projects.map((p, i) => {
    const on = i === active; return <motion.li key={p.id} layout className={on ? "on" : ""} onPointerEnter={e => e.pointerType === "mouse" && setActive(i)} onViewportEnter={() => window.matchMedia("(hover:none)").matches && setActive(i)} viewport={{ margin: "-45% 0px -45% 0px" }}>
      <motion.div layout="position"><button onClick={() => setActive(i)} aria-expanded={on}>{p.title}{!on && <span className="mini"><Thumb p={p} /></span>}</button>
        {on && <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="info"><p>{p.desc}</p><small>{p.tags.join(" · ")}</small>{p.link ? <a href={p.link} target="_blank" rel="noreferrer">View project ↗</a> : <small>Live link coming soon</small>}</motion.div>}</motion.div>
      <AnimatePresence>{on && <motion.a className="preview" href={p.link || undefined} target="_blank" rel="noreferrer" initial={{ opacity: 0, scale: .9, filter: "blur(10px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }}><Thumb p={p} /></motion.a>}</AnimatePresence>
    </motion.li>
  })}</ul>
}

function Ask() {
  const [q, setQ] = useState(""), [a, setA] = useState("");
  const ask = t => { setQ(t); const s = t.toLowerCase(); setA(answers[t] || (/learn|skill|stack|tech/.test(s) ? answers["What are you learning?"] : /project|built|work/.test(s) ? answers["What have you built?"] : /study|college|degree/.test(s) ? answers["Where do you study?"] : /intern|hire|job/.test(s) ? answers["Are you open to internships?"] : "I don't have an answer for that yet. Email me at " + EMAIL + ".")) };
  return <div><form onSubmit={e => { e.preventDefault(); q.trim() && ask(q) }}><span>+</span><input value={q} onChange={e => setQ(e.target.value)} placeholder="What would you like to know?" aria-label="Ask a question" /></form>
    <div className="chips">{Object.keys(answers).map(k => <button key={k} onClick={() => ask(k)}>{k} →</button>)}</div><p className="answer" aria-live="polite">{a}</p></div>
}

const Row = ({ label, children, id }) => <section className="row" id={id}><h4>{label}{id === "about" && asset("photo") && <img className="portrait" src={asset("photo")[1]} alt="Ayush Yadav" />}</h4><div>{children}</div></section>;

function App() {
  return <>
    <header><a className="brand" href="#top"><Avatar /><span>Ayush Yadav</span></a><nav><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav></header>
    <main id="top">
      <Reveal className="intro"><h1>I'm a curious developer,<br />building for the web, for people.</h1><p>BCA student · Kanpur, India · Open to internships</p></Reveal>
      <Hero />
      <Row label="About" id="about"><Reveal className="about"><p>I'm a BCA student at Rama University, learning to craft useful, expressive and accessible experiences. I stay curious, keep shipping and learn from every build.</p>
        <dl>{[["9.10", "Semester 2 SGPA"], ["04", "Projects built"], ["2028", "Graduation year"]].map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}</dl></Reveal></Row>
      <div className="marquee" aria-label="Skills"><div>{[0, 1].map(k => <span key={k} aria-hidden={k === 1}>{["HTML", "CSS", "JavaScript", "React", "Python", "Java", "Git", "GitHub", "Vite"].map(s => <em key={s}>{s}</em>)}</span>)}</div></div>
      <Row label="Selected work" id="work"><Work /></Row>
      <Row label="Learning"><Reveal>{[["Bachelor of Computer Applications", "Rama University, 2025–2028"], ["GenAI", "Tata"], ["Data Analytics", "Deloitte, Forage"], ["Certifications", "Cisco"]].map(([a, b]) => <div className="line" key={a}><b>{a}</b><span>{b}</span></div>)}</Reveal></Row>
      <Row label="Ask"><Reveal><Ask /></Reveal></Row>
      <section className="outro" id="contact"><Reveal><p>I'm early in my journey and building every week. If you're making something, or have an internship in mind, I'd like to hear about it.</p>
        {[["Email", "mailto:" + EMAIL], ["GitHub", GITHUB], ["LinkedIn", LINKEDIN]].map(([t, h]) => <a key={t} href={h} target={t === "Email" ? undefined : "_blank"} rel="noreferrer">{t} <span>→</span></a>)}</Reveal></section>
    </main>
    <footer><span>{EMAIL}</span><span>© 2026 Ayush Yadav</span><a href="#top">Back to top ↑</a></footer>
  </>
}
createRoot(document.getElementById("root")).render(<App />);
