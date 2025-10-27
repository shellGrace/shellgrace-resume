import React from 'react';
import type { ResumeData } from '../types/resume';

const ContactLine: React.FC<{ data?: ResumeData['contact'] }> = ({ data }) => {
  if (!data) return null;
  const parts = [
    data.email && `📧 ${data.email}`,
    data.phone && `📞 ${data.phone}`,
    data.location && `📍 ${data.location}`,
    data.website && `🔗 ${data.website}`,
    data.github && `🐙 ${data.github}`,
    data.linkedin && `💼 ${data.linkedin}`,
  ].filter(Boolean) as string[];
  if (!parts.length) return null;
  return <div className="contact">{parts.join('  ·  ')}</div>;
};

const Resume: React.FC<{ data: ResumeData }> = ({ data }) => {
  return (
    <div className="resume">
      <header className="resume-header">
        <h1 className="name">{data.name}</h1>
        {data.title && <div className="subtitle">{data.title}</div>}
        <ContactLine data={data.contact} />
      </header>


      {data.summary && (
        <section className="section">
          <h3 className="section-title">个人简介</h3>
          <p className="paragraph">{data.summary}</p>
        </section>
      )}

      {!!(data.skills && data.skills.length) && (
        <section className="section">
          <h3 className="section-title">技能</h3>
          <ul className="tags">
            {data.skills!.map((s) => (
              <li key={s} className="tag">
                {s}
              </li>
            ))}
          </ul>
        </section>
      )}

      {!!(data.experiences && data.experiences.length) && (
        <section className="section">
          <h3 className="section-title">工作经历</h3>
          {data.experiences!.map((exp, idx) => (
            <div className="item" key={idx}>
              <div className="item-header">
                <div className="left">
                  <strong>{exp.role}</strong> @ {exp.company}
                </div>
                <div className="right">
                  {exp.period}
                  {exp.location ? ` · ${exp.location}` : ''}
                </div>
              </div>
              {!!(exp.bullets && exp.bullets.length) && (
                <ul className="bullets">
                  {exp.bullets!.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {!!(data.projects && data.projects.length) && (
        <section className="section">
          <h3 className="section-title">项目经历</h3>
          {data.projects!.map((p, idx) => (
            <div className="item" key={idx}>
              <div className="item-header">
                <div className="left">
                  <strong>{p.name}</strong>
                  {p.link ? (
                    <a href={p.link} className="link" target="_blank" rel="noreferrer">
                      （链接）
                    </a>
                  ) : null}
                </div>
              </div>
              {p.description && <p className="paragraph">{p.description}</p>}
              {!!(p.bullets && p.bullets.length) && (
                <ul className="bullets">
                  {p.bullets!.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {!!(data.education && data.education.length) && (
        <section className="section">
          <h3 className="section-title">教育经历</h3>
          {data.education!.map((edu, idx) => (
            <div className="item" key={idx}>
              <div className="item-header">
                <div className="left">
                  <strong>{edu.school}</strong> — {edu.degree}
                </div>
                <div className="right">{edu.period}</div>
              </div>
              {edu.location && <div className="muted">{edu.location}</div>}
            </div>
          ))}
        </section>
      )}
    </div>
  );
};

export default Resume;