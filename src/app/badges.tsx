const groups = [
  { title: "Cloud & infrastructure", skills: ["Kubernetes", "AWS", "Docker", "Terraform", "DevOps", "GitOps", "Cloud-Native"] },
  { title: "Software & systems", skills: ["Java", "Golang", "TypeScript", "Python", "Microservices", "Distributed Systems", "Event-Driven Architecture"] },
  { title: "Architecture", skills: ["System Design", "High Availability", "High Performance Computing", "Scalability"] },
  { title: "AI & infrastructure", skills: ["AI Infrastructure", "AI-Assisted Development", "AI Agent Environments", "Secure Sandboxes"] },
];

export const Badges = () => (
  <section className="skills-section section-rule" aria-labelledby="skills-heading">
    <div className="skills-intro">
      <p className="section-eyebrow">What I work with</p>
      <h2 id="skills-heading">Skills &amp; expertise</h2>
      <p className="skills-description">
        The tools and practices I use to build reliable, scalable systems.
      </p>
    </div>
    <div className="skills-grid">
      {groups.map((group) => (
        <div className="skills-card" key={group.title}>
          <h3>{group.title}</h3>
          <ul className="skills-list">
            {group.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);
