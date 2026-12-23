import { profile } from "../../data/portfolio";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-14 text-center lg:px-10">
        <a href="#accueil" className="font-display text-2xl font-extrabold tracking-[0.12em]">
          {profile.logo}
          <span className="text-primary">.</span>
        </a>
        <p className="text-sm text-muted-foreground">
          {profile.role} créative · {profile.city}
        </p>
        <SocialLinks withEmail />
        <p className="mt-4 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.fullName}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
