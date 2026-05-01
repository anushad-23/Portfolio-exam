import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <div className="profile-card">
          <h1>Anusha Dronamraju</h1>
          <p className="subtitle">Aspiring software developer, problem solver, and creator.</p>
          <p>
            Welcome to my portfolio site. Explore my work and connect with me on CodeChef,
            GitHub, and LinkedIn.
          </p>
          <div className="links">
            <a
              href="https://www.codechef.com/users/anusha_0009"
              target="_blank"
              rel="noopener noreferrer"
            >
              CodeChef
            </a>
            <a
              href="https://github.com/anushad-23"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/anusha-dronamraju-3b8155369"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
          <div className="content-grid">
            <section className="section-card">
              <h2>Education</h2>
              <div className="list-item">
                <h3>Bachelor of Technology in Computer Science</h3>
                <p>KL University • 2024 - 2028</p>
              </div>
              <div className="list-item">
                <h3>Senior Secondary Education</h3>
                <p>Hyderabad Public School • Completed 2024</p>
              </div>
            </section>

            <section className="section-card">
              <h2>Projects</h2>
              <div className="project-item">
                <h3>Test Buddy</h3>
                <p>An intelligent test preparation app to manage quizzes and track student progress.</p>
              </div>
              <div className="project-item">
                <h3>Smart Trip Planner</h3>
                <p>A trip planning tool designed to create efficient routes and itinerary suggestions.</p>
              </div>
              <div className="project-item">
                <h3>Fake Job Detector</h3>
                <p>A system to identify fraudulent job postings using pattern analysis and validation checks.</p>
              </div>
            </section>
          </div>
        </div>
      </header>
    </div>
  );
}

export default App;
