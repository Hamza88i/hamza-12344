import { Hono } from 'hono'

const app = new Hono()

app.get('/api/contact', (c) => {
  return c.json({ status: 'ok', message: 'Contact API endpoint ready' })
})

app.post('/api/contact', async (c) => {
  try {
    const body = await c.req.json()
    const { name, email, message } = body
    if (!name || !email || !message) {
      return c.json({ error: 'All fields are required' }, 400)
    }
    return c.json({ status: 'success', message: 'Message received! I will get back to you soon.' })
  } catch {
    return c.json({ error: 'Invalid request' }, 400)
  }
})

app.get('/', (c) => {
  const html = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hamza Yousaf | AI Developer &amp; Software Engineer</title>
  <meta name="description" content="Hamza Yousaf - AI Developer, Software Engineer & Entrepreneur. Building cutting-edge AI solutions, web applications, and SaaS products.">
  <meta name="keywords" content="Hamza Yousaf, AI Developer, Software Engineer, Entrepreneur, SaaS, Web Development, Python, Automation">
  <meta property="og:title" content="Hamza Yousaf | AI Developer & Software Engineer">
  <meta property="og:description" content="Building cutting-edge AI solutions, web applications, and SaaS products.">
  <meta property="og:type" content="website">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="/static/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.1/css/all.min.css" rel="stylesheet">
  <link rel="stylesheet" href="/static/style.css">
</head>
<body>
  <!-- Custom Cursor -->
  <div class="cursor-dot" id="cursorDot"></div>
  <div class="cursor-ring" id="cursorRing"></div>

  <!-- Scroll Progress -->
  <div class="scroll-progress" id="scrollProgress"></div>

  <!-- Floating Navbar -->
  <nav class="navbar" id="navbar">
    <div class="nav-container">
      <a href="#hero" class="nav-logo">
        <span class="logo-bracket">&lt;</span>HY<span class="logo-bracket">/&gt;</span>
      </a>
      <div class="nav-links" id="navLinks">
        <a href="#hero" class="nav-link active" data-section="hero">Home</a>
        <a href="#about" class="nav-link" data-section="about">About</a>
        <a href="#skills" class="nav-link" data-section="skills">Skills</a>
        <a href="#services" class="nav-link" data-section="services">Services</a>
        <a href="#projects" class="nav-link" data-section="projects">Projects</a>
        <a href="#contact" class="nav-link" data-section="contact">Contact</a>
      </div>
      <div class="nav-actions">
        <button class="theme-toggle" id="themeToggle" aria-label="Toggle theme">
          <i class="fas fa-moon" id="themeIcon"></i>
        </button>
        <button class="nav-menu-btn" id="menuBtn" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </nav>

  <!-- Mobile Menu -->
  <div class="mobile-menu" id="mobileMenu">
    <div class="mobile-menu-content">
      <a href="#hero" class="mobile-link" data-section="hero">Home</a>
      <a href="#about" class="mobile-link" data-section="about">About</a>
      <a href="#skills" class="mobile-link" data-section="skills">Skills</a>
      <a href="#services" class="mobile-link" data-section="services">Services</a>
      <a href="#projects" class="mobile-link" data-section="projects">Projects</a>
      <a href="#contact" class="mobile-link" data-section="contact">Contact</a>
    </div>
  </div>

  <!-- ===== HERO SECTION ===== -->
  <section class="hero" id="hero">
    <canvas class="particles-canvas" id="particlesCanvas"></canvas>
    <div class="hero-bg-blobs">
      <div class="blob blob-1"></div>
      <div class="blob blob-2"></div>
      <div class="blob blob-3"></div>
    </div>
    <div class="hero-content">
      <div class="hero-text">
        <div class="hero-badge animate-on-scroll">
          <span class="badge-dot"></span>
          Available for freelance work
        </div>
        <h1 class="hero-name">
          <span class="greeting animate-on-scroll">Hello, I'm</span>
          <span class="typing-container" id="typingName"></span>
          <span class="cursor-blink">|</span>
        </h1>
        <p class="hero-subtitle animate-on-scroll">
          <span class="subtitle-word" data-delay="0">AI Developer</span>
          <span class="subtitle-divider">|</span>
          <span class="subtitle-word" data-delay="1">Software Engineer</span>
          <span class="subtitle-divider">|</span>
          <span class="subtitle-word" data-delay="2">Entrepreneur</span>
        </p>
        <p class="hero-desc animate-on-scroll">
          I craft intelligent software solutions that bridge the gap between
          cutting-edge AI and real-world business needs.
        </p>
        <div class="hero-cta animate-on-scroll">
          <a href="#projects" class="btn btn-primary">
            <span>View Projects</span>
            <i class="fas fa-arrow-right"></i>
          </a>
          <a href="#contact" class="btn btn-secondary">
            <span>Contact Me</span>
            <i class="fas fa-paper-plane"></i>
          </a>
        </div>
        <div class="hero-socials animate-on-scroll">
          <a href="https://github.com/hamzayousaf" target="_blank" rel="noopener" class="social-icon" aria-label="GitHub">
            <i class="fab fa-github"></i>
          </a>
          <a href="https://linkedin.com/in/hamzayousaf" target="_blank" rel="noopener" class="social-icon" aria-label="LinkedIn">
            <i class="fab fa-linkedin-in"></i>
          </a>
          <a href="https://fiverr.com/hamzayousaf" target="_blank" rel="noopener" class="social-icon" aria-label="Fiverr">
            <i class="fas fa-briefcase"></i>
          </a>
        </div>
      </div>
      <div class="hero-visual animate-on-scroll">
        <div class="profile-card">
          <div class="profile-ring"></div>
          <div class="profile-img-wrapper">
            <div class="profile-placeholder">
              <i class="fas fa-user"></i>
              <span>HY</span>
            </div>
          </div>
          <div class="profile-card-glow"></div>
        </div>
        <div class="floating-badge badge-ai">
          <i class="fas fa-brain"></i> AI
        </div>
        <div class="floating-badge badge-code">
          <i class="fas fa-code"></i> Code
        </div>
        <div class="floating-badge badge-rocket">
          <i class="fas fa-rocket"></i> SaaS
        </div>
      </div>
    </div>
    <div class="scroll-indicator">
      <div class="scroll-mouse">
        <div class="scroll-wheel"></div>
      </div>
      <span>Scroll Down</span>
    </div>
  </section>

  <!-- ===== ABOUT SECTION ===== -->
  <section class="section about" id="about">
    <div class="container">
      <div class="section-header animate-on-scroll">
        <span class="section-tag">&lt;about&gt;</span>
        <h2 class="section-title">About <span class="gradient-text">Me</span></h2>
        <p class="section-subtitle">Passionate about building the future with code and AI</p>
      </div>
      <div class="about-grid">
        <div class="about-text animate-on-scroll">
          <div class="about-card glass-card">
            <h3>Who I Am</h3>
            <p>I'm a passionate <strong>AI Developer</strong> and <strong>Software Engineer</strong> with a deep love for building innovative solutions. With years of experience in developing intelligent systems, web applications, and SaaS products, I help businesses leverage the power of technology to achieve their goals.</p>
            <p>My journey started with a curiosity for how things work, which evolved into a career of creating things that work brilliantly. From AI-powered automation to scalable web platforms, I bring ideas to life with clean code and thoughtful design.</p>
            <div class="about-tags">
              <span class="tag"><i class="fas fa-map-marker-alt"></i> Remote / Worldwide</span>
              <span class="tag"><i class="fas fa-graduation-cap"></i> CS Graduate</span>
              <span class="tag"><i class="fas fa-heart"></i> Open Source Contributor</span>
            </div>
          </div>
        </div>
        <div class="about-stats animate-on-scroll">
          <div class="stat-card glass-card" data-count="50">
            <div class="stat-icon"><i class="fas fa-project-diagram"></i></div>
            <div class="stat-number"><span class="counter" data-target="50">0</span>+</div>
            <div class="stat-label">Projects Completed</div>
          </div>
          <div class="stat-card glass-card" data-count="30">
            <div class="stat-icon"><i class="fas fa-users"></i></div>
            <div class="stat-number"><span class="counter" data-target="30">0</span>+</div>
            <div class="stat-label">Happy Clients</div>
          </div>
          <div class="stat-card glass-card" data-count="5">
            <div class="stat-icon"><i class="fas fa-calendar-alt"></i></div>
            <div class="stat-number"><span class="counter" data-target="5">0</span>+</div>
            <div class="stat-label">Years Experience</div>
          </div>
          <div class="stat-card glass-card" data-count="10">
            <div class="stat-icon"><i class="fas fa-award"></i></div>
            <div class="stat-number"><span class="counter" data-target="10">0</span>+</div>
            <div class="stat-label">Certifications</div>
          </div>
        </div>
      </div>
      <div class="timeline animate-on-scroll">
        <h3 class="timeline-title">My Journey</h3>
        <div class="timeline-track">
          <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content glass-card">
              <span class="timeline-year">2019</span>
              <h4>Started Programming</h4>
              <p>Began my journey with Python and web development fundamentals.</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content glass-card">
              <span class="timeline-year">2020</span>
              <h4>AI & Machine Learning</h4>
              <p>Dove deep into AI, building intelligent systems and ML models.</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content glass-card">
              <span class="timeline-year">2022</span>
              <h4>Freelance & Clients</h4>
              <p>Started freelancing, delivering solutions to clients worldwide.</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content glass-card">
              <span class="timeline-year">2024</span>
              <h4>SaaS & Entrepreneurship</h4>
              <p>Launched my own SaaS products and scaled to global users.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== SKILLS SECTION ===== -->
  <section class="section skills" id="skills">
    <div class="container">
      <div class="section-header animate-on-scroll">
        <span class="section-tag">&lt;skills&gt;</span>
        <h2 class="section-title">My <span class="gradient-text">Skills</span></h2>
        <p class="section-subtitle">Technologies and tools I work with</p>
      </div>
      <div class="skills-grid">
        <div class="skill-category animate-on-scroll">
          <div class="glass-card skill-card">
            <div class="skill-card-header">
              <i class="fas fa-brain skill-cat-icon"></i>
              <h3>AI Development</h3>
            </div>
            <div class="skill-bars">
              <div class="skill-item">
                <div class="skill-info"><span>Machine Learning</span><span class="skill-percent">92%</span></div>
                <div class="skill-bar"><div class="skill-fill" data-width="92"></div></div>
              </div>
              <div class="skill-item">
                <div class="skill-info"><span>Deep Learning / NLP</span><span class="skill-percent">88%</span></div>
                <div class="skill-bar"><div class="skill-fill" data-width="88"></div></div>
              </div>
              <div class="skill-item">
                <div class="skill-info"><span>Computer Vision</span><span class="skill-percent">85%</span></div>
                <div class="skill-bar"><div class="skill-fill" data-width="85"></div></div>
              </div>
              <div class="skill-item">
                <div class="skill-info"><span>LLMs / GPT Integration</span><span class="skill-percent">95%</span></div>
                <div class="skill-bar"><div class="skill-fill" data-width="95"></div></div>
              </div>
            </div>
          </div>
        </div>
        <div class="skill-category animate-on-scroll">
          <div class="glass-card skill-card">
            <div class="skill-card-header">
              <i class="fas fa-code skill-cat-icon"></i>
              <h3>Web Development</h3>
            </div>
            <div class="skill-bars">
              <div class="skill-item">
                <div class="skill-info"><span>React / Next.js</span><span class="skill-percent">90%</span></div>
                <div class="skill-bar"><div class="skill-fill" data-width="90"></div></div>
              </div>
              <div class="skill-item">
                <div class="skill-info"><span>Node.js / Express</span><span class="skill-percent">88%</span></div>
                <div class="skill-bar"><div class="skill-fill" data-width="88"></div></div>
              </div>
              <div class="skill-item">
                <div class="skill-info"><span>TypeScript</span><span class="skill-percent">87%</span></div>
                <div class="skill-bar"><div class="skill-fill" data-width="87"></div></div>
              </div>
              <div class="skill-item">
                <div class="skill-info"><span>Tailwind / CSS</span><span class="skill-percent">93%</span></div>
                <div class="skill-bar"><div class="skill-fill" data-width="93"></div></div>
              </div>
            </div>
          </div>
        </div>
        <div class="skill-category animate-on-scroll">
          <div class="glass-card skill-card">
            <div class="skill-card-header">
              <i class="fab fa-python skill-cat-icon"></i>
              <h3>Python & Automation</h3>
            </div>
            <div class="skill-bars">
              <div class="skill-item">
                <div class="skill-info"><span>Python</span><span class="skill-percent">96%</span></div>
                <div class="skill-bar"><div class="skill-fill" data-width="96"></div></div>
              </div>
              <div class="skill-item">
                <div class="skill-info"><span>Django / FastAPI</span><span class="skill-percent">85%</span></div>
                <div class="skill-bar"><div class="skill-fill" data-width="85"></div></div>
              </div>
              <div class="skill-item">
                <div class="skill-info"><span>Web Scraping</span><span class="skill-percent">90%</span></div>
                <div class="skill-bar"><div class="skill-fill" data-width="90"></div></div>
              </div>
              <div class="skill-item">
                <div class="skill-info"><span>Automation / Bots</span><span class="skill-percent">94%</span></div>
                <div class="skill-bar"><div class="skill-fill" data-width="94"></div></div>
              </div>
            </div>
          </div>
        </div>
        <div class="skill-category animate-on-scroll">
          <div class="glass-card skill-card">
            <div class="skill-card-header">
              <i class="fas fa-cloud skill-cat-icon"></i>
              <h3>Cloud & SaaS</h3>
            </div>
            <div class="skill-bars">
              <div class="skill-item">
                <div class="skill-info"><span>AWS / GCP</span><span class="skill-percent">82%</span></div>
                <div class="skill-bar"><div class="skill-fill" data-width="82"></div></div>
              </div>
              <div class="skill-item">
                <div class="skill-info"><span>Docker / CI/CD</span><span class="skill-percent">80%</span></div>
                <div class="skill-bar"><div class="skill-fill" data-width="80"></div></div>
              </div>
              <div class="skill-item">
                <div class="skill-info"><span>Database Design</span><span class="skill-percent">88%</span></div>
                <div class="skill-bar"><div class="skill-fill" data-width="88"></div></div>
              </div>
              <div class="skill-item">
                <div class="skill-info"><span>SaaS Architecture</span><span class="skill-percent">86%</span></div>
                <div class="skill-bar"><div class="skill-fill" data-width="86"></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- Tech Stack Icons -->
      <div class="tech-stack animate-on-scroll">
        <div class="tech-item" data-tooltip="Python"><i class="fab fa-python"></i></div>
        <div class="tech-item" data-tooltip="JavaScript"><i class="fab fa-js-square"></i></div>
        <div class="tech-item" data-tooltip="React"><i class="fab fa-react"></i></div>
        <div class="tech-item" data-tooltip="Node.js"><i class="fab fa-node-js"></i></div>
        <div class="tech-item" data-tooltip="Docker"><i class="fab fa-docker"></i></div>
        <div class="tech-item" data-tooltip="AWS"><i class="fab fa-aws"></i></div>
        <div class="tech-item" data-tooltip="Git"><i class="fab fa-git-alt"></i></div>
        <div class="tech-item" data-tooltip="Linux"><i class="fab fa-linux"></i></div>
        <div class="tech-item" data-tooltip="Database"><i class="fas fa-database"></i></div>
        <div class="tech-item" data-tooltip="API"><i class="fas fa-plug"></i></div>
      </div>
    </div>
  </section>

  <!-- ===== SERVICES SECTION ===== -->
  <section class="section services" id="services">
    <div class="container">
      <div class="section-header animate-on-scroll">
        <span class="section-tag">&lt;services&gt;</span>
        <h2 class="section-title">My <span class="gradient-text">Services</span></h2>
        <p class="section-subtitle">What I can do for you</p>
      </div>
      <div class="services-grid">
        <div class="service-card glass-card animate-on-scroll">
          <div class="service-icon-wrap">
            <div class="service-icon"><i class="fas fa-brain"></i></div>
          </div>
          <h3>AI Solutions</h3>
          <p>Custom AI models, chatbots, NLP systems, and intelligent automation tailored to your business needs.</p>
          <ul class="service-features">
            <li><i class="fas fa-check"></i> Custom ML Models</li>
            <li><i class="fas fa-check"></i> GPT / LLM Integration</li>
            <li><i class="fas fa-check"></i> AI Chatbots</li>
            <li><i class="fas fa-check"></i> Data Analysis</li>
          </ul>
          <div class="service-card-glow"></div>
        </div>
        <div class="service-card glass-card animate-on-scroll">
          <div class="service-icon-wrap">
            <div class="service-icon"><i class="fas fa-laptop-code"></i></div>
          </div>
          <h3>Web Development</h3>
          <p>Full-stack web applications with modern frameworks, responsive design, and exceptional user experience.</p>
          <ul class="service-features">
            <li><i class="fas fa-check"></i> React / Next.js Apps</li>
            <li><i class="fas fa-check"></i> REST & GraphQL APIs</li>
            <li><i class="fas fa-check"></i> Responsive UI/UX</li>
            <li><i class="fas fa-check"></i> Performance Optimization</li>
          </ul>
          <div class="service-card-glow"></div>
        </div>
        <div class="service-card glass-card animate-on-scroll">
          <div class="service-icon-wrap">
            <div class="service-icon"><i class="fas fa-rocket"></i></div>
          </div>
          <h3>SaaS Development</h3>
          <p>End-to-end SaaS product development from concept to launch with scalable architecture.</p>
          <ul class="service-features">
            <li><i class="fas fa-check"></i> MVP Development</li>
            <li><i class="fas fa-check"></i> Scalable Architecture</li>
            <li><i class="fas fa-check"></i> Payment Integration</li>
            <li><i class="fas fa-check"></i> User Management</li>
          </ul>
          <div class="service-card-glow"></div>
        </div>
        <div class="service-card glass-card animate-on-scroll">
          <div class="service-icon-wrap">
            <div class="service-icon"><i class="fas fa-cogs"></i></div>
          </div>
          <h3>Automation Systems</h3>
          <p>Streamline workflows with intelligent automation, bots, and custom scripts that save time and money.</p>
          <ul class="service-features">
            <li><i class="fas fa-check"></i> Workflow Automation</li>
            <li><i class="fas fa-check"></i> Web Scraping</li>
            <li><i class="fas fa-check"></i> Bot Development</li>
            <li><i class="fas fa-check"></i> API Integrations</li>
          </ul>
          <div class="service-card-glow"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== PROJECTS SECTION ===== -->
  <section class="section projects" id="projects">
    <div class="container">
      <div class="section-header animate-on-scroll">
        <span class="section-tag">&lt;projects&gt;</span>
        <h2 class="section-title">Featured <span class="gradient-text">Projects</span></h2>
        <p class="section-subtitle">Some of my recent work</p>
      </div>
      <div class="project-filters animate-on-scroll">
        <button class="filter-btn active" data-filter="all">All</button>
        <button class="filter-btn" data-filter="ai">AI</button>
        <button class="filter-btn" data-filter="web">Web</button>
        <button class="filter-btn" data-filter="saas">SaaS</button>
        <button class="filter-btn" data-filter="automation">Automation</button>
      </div>
      <div class="projects-grid" id="projectsGrid">
        <div class="project-card glass-card animate-on-scroll" data-category="ai">
          <div class="project-image">
            <div class="project-img-placeholder" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
              <i class="fas fa-robot"></i>
            </div>
            <div class="project-overlay">
              <a href="#" class="project-link" aria-label="Live Demo"><i class="fas fa-external-link-alt"></i></a>
              <a href="#" class="project-link" aria-label="GitHub"><i class="fab fa-github"></i></a>
            </div>
          </div>
          <div class="project-info">
            <h3>AI Chat Assistant</h3>
            <p>An intelligent chatbot powered by GPT-4 with custom training for customer support automation.</p>
            <div class="project-tags">
              <span>Python</span><span>GPT-4</span><span>FastAPI</span><span>React</span>
            </div>
          </div>
        </div>
        <div class="project-card glass-card animate-on-scroll" data-category="web">
          <div class="project-image">
            <div class="project-img-placeholder" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
              <i class="fas fa-store"></i>
            </div>
            <div class="project-overlay">
              <a href="#" class="project-link" aria-label="Live Demo"><i class="fas fa-external-link-alt"></i></a>
              <a href="#" class="project-link" aria-label="GitHub"><i class="fab fa-github"></i></a>
            </div>
          </div>
          <div class="project-info">
            <h3>E-Commerce Platform</h3>
            <p>Full-stack e-commerce solution with real-time inventory, payments, and admin dashboard.</p>
            <div class="project-tags">
              <span>Next.js</span><span>Stripe</span><span>PostgreSQL</span><span>Tailwind</span>
            </div>
          </div>
        </div>
        <div class="project-card glass-card animate-on-scroll" data-category="saas">
          <div class="project-image">
            <div class="project-img-placeholder" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
              <i class="fas fa-chart-line"></i>
            </div>
            <div class="project-overlay">
              <a href="#" class="project-link" aria-label="Live Demo"><i class="fas fa-external-link-alt"></i></a>
              <a href="#" class="project-link" aria-label="GitHub"><i class="fab fa-github"></i></a>
            </div>
          </div>
          <div class="project-info">
            <h3>Analytics Dashboard SaaS</h3>
            <p>Real-time analytics platform for businesses with custom reports, alerts, and data visualization.</p>
            <div class="project-tags">
              <span>React</span><span>Node.js</span><span>D3.js</span><span>MongoDB</span>
            </div>
          </div>
        </div>
        <div class="project-card glass-card animate-on-scroll" data-category="automation">
          <div class="project-image">
            <div class="project-img-placeholder" style="background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);">
              <i class="fas fa-spider"></i>
            </div>
            <div class="project-overlay">
              <a href="#" class="project-link" aria-label="Live Demo"><i class="fas fa-external-link-alt"></i></a>
              <a href="#" class="project-link" aria-label="GitHub"><i class="fab fa-github"></i></a>
            </div>
          </div>
          <div class="project-info">
            <h3>Data Scraping Engine</h3>
            <p>High-performance web scraping system with proxy rotation, data cleaning, and export automation.</p>
            <div class="project-tags">
              <span>Python</span><span>Scrapy</span><span>Redis</span><span>Docker</span>
            </div>
          </div>
        </div>
        <div class="project-card glass-card animate-on-scroll" data-category="ai">
          <div class="project-image">
            <div class="project-img-placeholder" style="background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);">
              <i class="fas fa-eye"></i>
            </div>
            <div class="project-overlay">
              <a href="#" class="project-link" aria-label="Live Demo"><i class="fas fa-external-link-alt"></i></a>
              <a href="#" class="project-link" aria-label="GitHub"><i class="fab fa-github"></i></a>
            </div>
          </div>
          <div class="project-info">
            <h3>Vision Recognition System</h3>
            <p>Computer vision application for real-time object detection and image classification.</p>
            <div class="project-tags">
              <span>TensorFlow</span><span>OpenCV</span><span>Python</span><span>Flask</span>
            </div>
          </div>
        </div>
        <div class="project-card glass-card animate-on-scroll" data-category="saas">
          <div class="project-image">
            <div class="project-img-placeholder" style="background: linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%);">
              <i class="fas fa-tasks"></i>
            </div>
            <div class="project-overlay">
              <a href="#" class="project-link" aria-label="Live Demo"><i class="fas fa-external-link-alt"></i></a>
              <a href="#" class="project-link" aria-label="GitHub"><i class="fab fa-github"></i></a>
            </div>
          </div>
          <div class="project-info">
            <h3>Project Management Tool</h3>
            <p>Collaborative project management SaaS with Kanban boards, time tracking, and team chat.</p>
            <div class="project-tags">
              <span>React</span><span>Socket.io</span><span>Express</span><span>AWS</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== CONTACT SECTION ===== -->
  <section class="section contact" id="contact">
    <div class="container">
      <div class="section-header animate-on-scroll">
        <span class="section-tag">&lt;contact&gt;</span>
        <h2 class="section-title">Get In <span class="gradient-text">Touch</span></h2>
        <p class="section-subtitle">Let's build something amazing together</p>
      </div>
      <div class="contact-grid">
        <div class="contact-info animate-on-scroll">
          <div class="glass-card contact-info-card">
            <h3>Let's Talk</h3>
            <p>Have a project in mind or want to collaborate? I'd love to hear from you. Fill out the form and I'll get back to you as soon as possible.</p>
            <div class="contact-details">
              <div class="contact-item">
                <div class="contact-item-icon"><i class="fas fa-envelope"></i></div>
                <div>
                  <span class="contact-item-label">Email</span>
                  <span class="contact-item-value">hello@hamzayousaf.com</span>
                </div>
              </div>
              <div class="contact-item">
                <div class="contact-item-icon"><i class="fas fa-map-marker-alt"></i></div>
                <div>
                  <span class="contact-item-label">Location</span>
                  <span class="contact-item-value">Available Worldwide</span>
                </div>
              </div>
              <div class="contact-item">
                <div class="contact-item-icon"><i class="fas fa-clock"></i></div>
                <div>
                  <span class="contact-item-label">Response Time</span>
                  <span class="contact-item-value">Within 24 Hours</span>
                </div>
              </div>
            </div>
            <div class="contact-socials">
              <a href="https://linkedin.com/in/hamzayousaf" target="_blank" rel="noopener" class="contact-social-link" aria-label="LinkedIn">
                <i class="fab fa-linkedin-in"></i>
              </a>
              <a href="https://github.com/hamzayousaf" target="_blank" rel="noopener" class="contact-social-link" aria-label="GitHub">
                <i class="fab fa-github"></i>
              </a>
              <a href="https://fiverr.com/hamzayousaf" target="_blank" rel="noopener" class="contact-social-link" aria-label="Fiverr">
                <i class="fas fa-briefcase"></i>
              </a>
              <a href="https://twitter.com/hamzayousaf" target="_blank" rel="noopener" class="contact-social-link" aria-label="Twitter">
                <i class="fab fa-twitter"></i>
              </a>
            </div>
          </div>
        </div>
        <div class="contact-form-wrap animate-on-scroll">
          <form class="glass-card contact-form" id="contactForm">
            <div class="form-group">
              <label for="name">Your Name</label>
              <div class="input-wrap">
                <i class="fas fa-user"></i>
                <input type="text" id="name" name="name" placeholder="John Doe" required autocomplete="name">
              </div>
            </div>
            <div class="form-group">
              <label for="email">Your Email</label>
              <div class="input-wrap">
                <i class="fas fa-envelope"></i>
                <input type="email" id="email" name="email" placeholder="john@example.com" required autocomplete="email">
              </div>
            </div>
            <div class="form-group">
              <label for="message">Your Message</label>
              <div class="input-wrap textarea-wrap">
                <i class="fas fa-comment-dots"></i>
                <textarea id="message" name="message" rows="5" placeholder="Tell me about your project..." required></textarea>
              </div>
            </div>
            <button type="submit" class="btn btn-primary btn-submit" id="submitBtn">
              <span>Send Message</span>
              <i class="fas fa-paper-plane"></i>
            </button>
            <div class="form-status" id="formStatus"></div>
          </form>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== FOOTER ===== -->
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-logo">
          <span class="logo-bracket">&lt;</span>HY<span class="logo-bracket">/&gt;</span>
        </div>
        <p class="footer-text">Designed & Built with <i class="fas fa-heart" style="color: #f5576c;"></i> by Hamza Yousaf</p>
        <div class="footer-links">
          <a href="https://linkedin.com/in/hamzayousaf" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
          <a href="https://github.com/hamzayousaf" target="_blank" rel="noopener" aria-label="GitHub"><i class="fab fa-github"></i></a>
          <a href="https://fiverr.com/hamzayousaf" target="_blank" rel="noopener" aria-label="Fiverr"><i class="fas fa-briefcase"></i></a>
        </div>
        <p class="footer-copy">&copy; 2026 Hamza Yousaf. All rights reserved.</p>
      </div>
    </div>
  </footer>

  <script src="/static/app.js"></script>
</body>
</html>`

  return c.html(html)
})

export default app
