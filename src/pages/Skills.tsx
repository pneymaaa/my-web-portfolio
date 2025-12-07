const skillGroups = [
  {
    title: 'Backend & Web Development',
    items: ['ASP.NET (C#/VB.Net)', '.NET MVC', 'RESTful API', 'TypeScript', 'React', 'Tailwind CSS'],
  },
  {
    title: 'Database',
    items: ['SQL Server', 'PostgreSQL', 'Store procedures/View'],
  },
  {
    title: 'DevOps & Tools',
    items: ['Git', 'Azure DevOps', 'SDLC'],
  },
  {
    title: 'Collaboration & Communication',
    items: ['Working with business teams', 'Problem-solving','Iterative development & feedback handling'],
  },
];

const Skills = () => {
  return (
    <section className="section">
      <div className="container stack">
        <div className="section-header">
          <p className="eyebrow">Skills</p>
          <h2>Expertise</h2>
          <p className="lede">
            Focused on building stable, scalable enterprise applications with ASP.NET and .NET MVC, combining clean engineering practices with BPMN-driven insights to deliver maintainable, business-aligned solutions.
          </p>
        </div>
        <div className="grid three">
          {skillGroups.map((group) => (
            <div key={group.title} className="card">
              <h3>{group.title}</h3>
              <ul className="list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
