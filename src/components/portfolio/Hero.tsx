import { useEffect, useState } from "react";
import { profile } from "../../data";
import { SocialLinks } from "./SocialLinks";

export function Hero() {
  return (
    <section id="home" className="section grid md:grid-cols-2 gap-10 items-center">
      <div>
        <p className="soft">{profile.status}</p>
        <h1 className="text-4xl sm:text-5xl mt-3">Hi, I'm {profile.name}</h1>
        <TypingText words={profile.typingTitles} />
        <p className="soft mt-4">{profile.intro}</p>

        <div className="flex flex-wrap gap-3 mt-6">
          <a href="#projects" className="button">View Projects</a>
          <a href="#contact" className="button button-outline">Contact Me</a>
        </div>
        <div className="mt-6">
          <SocialLinks />
        </div>
      </div>

      <img src={profile.photo} alt={profile.name} className="card w-full max-w-sm mx-auto" />
    </section>
  );
}

// Types a word letter by letter, waits, deletes it, then moves to the next word.
function TypingText({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    const finished = !deleting && text === word;
    const speed = finished ? 1500 : deleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (finished) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((index + 1) % words.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [words, index, text, deleting]);

  return <p className="link text-2xl mt-3 h-8">{text}|</p>;
}
