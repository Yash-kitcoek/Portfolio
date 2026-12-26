import { profile } from "../../data";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="max-w-[1100px] mx-auto px-5 py-8 flex flex-wrap justify-between gap-4">
        <p className="soft">© {new Date().getFullYear()} {profile.name}. Built with React and Tailwind CSS.</p>
        <SocialLinks />
      </div>
    </footer>
  );
}
