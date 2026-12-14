import Image from "next/image";
import { site, type TeamMember } from "@/site.config";
import { Reveal } from "../motion";

/** Hidden when `members` in site.config.ts is empty. */
export function Team() {
  if (site.members.length === 0) return null;
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <Reveal className="max-w-2xl">
        <p className="text-sm font-semibold tracking-widest text-purple uppercase">The team</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Made by four people from the Apple Developer Academy.</h2>
      </Reveal>
      <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {site.members.map((m, i) => (
          <li key={m.name}>
            <Reveal delay={i * 0.08} className="h-full">
              <Member member={m} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

const linkClass =
  "grid h-9 w-9 place-items-center rounded-full bg-fill transition-colors hover:bg-purple hover:text-on-purple";

function Member({ member: m }: { member: TeamMember }) {
  return (
    <div className="card flex h-full flex-col overflow-hidden">
      <div className="relative h-44 overflow-hidden bg-purple-soft sm:h-52">
        <Image
          src={m.avatar}
          alt={`Illustrated portrait of ${m.name}`}
          width={501}
          height={667}
          className="absolute bottom-0 left-1/2 h-[115%] w-auto max-w-none -translate-x-1/2"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xl font-bold">{m.name}</p>
        <p className="text-xs font-medium text-ink-soft">{m.fullName}</p>
        <p className="mt-1 text-sm font-semibold text-purple">{m.role}</p>
        {(m.linkedin || m.github) && (
          <div className="mt-auto flex gap-2 pt-4">
            {m.linkedin && (
              <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`} className={linkClass}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6.1V21h-4v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H9z" />
                </svg>
              </a>
            )}
            {m.github && (
              <a href={m.github} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on GitHub`} className={linkClass}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                  <path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z" />
                </svg>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
