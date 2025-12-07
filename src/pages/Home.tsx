import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <section className="hero">
      <div className="container">
        <p className="eyebrow">Hi, I'm Kamila (She/Her)</p>
        <h1>Full-stack .NET Developer</h1>
        <p className="lede">
          I build reliable, enterprise-ready web applications using ASP.NET (C#/VB.Net) and .NET MVC. 
        </p>
        <p className="lede">
          Passionate about building clean and scalable systems
        </p>
        <div className="actions">
          <Link to="/projects" className="btn primary">
            Projects
          </Link>
          {/* <Link to="/contact" className="btn ghost">
            Contacts
          </Link> */}
        </div>
      </div>
    </section>
  );
};

export default Home;
