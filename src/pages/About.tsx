const About = () => {
  return (
    <section className="section">
      <div className="container stack">
        <div className="section-header">
          <p className="eyebrow">About</p>
          <h2>About Me</h2>
          <p className="lede">
              I’m .NET Developer with 4+ years of experience building and maintaining enterprise web applications using ASP.NET (C#/VB.Net) and .NET MVC. 
             </p>
             <p className="lede">
              I focus on clean engineering, structured SDLC practices, and translating business workflows into stable, high-performing systems. 
             </p>
             <p className="lede">
              I also explore practical uses of AI in development, using AI-assisted tools to speed up coding, improve quality, and streamline everyday work.
             </p>
        </div>
        <div className="card">
          <h3>  Work Values </h3>
          <ul className="list">
              <li>
                <p>⚙️ Clean, maintainable code <br></br>
                Emphasizes clarity, consistency, and long-term sustainability in every technical solution.
                </p>
              </li> 

              <li>
                <p>🔄 Business-aligned solutions <br></br>
                Builds systems that reflect real operational workflows and support measurable business improvements.
                </p>
              </li> 

              <li>
                <p>🚀 Reliable development process<br></br>
                Operates within structured SDLC practices, ensuring stable delivery, efficient iteration, and dependable CI/CD pipelines.
                </p>
              </li> 

              <li>
                <p>🤖 AI-enhanced productivity<br></br>
                Leverages AI-assisted tools to accelerate development, improve code quality, and streamline routine engineering tasks.
                </p>
              </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
