"use client";

import { FiArrowUpRight, FiPlus } from "react-icons/fi";
import careerArray from "../datas/career";
import jobsData from "../datas/jobs.json";
import "../styles/chapters.css";

export type { DescriptiveButton } from "../datas/career";

type Job = (typeof jobsData)[number];

export function JobCard({
  compagny,
  type,
  tasks,
  roles,
  period,
  achievements,
  technologie,
  startOpen = false,
}: Job & { startOpen?: boolean }) {
  return (
    <details className="career-job" open={startOpen}>
      <summary className="career-job-summary">
        <div className="career-job-heading">
          <span className="career-job-period">
            {period.replace(/\./g, " ").replace(" - ", " — ")}
          </span>
          <h3>{compagny}</h3>
          <span className="career-job-role">{type}</span>
        </div>
        <span className="career-job-toggle" aria-hidden="true"><FiPlus /></span>
      </summary>
      <div className="career-job-content">
        <div className="career-job-roles">
          {roles.map((role) => <span key={role}>{role}</span>)}
        </div>
        <div className="career-job-columns">
          <div>
            <h4>Les projets</h4>
            <ul>
              {achievements.map((achievement) => (
                <li key={achievement}><FiArrowUpRight aria-hidden="true" />{achievement}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Sur le terrain</h4>
            <ul>{tasks.map((task) => <li key={task}>{task}</li>)}</ul>
          </div>
        </div>
        <div className="career-job-stack" aria-label="Technologies utilisées">
          {technologie.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
      </div>
    </details>
  );
}

export default function Career() {
  return (
    <section className="career-section" id="career" aria-labelledby="career-title">
      <div className="section-shell">
        <div className="career-heading reveal">
          <p className="eyebrow"><span>02 / LE PARCOURS</span><span className="career-heading-line" /></p>
          <h2 className="section-heading" id="career-title">Chaque chapitre<br />compte<span className="career-heading-dot">.</span></h2>
          <p className="career-intro">De Bukavu à Kinshasa, j’apprends, je construis et je fais avancer les projets. Voici le chemin parcouru.</p>
        </div>
        <div className="career-layout">
          <aside className="career-origins reveal" aria-label="Formation et parcours">
            <div className="career-origins-heading">
              <span className="career-small-star" aria-hidden="true">✳</span>
              <h3>La curiosité<br />comme moteur.</h3>
            </div>
            {careerArray.map((chapter, index) => {
              const Icon = chapter.icon;
              return (
                <details className="career-origin" key={chapter.id} open={index === 0}>
                  <summary><Icon aria-hidden="true" /><span>{chapter.name}</span><FiPlus className="career-origin-plus" aria-hidden="true" /></summary>
                  <div className="career-origin-content"><p>{chapter.content}</p>{chapter.subContent && <p className="career-origin-notes">{chapter.subContent}</p>}</div>
                </details>
              );
            })}
            <span className="career-origins-caption">APPRENDRE. ESSAYER. RECOMMENCER.</span>
          </aside>
          <div className="career-timeline">
            <div className="career-timeline-caption"><span>EXPÉRIENCES PROFESSIONNELLES</span><span>2023 →</span></div>
            {jobsData.map((job, index) => (
              <div className="career-timeline-item reveal" key={job.id}>
                <span className="career-timeline-marker" aria-hidden="true">{String(jobsData.length - index).padStart(2, "0")}</span>
                <JobCard {...job} startOpen={index === 0} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
