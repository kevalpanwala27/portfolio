import type { Metadata } from "next";
import { AppBar } from "@/components/shell/AppBar";
import { AppScreen } from "@/components/shell/AppScreen";
import { resumeContacts, resumeEarlier, resumeEducation, resumeJobs, resumeLearning, resumeProjects, resumeSkills, resumeSummary } from "@/content/resume";
import { pageMetadata } from "@/lib/metadata";
import { city, jobTitle, siteName } from "@/lib/site";
import { PrintButton } from "./PrintButton";
import styles from "./resume.module.css";

export const metadata: Metadata = pageMetadata({ title: "Resume", description: resumeSummary, path: "/resume", type: "profile" });

// On screen this is a document opened in the phone's Files app. On paper it is a plain A4 resume (see resume.module.css).
export default function ResumePage() {
  return (
    <AppScreen enter>
      <div className={styles.page}>
        <AppBar back={{ href: "/", label: "Home" }} action={<PrintButton />} />
        <div className={`${styles.crumbs} no-print`}>
          <span>Files</span>
          <span aria-hidden="true">/</span>
          <span>Resume</span>
        </div>
        <article className={styles.sheet}>
          <header className={styles.head}>
            <h1 className={styles.name}>{siteName}</h1>
            <div className={styles.role}>{jobTitle} · {city}</div>
            <ul className={styles.contacts} aria-label="Contact">
              {resumeContacts.map((contact) => (
                <li key={contact.href}><a href={contact.href}>{contact.label}</a></li>
              ))}
            </ul>
            <p className={styles.summary}>{resumeSummary}</p>
          </header>

          <section className={styles.section} aria-labelledby="resume-experience">
            <h2 id="resume-experience" className={styles.sectionTitle}>Experience</h2>
            <div className={styles.sectionBody}>
              {resumeJobs.map((job) => (
                <div key={job.company} className={styles.entry}>
                  <div className={styles.entryHead}>
                    <h3 className={styles.entryName}>{job.company} <span className={styles.entryRole}>· {job.role}</span></h3>
                    <span className={styles.entryMeta}>{job.when} · {job.where}</span>
                  </div>
                  <ul className={styles.bullets}>
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="resume-earlier">
            <h2 id="resume-earlier" className={styles.sectionTitle}>Earlier experience</h2>
            <div className={styles.sectionBody}>
              <p className={styles.lines}>{resumeEarlier}</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="resume-projects">
            <h2 id="resume-projects" className={styles.sectionTitle}>Projects and open source</h2>
            <div className={styles.sectionBody}>
              {resumeProjects.map((project) => (
                <p key={project.label} className={styles.lines}>
                  <strong>{project.label}</strong> {project.before}
                  {project.link ? <a className={styles.link} href={project.link.href}>{project.link.label}</a> : null}
                  {project.after}
                </p>
              ))}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="resume-skills">
            <h2 id="resume-skills" className={styles.sectionTitle}>Skills</h2>
            <div className={styles.sectionBody}>
              <dl className={styles.rows}>
                {resumeSkills.map((group) => (
                  <div key={group.label} style={{ display: "contents" }}>
                    <dt>{group.label}</dt>
                    <dd>{group.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="resume-education">
            <h2 id="resume-education" className={styles.sectionTitle}>Education</h2>
            <div className={styles.sectionBody}>
              <p className={styles.lines}>{resumeEducation}</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="resume-learning">
            <h2 id="resume-learning" className={styles.sectionTitle}>Currently learning</h2>
            <div className={styles.sectionBody}>
              <p className={styles.lines}>{resumeLearning.path} {resumeLearning.progress}</p>
              <p className={styles.small}>{resumeLearning.rule}</p>
            </div>
          </section>
        </article>
      </div>
    </AppScreen>
  );
}
