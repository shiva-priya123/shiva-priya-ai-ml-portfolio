
import { profile } from "@/lib/data";
import EmailLink from "./EmailLink";

export default function Contact() {
  return (
    <section id="contact">
      <h2 className="section-title">Contact</h2>

      <div className="px-6 py-6 text-[14px] text-muted">
        <p>Open to interesting work and collaborations. Say hi:</p>

        <EmailLink className="mt-3 inline-block font-mono text-fg underline underline-offset-4">
          {profile.email}
        </EmailLink>

        <div className="mt-4 flex gap-4 font-mono text-xs">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-fg"
          >
            GitHub
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-fg"
          >
            LinkedIn
          </a>

          {profile.x && (
            <a
              href={profile.x}
              target="_blank"
              rel="noreferrer"
              className="hover:text-fg"
            >
              X
            </a>
          )}
        </div>
      </div>

      <p className="border-t border-line px-6 py-5 font-mono text-[11px] text-soft">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </section>
  );
}
