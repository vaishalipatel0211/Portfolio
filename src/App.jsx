import React, { useEffect, useState } from 'react';
import {
  ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, BriefcaseBusiness,
  Check, Code2, Download, Github, GraduationCap, Linkedin,
  Mail, MapPin, Menu, MessageCircle, Send, Sparkles, Terminal, X,
} from 'lucide-react';

const socialLinks = {
  github: 'https://github.com/vaishalipatel0211',
  linkedin: 'https://www.linkedin.com/in/vaishali-patel-4993a8349',
  leetcode: 'https://leetcode.com/u/VaishaliPatel0211/',
};
const navigation = [
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Journey', 'journey'],
  ['Contact', 'contact'],
];
const skillGroups = [
  { title: 'Programming', icon: Code2, items: ['Java', 'Python', 'C', 'JavaScript', 'PHP', 'SQL'] },
  { title: 'Frontend', icon: Terminal, items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap'] },
  { title: 'Backend & Data', icon: BriefcaseBusiness, items: ['Node.js', 'Express.js', 'Flask', 'REST APIs', 'MySQL', 'MongoDB', 'SQLite'] },
  { title: 'Tools & Concepts', icon: Sparkles, items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Linux', 'DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'Manual Testing', 'API Testing', 'Problem Solving', 'Teamwork', 'Communication'] },
];

const projects = [
  {
    number: '01',
    category: 'Machine Learning · Web App',
    title: 'AI-Based Dropout Prediction',
    description: 'An academic risk prediction system that uses student performance and attendance information to identify potential dropout risks and support counselling recommendations.',
    details: ['Performance analysis', 'Risk categorization', 'Counselling recommendations', 'Data validation'],
    stack: ['Python', 'Machine Learning', 'Flask', 'MySQL'],
  },
  {
    number: '02',
    category: 'Full Stack · Productivity',
    title: 'Task Management System',
    githubUrl: 'https://github.com/vaishalipatel0211/task-manager-app',
    description: 'A responsive task management application for creating, updating, deleting, and tracking daily activities, with secure account registration and login.',
    details: ['User registration and login', 'Password hashing', 'Task creation and tracking', 'Responsive interface'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Flask', 'SQLite'],
  },
  {
    number: '03',
    category: 'Full Stack · Developer Tool',
    title: 'LeetCode Clone',
    githubUrl: 'https://github.com/vaishalipatel0211/leetcode-clone',
    description: 'A coding practice platform inspired by online programming websites, with an interactive interface for exploring coding problems and descriptions.',
    details: ['Interactive problem interface', 'Coding problem listings', 'Frontend and backend integration', 'MongoDB data management'],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
  },
];

function SocialLink({ platform, compact = false }) {
  const Icon = platform === 'github' ? Github : platform === 'linkedin' ? Linkedin : Code2;
  const label = platform === 'leetcode' ? 'LeetCode' : platform[0].toUpperCase() + platform.slice(1);
  const href = socialLinks[platform];
  return href ? (
    <a className={`social-link${compact ? ' compact' : ''}`} href={href} target="_blank" rel="noreferrer" aria-label={label}>
      <Icon size={18} />
      {!compact && <span>{label}</span>}
      {compact && <span className="sr-only">{label}</span>}
    </a>
  ) : (
    <span className={`social-link unavailable${compact ? ' compact' : ''}`} title={`Add your ${label} profile URL in src/App.jsx`} aria-label={`${label} link not configured`}>
      <Icon size={18} />
      {!compact && <span>{label}</span>}
      {compact && <span className="sr-only">{label} link not configured</span>}
    </span>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [roleIndex, setRoleIndex] = useState(0);
  const [formState, setFormState] = useState('');
  const [resumeAvailable, setResumeAvailable] = useState(false);
  const roles = ['Software Engineer', 'Frontend Developer', 'Problem Solver', 'Tech Enthusiast'];

  useEffect(() => {
    let active = true;
    fetch('/resume.pdf', { method: 'HEAD' })
      .then((response) => {
        if (active) setResumeAvailable(response.ok);
      })
      .catch(() => {
        if (active) setResumeAvailable(false);
      });

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));

    const typingTimer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 2500);
    return () => {
      active = false;
      revealObserver.disconnect();
      sectionObserver.disconnect();
      window.clearInterval(typingTimer);
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormState('Your message is ready, but this portfolio has no email service connected yet. Please email me directly or connect a service such as Formspree before using this form.');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Vaishali Patel home"><span>V</span>P<span className="brand-dot">.</span></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div className={`nav-links${menuOpen ? ' open' : ''}`}>
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={closeMenu} className={activeSection === id ? 'active' : ''}>{label}</a>
            ))}
            <a className="nav-contact" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight size={15} /></a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="status-dot" /> Open to internship opportunities</div>
            <p className="hero-greeting">Hi, I&apos;m <span>Vaishali Patel</span></p>
            <h1>Aspiring Software<br /><span className="gradient-text">Engineer</span></h1>
            <div className="role-line" aria-live="polite"><span className="role-prefix">I&apos;m a </span><span className="typed-role">{roles[roleIndex]}</span><span className="typing-cursor" aria-hidden="true">|</span></div>
            <p className="hero-intro">I&apos;m a Computer Science Engineering student passionate about software development, problem-solving, and building practical web applications. I enjoy learning new technologies and turning ideas into useful digital solutions.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View My Projects <ArrowRight size={17} /></a>
              {resumeAvailable
                ? <a className="button button-secondary" href="/resume.pdf" download="Vaishali-Patel-Resume.pdf">Download Resume <Download size={17} /></a>
                : <a className="button button-secondary" href="/resume.pdf" target="_blank" rel="noreferrer">View Resume <Download size={17} /></a>}
            </div>
            <div className="hero-socials" aria-label="Social profiles">
              <span>FIND ME ON</span><SocialLink platform="github" compact /><SocialLink platform="linkedin" compact /><SocialLink platform="leetcode" compact />
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="photo-glow">
              <div className="photo-frame">
                <img src={`${import.meta.env.BASE_URL}images/profile.jpg`} alt="Vaishali Patel" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling.style.display = 'grid'; }} />
                <div className="photo-placeholder" aria-hidden="true"><span>VP</span><small>Vaishali Patel</small></div>
              </div>
            </div>
            <div className="floating-card card-code"><span className="mini-icon"><Code2 size={16} /></span><div><strong>Build</strong><small>with purpose</small></div></div>
            <div className="floating-card card-location"><MapPin size={16} /><span>Ghaziabad, India</span></div>
            <div className="visual-caption"><span className="caption-line" /> Curious mind. Thoughtful code.</div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </section>

        <section className="section-wrap about-section" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Building with curiosity.<br /><span className="gradient-text">Growing with intent.</span></>} />
          <div className="about-grid">
            <div className="about-copy reveal">
              <p>I&apos;m a motivated B.Tech Computer Science &amp; Engineering student at Raj Kumar Goel Institute of Technology, pursuing graduation in 2027. I have strong knowledge of Java, Python, JavaScript, SQL, data structures and algorithms, and full stack web development.</p>
              <p>I&apos;m experienced in building academic and personal projects involving web applications and machine learning. My interests include frontend and backend development, REST APIs, databases, software testing, debugging, cybersecurity fundamentals, and solving algorithmic problems.</p>
              <a className="text-link" href="#contact">Let&apos;s connect <ArrowUpRight size={16} /></a>
            </div>
            <div className="stats-grid reveal">
              <div className="stat-card"><span className="stat-number">2027</span><span className="stat-label">B.Tech CSE</span><span className="stat-detail">Expected graduation</span></div>
              <div className="stat-card"><span className="stat-number">8.49<span className="stat-unit">/10</span></span><span className="stat-label">CGPA</span><span className="stat-detail">Current academic score</span></div>
              <div className="stat-card stat-wide"><span className="stat-number">600<span className="stat-unit">+</span></span><span className="stat-label">LeetCode problems</span><span className="stat-detail">Programming practice</span></div>
            </div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <SectionHeading eyebrow="WHAT I WORK WITH" title={<>Tools for <span className="gradient-text">building better.</span></>} description="A growing toolkit grounded in hands-on learning and project experience." />
          <div className="skills-grid">
            {skillGroups.map(({ title, icon: Icon, items }, index) => (
              <article className={`skill-card reveal delay-${index + 1}`} key={title}>
                <div className="skill-card-heading"><span className="skill-icon"><Icon size={19} /></span><h3>{title}</h3></div>
                <div className="skill-tags">{items.map((item) => <span className="skill-tag" key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
          <p className="skills-note"><span className="status-dot" /> Skills reflect technologies and concepts I&apos;ve studied or used in projects.</p>
        </section>
        <section className="section-wrap projects-section" id="projects">
          <SectionHeading eyebrow="SELECTED WORK" title={<>Projects with a <span className="gradient-text">purpose.</span></>} description="A selection of practical work exploring useful problems and thoughtful solutions." />
          <div className="projects-list">
            {projects.map((project) => (
              <article className="project-card reveal" key={project.number}>
                <div className="project-topline"><span className="project-number">{project.number}</span><span className="project-category">{project.category}</span></div>
                <div className="project-content">
                  <div><h3>{project.title}</h3><p>{project.description}</p></div>
                  <div className="project-details">{project.details.map((detail) => <span key={detail}><Check size={14} />{detail}</span>)}</div>
                </div>
                <div className="project-footer">
                  <div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <div className="project-links">
                    {project.githubUrl
                      ? <a className="project-link" href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={16} /> View on GitHub <ArrowUpRight size={14} /></a>
                      : <span className="project-link-disabled">Repository not shared</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="section-wrap journey-section" id="journey">
          <SectionHeading eyebrow="EDUCATION & EXPERIENCE" title={<>The journey <span className="gradient-text">so far.</span></>} description="Learning the foundations and putting them into practice." />
          <div className="journey-grid">
            <div className="journey-column">
              <h3 className="column-heading"><GraduationCap size={19} /> Education</h3>
              <div className="timeline">
                <article className="timeline-item reveal"><span className="timeline-dot" /><span className="timeline-date">2023 — 2027</span><h4>B.Tech — Computer Science &amp; Engineering</h4><p>Raj Kumar Goel Institute of Technology</p><div className="timeline-meta"><span>Ghaziabad, Uttar Pradesh</span><span className="pill">CGPA 8.49/10</span></div></article>
                <article className="timeline-item reveal"><span className="timeline-dot" /><span className="timeline-date">Class XII</span><h4>Senior Secondary Education</h4><p>Sant Atulanand Residential Academy</p><div className="timeline-meta"><span>Percentage</span><span className="pill">80.80%</span></div></article>
                <article className="timeline-item reveal"><span className="timeline-dot" /><span className="timeline-date">Class X</span><h4>Secondary Education</h4><p>Sant Atulanand Residential Academy</p><div className="timeline-meta"><span>Percentage</span><span className="pill">83.50%</span></div></article>
              </div>
            </div>
            <div className="journey-column">
              <h3 className="column-heading"><BriefcaseBusiness size={18} /> Experience</h3>
              <article className="experience-card reveal">
                <span className="experience-label"><span className="status-dot" /> Internship</span>
                <h4>Frontend Developer Intern</h4>
                <p className="experience-description">Worked with HTML, CSS, and JavaScript to develop and improve web page interfaces. Assisted in creating responsive layouts and user-friendly website components, then improved frontend functionality through debugging and testing.</p>
                <div className="project-tags"><span>HTML</span><span>CSS</span><span>JavaScript</span><span>Responsive UI</span></div>
              </article>
              <div className="achievement-card reveal">
                <span className="achievement-icon"><Sparkles size={18} /></span>
                <div><h4>Problem-solving achievement</h4><p>Solved 600+ programming problems on LeetCode, practiced data structures and algorithms, and continued strengthening problem-solving abilities through consistent programming practice.</p></div>
                <div className="achievement-socials"><SocialLink platform="leetcode" /><SocialLink platform="github" /></div>
              </div>
            </div>
          </div>
        </section>
        <section className="section-wrap resume-section" id="resume">
          <div className="resume-card reveal">
            <div className="resume-icon"><ArrowDownToLine size={23} /></div>
            <div className="resume-copy"><span className="eyebrow">MY RESUME</span><h2>A closer look at my journey.</h2><p>{resumeAvailable ? 'View or download my complete resume.' : 'Resume PDF unavailable.'}</p></div>
            <div className="resume-actions">
              {resumeAvailable
                ? <><a className="button button-primary" href="/resume.pdf" download="Vaishali-Patel-Resume.pdf">Download Resume <Download size={16} /></a><a className="button button-secondary" href="/resume.pdf" target="_blank" rel="noreferrer">View Resume <ArrowUpRight size={16} /></a></>
                : <span className="resume-missing">Resume PDF unavailable</span>}
            </div>
          </div>
        </section>
        <section className="section-wrap contact-section" id="contact">
          <SectionHeading eyebrow="GET IN TOUCH" title={<>Have an opportunity in mind?<br /><span className="gradient-text">Let&apos;s talk.</span></>} description="I’m open to internship opportunities, thoughtful collaborations, and conversations about building useful products." />
          <div className="contact-grid">
            <div className="contact-info reveal">
              <a className="contact-method" href="mailto:vaishalipatel0211@gmail.com"><span className="contact-icon"><Mail size={18} /></span><span><small>EMAIL ME</small><strong>vaishalipatel0211@gmail.com</strong></span><ArrowUpRight size={16} /></a>
              <a className="contact-method" href="tel:+918604882170"><span className="contact-icon"><MessageCircle size={18} /></span><span><small>CALL ME</small><strong>+91 86048 82170</strong></span><ArrowUpRight size={16} /></a>
              <div className="contact-location"><MapPin size={17} /><span>Ghaziabad, Uttar Pradesh, India</span></div>
              <div className="contact-socials"><SocialLink platform="github" /><SocialLink platform="linkedin" /><SocialLink platform="leetcode" /></div>
            </div>
            <form className="contact-form reveal" onSubmit={handleSubmit}>
              <div className="form-row"><label>Your name<input name="name" type="text" placeholder="Jane Smith" required minLength="2" autoComplete="name" /></label><label>Email address<input name="email" type="email" placeholder="jane@example.com" required autoComplete="email" /></label></div>
              <label>Subject<input name="subject" type="text" placeholder="What would you like to discuss?" required minLength="3" /></label>
              <label>Message<textarea name="message" rows="4" placeholder="Tell me a little about it..." required minLength="10" /></label>
              <button className="button button-primary form-submit" type="submit">Send Message <Send size={16} /></button>
              {formState && <p className="form-notice" role="status">{formState}</p>}
              <p className="form-helper">This form currently has no email service connected. Submitting will not send or store your message.</p>
            </form>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span>V</span>P<span className="brand-dot">.</span></a>
        <p>Designed and built with care by Vaishali Patel.</p>
        <span className="copyright">© {new Date().getFullYear()} Vaishali Patel</span>
      </footer>

      <a href="#home" className="back-to-top" aria-label="Back to top"><ArrowUpRight size={18} /></a>
    </>
  );
}
export default App;
