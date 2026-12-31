import Link from "next/link";
import { PostCard } from "@/components/PostCard";
import { Section, Tags } from "@/components/Section";
import { ThoughtOfTheDay } from "@/components/ThoughtOfTheDay";
import { awards, education, experience, profile, projects, skills, spokenLanguages, stats, strengths } from "@/data/resume";
import { getPosts } from "@/lib/blog";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  sameAs: [profile.github, profile.linkedin].filter(Boolean),
};

export default function Home() {
  const posts = getPosts().slice(0, 2);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <div className="container-page py-20 sm:py-28">
        <p className="font-semibold text-indigo-600 dark:text-indigo-400">
          {profile.title} · {profile.location}
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl dark:text-white">{profile.name}</h1>
        <p className="mt-6 max-w-3xl text-xl text-slate-800 sm:text-2xl dark:text-slate-200">{profile.headline}</p>
        <p className="muted mt-4 max-w-2xl">Currently {profile.currentRole}.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#experience" className="btn-primary">
            View experience
          </a>
          <a href={`mailto:${profile.email}`} className="btn-secondary">
            Email me
          </a>
          {profile.linkedin && (
            <a href={profile.linkedin} className="btn-secondary">
              LinkedIn
            </a>
          )}
          <a href={profile.github} className="btn-secondary">
            GitHub
          </a>
        </div>
        <dl className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="card flex flex-col-reverse justify-end">
              <dt className="muted mt-1 text-sm">{stat.label}</dt>
              <dd className="text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Section id="about" eyebrow="About" title="Architect who still builds">
        <p className="max-w-3xl text-lg leading-8">{profile.summary}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {strengths.map((item) => (
            <div key={item.title} className="card">
              <h3 className="font-semibold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="muted mt-2">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="experience" eyebrow="Experience" title="Where I have made an impact">
        <ol className="space-y-10 border-l-2 border-slate-200 pl-6 dark:border-slate-800">
          {experience.map((role) => (
            <li key={role.company} className="relative">
              <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-indigo-600" aria-hidden="true" />
              <p className="muted text-sm">{role.period}</p>
              <h3 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
                {role.title} · {role.company}
              </h3>
              <p className="font-medium">{role.project}</p>
              <ul className="my-3 list-disc space-y-1.5 pl-5">
                {role.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <Tags items={role.stack} />
            </li>
          ))}
        </ol>
      </Section>

      <Section id="projects" eyebrow="Projects" title="Selected work">
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.name} className="card flex flex-col gap-3">
              <p className="muted text-sm">{project.domain}</p>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{project.name}</h3>
              <p>
                <strong>Problem:</strong> {project.problem}
              </p>
              <p className="mb-2">
                <strong>Contribution:</strong> {project.solution}
              </p>
              <div className="mt-auto">
                <Tags items={project.stack} />
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="skills" eyebrow="Skills" title="Technical toolkit">
        <div className="grid gap-4 md:grid-cols-2">
          {skills.map((skill) => (
            <div key={skill.group} className="card">
              <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">{skill.group}</h3>
              <Tags items={skill.items} />
            </div>
          ))}
        </div>
      </Section>

      <Section id="recognition" eyebrow="Recognition" title="Awards & education">
        <div className="grid gap-4 md:grid-cols-2">
          <ul className="card space-y-4">
            {awards.map((award) => (
              <li key={award.title}>
                <p className="font-semibold text-slate-900 dark:text-white">{award.title}</p>
                {award.detail && <p className="muted text-sm">{award.detail}</p>}
              </li>
            ))}
          </ul>
          <div className="card">
            <p className="font-semibold text-slate-900 dark:text-white">{education.degree}</p>
            <p className="muted">{education.school}</p>
            <p className="mt-6 font-semibold text-slate-900 dark:text-white">Languages</p>
            <p className="muted">{spokenLanguages.join(", ")}</p>
          </div>
        </div>
      </Section>

      <Section id="writing" eyebrow="Writing" title="Blog & thought of the day">
        <ThoughtOfTheDay />
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/blog" className="btn-secondary">
            All articles
          </Link>
          <Link href="/thoughts" className="btn-secondary">
            All thoughts
          </Link>
        </div>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Let’s talk">
        <p className="max-w-2xl">
          Interested in architecture or technical leadership roles, or want to discuss a system design problem? Send me an email.
        </p>
        <a href={`mailto:${profile.email}`} className="btn-primary mt-6">
          {profile.email}
        </a>
      </Section>
    </>
  );
}
