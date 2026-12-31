import { ArrowUp, ArrowUpRight, Copy, Check } from "lucide-react";
import { useState } from "react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "./icons";

const email = "kritanshchilwal@gmail.com";
const links = [
  ["GitHub", "https://github.com/krtxnsh", GithubIcon],
  ["LinkedIn", "https://linkedin.com/in/kritansh-chilwal-90b399364", LinkedinIcon],
  ["Instagram", "https://instagram.com/krtxnsh", InstagramIcon],
];

export function Socials() {
  return <div className="socials">
    {links.map(([label, url, Icon]) => <a key={label} href={url} aria-label={label} target="_blank" rel="noreferrer">
      <Icon size={21} strokeWidth={1.8}/>
    </a>)}
  </div>;
}

export default function Contact() {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied");
    } catch {
      setStatus("Select the address to copy it");
    }
    setTimeout(() => setStatus(""), 2500);
  }
  return <footer id="contact" className="section">
    <p className="contact-intro">Have something in mind?</p>
    <h2><a href={"mailto:" + email}>Let’s talk <ArrowUpRight/></a></h2>
    <div className="address">
      <a href={"mailto:" + email}>{email}</a>
      <button className="circle" aria-label="Copy email address" onClick={copy}>
        {status === "Email copied" ? <Check size={18}/> : <Copy size={18}/>}
      </button>
      <span role="status">{status}</span>
    </div>
    <div className="credits">
      <span>© {new Date().getFullYear()} Kritansh Chilwal</span>
      <Socials/>
      <a href="#hero">Back to top <ArrowUp size={16}/></a>
    </div>
  </footer>;
}
