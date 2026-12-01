const copy = {
  vi: {
    title: 'Vũ Hoàng | Portfolio',
    description: 'Portfolio của Vũ Hoàng, sinh viên Công nghệ thông tin theo hướng Kỹ thuật phần mềm.',
    skip: 'Chuyển đến nội dung',
    language: 'Ngôn ngữ',
    toDark: 'Bật chế độ tối',
    toLight: 'Bật chế độ sáng',
    home: 'Trang đầu',
    navSkills: 'Kỹ năng',
    navProjects: 'Dự án',
    navAbout: 'Về mình',
    navContact: 'Liên hệ',
    role: 'Sinh viên Kỹ thuật phần mềm',
    intro: 'Mình học Công nghệ thông tin tại Đại học FPT và xây dựng ứng dụng web qua các dự án nhóm.',
    viewProjects: 'Xem dự án',
    download: 'Tải CV',
    skills: 'Kỹ năng',
    skillsIntro: 'Những công nghệ và kiến thức mình đã học và áp dụng trong các dự án.',
    programming: 'Ngôn ngữ lập trình',
    frameworks: 'Framework và thư viện',
    databases: 'Cơ sở dữ liệu',
    foundations: 'Kiến thức nền tảng',
    networking: 'Mạng máy tính',
    projects: 'Dự án',
    jobRole: 'Lập trình viên full-stack / Trưởng nhóm',
    jobDescription: 'Nền tảng kết nối ứng viên với nhà tuyển dụng. Hệ thống phân tích CV và tính điểm phù hợp với mô tả công việc bằng AI.',
    gameRole: 'Thành viên nhóm frontend',
    gameDescription: 'Trò chơi chạy vô tận 3D lấy cảm hứng từ khung cảnh làng quê Việt Nam.',
    about: 'Về mình',
    aboutLead: 'Mình là Bì Lê Vũ Hoàng, sinh viên Công nghệ thông tin theo hướng Kỹ thuật phần mềm tại Đại học FPT.',
    aboutDetail: 'Mình tìm cơ hội thực tập phát triển phần mềm để củng cố kỹ năng lập trình, rèn luyện tư duy giải quyết vấn đề và làm quen với quy trình phát triển trong doanh nghiệp.',
    university: 'Đại học FPT',
    degree: 'Công nghệ thông tin · Kỹ thuật phần mềm',
    contact: 'Liên hệ',
    contactIntro: 'Bạn có thể gửi email cho mình để trao đổi về cơ hội thực tập hoặc các dự án trong portfolio.',
    location: 'Thành phố Hồ Chí Minh, Việt Nam',
    contents: 'Mục lục',
    backToTop: 'Về đầu trang',
  },
  en: {
    title: 'Vũ Hoàng | Portfolio',
    description: 'Portfolio of Vũ Hoàng, an information technology student focused on software engineering.',
    skip: 'Skip to content',
    language: 'Language',
    toDark: 'Enable dark theme',
    toLight: 'Enable light theme',
    home: 'Home',
    navSkills: 'Skills',
    navProjects: 'Projects',
    navAbout: 'About',
    navContact: 'Contact',
    role: 'Software engineering student',
    intro: 'I study information technology at FPT University and build web applications through team projects.',
    viewProjects: 'View projects',
    download: 'Download CV',
    skills: 'My skills',
    skillsIntro: 'Technologies and fundamentals I’ve studied and applied in projects.',
    programming: 'Programming languages',
    frameworks: 'Frameworks and libraries',
    databases: 'Databases',
    foundations: 'Fundamentals',
    networking: 'Computer networking',
    projects: 'My projects',
    projectsIntro: 'Two team projects I worked on, from a recruitment platform to a 3D game.',
    jobRole: 'Full-stack developer / Team lead',
    jobDescription: 'A platform connecting candidates and employers. It uses AI to analyze CVs and score how closely they match a job description.',
    gameRole: 'Frontend team member',
    gameDescription: 'A 3D endless runner inspired by rural Vietnamese villages.',
    about: 'About me',
    aboutLead: 'I’m Bì Lê Vũ Hoàng, an information technology student focused on software engineering at FPT University.',
    aboutDetail: 'I’m looking for a software development internship to strengthen my programming and problem-solving skills and learn how software teams work in practice.',
    university: 'FPT University',
    degree: 'Information Technology · Software Engineering',
    contact: 'Contact me',
    contactIntro: 'Email me to talk about internship opportunities or the projects in this portfolio.',
    location: 'Ho Chi Minh City, Vietnam',
    contents: 'Contents',
    backToTop: 'Back to top',
  },
};

const root = document.documentElement;
const themeButton = document.querySelector('.theme-button');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const languageButtons = [...document.querySelectorAll('[data-language]')];
const contentsLinks = [...document.querySelectorAll('.contents a')];
const sections = contentsLinks.map((link) => document.getElementById(link.hash.slice(1)));
const textNodes = document.querySelectorAll('[data-copy]');
const labelNodes = document.querySelectorAll('[data-label]');

function readPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The controls still work for the current page when storage is unavailable.
  }
}

const savedLanguage = readPreference('portfolio-language');
let language = savedLanguage === 'en' ? 'en' : 'vi';
let chosenTheme = readPreference('portfolio-theme');
let currentSection = sections[0];

function applyTheme() {
  const theme = ['light', 'dark'].includes(chosenTheme)
    ? chosenTheme
    : systemTheme.matches ? 'dark' : 'light';
  root.dataset.theme = theme;
  themeMeta.content = theme === 'dark' ? '#15182a' : '#f4f5fb';
  const label = copy[language][theme === 'dark' ? 'toLight' : 'toDark'];
  themeButton.setAttribute('aria-label', label);
  themeButton.title = label;
}

function applyLanguage(next, keepPosition = false) {
  const anchor = currentSection;
  const previousTop = anchor.getBoundingClientRect().top;
  language = next;
  const translated = copy[language];
  root.lang = language;
  document.title = translated.title;
  document.querySelector('meta[name="description"]').content = translated.description;
  for (const node of textNodes) node.textContent = translated[node.dataset.copy];
  for (const node of labelNodes) node.setAttribute('aria-label', translated[node.dataset.label]);
  for (const button of languageButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }
  applyTheme();
  if (keepPosition) {
    const offset = anchor.getBoundingClientRect().top - previousTop;
    if (offset) window.scrollBy({ top: offset, behavior: 'instant' });
  }
  updateCurrentSection();
}

function updateCurrentSection() {
  const readingLine = Math.max(110, Math.min(innerHeight * .35, 180));
  const nearBottom = scrollY + innerHeight >= root.scrollHeight - 4;
  const visible = sections.findLast((section) => section.getBoundingClientRect().top <= readingLine);
  currentSection = nearBottom ? sections.at(-1) : visible ?? sections[0];
  for (const link of contentsLinks) {
    if (link.hash.slice(1) === currentSection.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

let pendingFrame = 0;
function scheduleSectionUpdate() {
  if (pendingFrame) return;
  pendingFrame = requestAnimationFrame(() => {
    pendingFrame = 0;
    updateCurrentSection();
  });
}

for (const button of languageButtons) {
  button.addEventListener('click', () => {
    if (language === button.dataset.language) return;
    applyLanguage(button.dataset.language, true);
    savePreference('portfolio-language', language);
  });
}
themeButton.addEventListener('click', () => {
  chosenTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  savePreference('portfolio-theme', chosenTheme);
  applyTheme();
});
systemTheme.addEventListener('change', applyTheme);
for (const link of contentsLinks) {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const section = document.getElementById(link.hash.slice(1));
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    section.querySelector('h1, h2').focus({ preventScroll: true });
    section.scrollIntoView({ behavior: motionPreference.matches ? 'instant' : 'smooth' });
  });
}
window.addEventListener('scroll', scheduleSectionUpdate, { passive: true });
window.addEventListener('resize', scheduleSectionUpdate);

applyLanguage(language);
