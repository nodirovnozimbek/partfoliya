const skillDetails = {
    'html': {
        icon: 'fab fa-html5',
        title: 'HTML5 & CSS3',
        subtitle: 'Web sahifalarni yaratish asoslari',
        techs: ['HTML5', 'CSS3', 'Semantic HTML', 'CSS Grid', 'Flexbox', 'Animations', 'Media Queries', 'SASS/SCSS'],
        features: [
            'To\'liq responsive va adaptive dizayn yaratish',
            'Cross-browser compatibility ta\'minlash',
            'SEO-friendly semantik markup',
            'Zamonaviy CSS animatsiyalar va effektlar'
        ],
        projects: '50+ veb-saytlar yaratilgan, jumladan Metallom, Dorixona, Sensorika va boshqa tijorat loyihalar.',
        progress: 95,
        // 🔗 YANGI: Loyiha linklari
        projectLinks: [
            {
                title: 'Erkaklar Kiyim Dukoni',
                desc: 'E-commerce platformasi',
                icon: 'fas fa-tshirt',
                url: 'https://nodirovnozimbek.github.io/ekaklar-kiyim-dukoni/'
            },
            {
                title: 'Dorixona Platformasi',
                desc: 'Onlayn dorixona tizimi',
                icon: 'fas fa-pills',
                url: 'https://nodirovnozimbek.github.io/dorixona-sayti/'
            },
            {
                title: 'Sensorika LMS',
                desc: 'O\'quv boshqaruv tizimi',
                icon: 'fas fa-graduation-cap',
                url: 'https://elnurmavlonov808.github.io/sensorika-admin/'
            }
        ]
    },
    'javascript': {
        icon: 'fab fa-js',
        title: 'JavaScript',
        subtitle: 'Interaktiv veb-ilovalar yaratish',
        techs: ['ES6+', 'Async/Await', 'Promises', 'DOM Manipulation', 'Event Handling', 'Fetch API'],
        features: [
            'Dinamik va interaktiv funksiyalar yaratish',
            'REST API bilan ishlash',
            'Form validation va handling',
            'Real-time updates'
        ],
        projects: '30+ interaktiv veb-ilovalar, API integratsiyalar va dinamik sahifalar yaratilgan.',
        progress: 90,
        projectLinks: [
            {
                title: 'Interaktiv Portfolio',
                desc: 'Glassmorphism dizayn',
                icon: 'fas fa-user-circle',
                url: '#'
            },
            {
                title: 'To-Do App',
                desc: 'LocalStorage bilan',
                icon: 'fas fa-tasks',
                url: '#'
            }
        ]
    },
    'react': {
        icon: 'fab fa-react',
        title: 'React.js',
        subtitle: 'Zamonaviy frontend framework',
        techs: ['React Hooks', 'Redux', 'Next.js', 'React Router', 'Context API', 'Material UI'],
        features: [
            'Component-based architecture',
            'State management (Redux, Context)',
            'Server-side rendering (Next.js)',
            'Performance optimization'
        ],
        projects: '15+ React ilovalari, jumladan Sensorika LMS tizimi va boshqa murakkab SPA loyihalar.',
        progress: 85,
        projectLinks: [
            {
                title: 'Sensorika LMS',
                desc: 'React + Firebase',
                icon: 'fas fa-graduation-cap',
                url: 'https://elnurmavlonov808.github.io/sensorika-admin/'
            }
        ]
    },
    'nodejs': {
        icon: 'fab fa-node',
        title: 'Node.js',
        subtitle: 'Backend development',
        techs: ['Express.js', 'REST API', 'JWT Auth', 'MongoDB', 'PostgreSQL', 'Socket.io'],
        features: [
            'RESTful API yaratish',
            'Authentication & Authorization',
            'Database integration',
            'Real-time applications'
        ],
        projects: '10+ backend API lar, autentifikatsiya tizimlari va real-time ilovalar yaratilgan.',
        progress: 80,
        projectLinks: [
            {
                title: 'API Server',
                desc: 'Express + MongoDB',
                icon: 'fas fa-server',
                url: '#'
            }
        ]
    },
    'database': {
        icon: 'fas fa-database',
        title: 'Database',
        subtitle: 'Ma\'lumotlar bazalari bilan ishlash',
        techs: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase', 'Mongoose'],
        features: [
            'Database design & modeling',
            'Complex queries optimization',
            'Indexing va performance tuning',
            'Data security va backup'
        ],
        projects: 'Turli xil ma\'lumotlar bazalari bilan ishlagan tajriba, optimizatsiya va xavfsizlik ta\'minlangan.',
        progress: 75,
        projectLinks: []
    },
    'video': {
        icon: 'fas fa-video',
        title: 'Video Montaj',
        subtitle: 'Professional video ishlab chiqarish',
        techs: ['Adobe Premiere Pro', 'After Effects', 'Motion Graphics', 'Color Grading', 'Audio Editing'],
        features: [
            'Professional video editing',
            'Motion graphics & animations',
            'Color correction & grading',
            'Sound design & mixing'
        ],
        projects: '20+ video loyihalar, reklama roliklar, taqdimotlar va motion graphics ishlar.',
        progress: 85,
        projectLinks: [
            {
                title: 'Portfolio Video',
                desc: 'Showreel 2026',
                icon: 'fas fa-play-circle',
                url: '#'
            }
        ]
    }
};function openSkillModal(skillKey) {
    const modal = document.getElementById('skillModal');
    const data = skillDetails[skillKey];
    
    if (!data) return;
    
    // Update modal content
    document.getElementById('modalIcon').innerHTML = `<i class="${data.icon}"></i>`;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalSubtitle').textContent = data.subtitle;
    
    // Update tech tags
    const techsContainer = document.getElementById('modalTechs');
    techsContainer.innerHTML = data.techs.map(tech => 
        `<span class="tech-tag">${tech}</span>`
    ).join('');
    
    // Update features
    const featuresContainer = document.getElementById('modalFeatures');
    featuresContainer.innerHTML = data.features.map(feature => 
        `<li><i class="fas fa-check"></i> ${feature}</li>`
    ).join('');
    
    // Update projects text
    document.getElementById('modalProjects').textContent = data.projects;
    
    // 🔗 YANGI: Project links ni yaratish
    const linksContainer = document.getElementById('modalProjectLinks');
    if (data.projectLinks && data.projectLinks.length > 0) {
        linksContainer.innerHTML = data.projectLinks.map(link => `
            <a href="${link.url}" target="_blank" class="project-link-card">
                <div class="link-icon"><i class="${link.icon}"></i></div>
                <div class="link-info">
                    <span class="link-title">${link.title}</span>
                    <span class="link-desc">${link.desc}</span>
                </div>
                <i class="fas fa-arrow-right link-arrow"></i>
            </a>
        `).join('');
        linksContainer.style.display = 'flex';
    } else {
        linksContainer.innerHTML = '<p class="modal-text" style="margin:0;">Hozircha loyihalar yo\'q</p>';
        linksContainer.style.display = 'block';
    }
    
    // Update progress

    
    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}