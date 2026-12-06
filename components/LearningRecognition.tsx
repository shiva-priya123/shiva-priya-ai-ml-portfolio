
import {
  certifications,
  workshops,
  leadershipActivities,
  publications,
  communities,
  learningPosts
} from "@/lib/data";

export default function LearningRecognition() {
  return (
    <section id="learning">
      <h2 className="section-title">Learning & Recognition</h2>

      <div className="space-y-10 px-6 py-6">

        <div>
          <h3 className="mb-5 text-lg font-semibold">Certifications & Courses</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {certifications.map((item) => (
              <article key={item.title} className="rounded-xl border border-[var(--border)] p-4">
                <h4 className="text-sm font-semibold">{item.title}</h4>
                <p className="mt-2 text-xs text-muted">{item.provider}</p>
                <p className="mt-1 font-mono text-xs text-soft">{item.date}</p>
                <p className="mt-2 text-xs text-soft">{item.category}</p>
                {"link" in item && item.link && (
                  <a href={item.link} target="_blank" rel="noreferrer"
                    className="mt-3 inline-block text-xs underline">
                    View course
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold">Webinars & AI Events</h3>
          {workshops.map((item) => (
            <article key={item.title} className="rounded-xl border border-[var(--border)] p-4">
              <h4 className="text-sm font-semibold">{item.title}</h4>
              <p className="mt-1 text-xs text-muted">{item.organizer} · {item.date}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
            </article>
          ))}
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold">Research & Publications</h3>
          <div className="space-y-4">
            {publications.map((item) => (
              <article key={item.title} className="border-l-2 border-[var(--border)] pl-4">
                <h4 className="text-sm font-semibold">{item.title}</h4>
                <p className="mt-1 text-xs text-muted">{item.publisher}</p>
                <p className="mt-1 font-mono text-xs text-soft">{item.date}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold">Speaking & Volunteering</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {leadershipActivities.map((item) => (
              <article key={item.title + item.organization}
                className="rounded-xl border border-[var(--border)] p-4">
                <h4 className="text-sm font-semibold">{item.title}</h4>
                <p className="mt-1 text-xs text-muted">{item.organization}</p>
                <p className="mt-2 text-xs text-soft">{item.category} · {item.date}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold">Communities & Leadership</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {communities.map((item) => (
              <article key={item.title}
                className="rounded-xl border border-[var(--border)] p-4">
                <h4 className="text-sm font-semibold">{item.title}</h4>
                <p className="mt-1 text-xs text-muted">{item.organization}</p>
                <p className="mt-2 text-xs text-soft">{item.period}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold">Learning in Public</h3>
          <div className="space-y-4">
            {learningPosts.map((item) => (
              <article key={item.title} className="rounded-xl border border-[var(--border)] p-4">
                <h4 className="text-sm font-semibold">{item.title}</h4>
                <p className="mt-1 text-xs text-soft">{item.category}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
