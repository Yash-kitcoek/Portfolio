import { socialLinks } from "../../data";

export function SocialLinks() {
  return (
    <div className="flex gap-5">
      {socialLinks.map((link) => (
        <a key={link.name} href={link.url} target="_blank" rel="noreferrer" className="link">
          {link.name}
        </a>
      ))}
    </div>
  );
}
