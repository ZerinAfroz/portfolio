document.addEventListener('DOMContentLoaded', () => {
    // Theme
    const themeToggle = document.querySelector('.theme-toggle');
    const html = document.documentElement;
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    const setTheme = (theme) => {
        html.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#1a1625' : '#f8f6fb';
    };

    if (savedTheme) {
        setTheme(savedTheme);
    } else if (systemPrefersDark) {
        setTheme('dark');
    } else {
        setTheme('light');
    }

    themeToggle.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        setTheme(current === 'dark' ? 'light' : 'dark');
    });

    // Footer year
    const footerYear = document.getElementById('footer-year');
    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }

    // Mobile menu
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Active nav on scroll
    const sections = document.querySelectorAll('section[id]');

    const updateActiveNav = () => {
        const scrollY = window.scrollY + 100;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', updateActiveNav);

    // Fade-in on scroll
    const fadeEls = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    fadeEls.forEach(el => observer.observe(el));

    // Typing animation
    const typedText = document.getElementById('typed-text');
    const phrases = ['Cutie Patootie', 'Student & Developer', 'Builder of Things'];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const type = () => {
        if (!typedText) return;
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typedText.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typedText.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500;
        }

        setTimeout(type, typingSpeed);
    };

    type();

    // Floating particles
    const particlesContainer = document.getElementById('particles');
    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = particle.style.height = (Math.random() * 6 + 3) + 'px';
        particle.style.animationDuration = (Math.random() * 10 + 8) + 's';
        particle.style.animationDelay = (Math.random() * 5) + 's';
        particlesContainer.appendChild(particle);
    }

    // GitHub Projects
    const GITHUB_USERNAME = 'ZerinAfroz';
    const projectsGrid = document.getElementById('projects-grid');
    const projectsLoading = document.getElementById('projects-loading');

    const fetchGitHubProjects = async () => {
        try {
            const response = await fetch(
                `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`
            );

            if (!response.ok) {
                throw new Error(`GitHub API returned ${response.status}`);
            }

            const repos = await response.json();

            const projects = repos
                .filter(repo => !repo.fork && !repo.archived)
                .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
                .slice(0, 12);

            if (projects.length === 0) {
                projectsGrid.innerHTML = '<p class="projects-loading">No public repositories found.</p>';
                return;
            }

            projectsGrid.innerHTML = '';

            projects.forEach(repo => {
                const card = document.createElement('div');
                card.className = 'project-card glass fade-in';

                const languages = repo.language ? [repo.language] : [];
                if (repo.topics && repo.topics.length > 0) {
                    repo.topics.slice(0, 4).forEach(topic => {
                        if (!languages.includes(topic.charAt(0).toUpperCase() + topic.slice(1))) {
                            languages.push(topic.charAt(0).toUpperCase() + topic.slice(1));
                        }
                    });
                }

                const techTags = languages.length > 0
                    ? languages.map(lang => `<span class="tech-tag">${lang}</span>`).join('')
                    : '<span class="tech-tag">Code</span>';

                const homepage = repo.homepage && repo.homepage !== '' ? repo.homepage : null;
                const repoUrl = repo.html_url;

                card.innerHTML = `
                    <div class="project-info">
                        <h3 class="project-name">${repo.name}</h3>
                        <p class="project-desc">${repo.description || 'No description provided.'}</p>
                        <div class="project-tech">${techTags}</div>
                        <div class="project-links">
                            ${homepage ? `
                                <a href="${homepage}" class="project-link" target="_blank" rel="noopener noreferrer">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                                    Live Demo
                                </a>
                            ` : ''}
                            <a href="${repoUrl}" class="project-link" target="_blank" rel="noopener noreferrer">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 2.618.204.76-.211 1.578-.317 2.408-.32.83.003 1.648.109 2.408.32 1.61-.526 2.618-.204 2.618-.204.652 1.652.241 2.873.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                                Code
                            </a>
                        </div>
                    </div>
                `;

                projectsGrid.appendChild(card);
            });

            const newFadeEls = projectsGrid.querySelectorAll('.fade-in');
            const newObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -20px 0px'
            });

            newFadeEls.forEach(el => newObserver.observe(el));

        } catch (error) {
            console.error('Failed to fetch GitHub projects:', error);
            projectsGrid.innerHTML = `<p class="projects-error">Failed to load projects. <a href="https://github.com/${GITHUB_USERNAME}" target="_blank" rel="noopener noreferrer">View on GitHub</a></p>`;
        }
    };

    fetchGitHubProjects();

    // Scroll to top
    const scrollTopBtn = document.querySelector('.scroll-top');
    const SCROLL_THRESHOLD = 400;

    const toggleScrollTop = () => {
        if (window.scrollY > SCROLL_THRESHOLD) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    };

    window.addEventListener('scroll', toggleScrollTop);

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
