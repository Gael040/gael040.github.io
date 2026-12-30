'use strict';

const translations = {
  en: {
    skip: 'Skip to content', language: 'Language', navProjects: 'Projects', navAbout: 'About', navExperience: 'Experience', navContact: 'Contact',
    eyebrow: 'DATA SCIENCE · MATHEMATICS · APPLIED AI', heroTitle: 'Complex data.<br><em>Clear possibilities.</em>',
    intro: "I'm Gael Ordaz. I turn mathematical thinking and machine learning into practical tools for real business challenges.",
    explore: 'Explore my work', download: 'Download CV', based: 'Experience across Mexico & Germany', languages: 'ES · EN · DE', toolkit: 'MY TOOLKIT',
    selected: '01 / SELECTED WORK', projectsTitle: 'Ideas, put into practice.', allRepos: 'All repositories',
    p1Title: 'Understanding retail success', p1Desc: 'A team solution for the OXXO Datathon: exploring geographic, demographic and economic data to predict whether a store meets its sales target.',
    p2Title: 'Finding signal in the inbox', p2Desc: 'Spam email detection with a Naive Bayes classifier. An exploration of how probabilistic methods can turn text into useful predictions.',
    p3Title: 'Making mathematics tangible', p3Desc: 'A Python executable for the quadratic fitting method, connecting numerical methods with a practical computational tool.',
    viewProject: 'View project', numerical: 'Numerical methods', math: 'Mathematics',
    aboutLabel: '02 / THE PERSON BEHIND THE DATA', aboutTitle: 'Curiosity first.<br><em>Purpose always.</em>',
    aboutLead: "I'm Gael Arnulfo Ordaz Zamora, with an academic background in Data Science and Mathematics at Tecnológico de Monterrey.",
    aboutBody: 'I enjoy connecting rigorous analysis with problems that matter to people and organizations. My experience spans manufacturing, insurance and consumer products, working with teams in Mexico and Germany.',
    aboutExchange: 'As a DAAD KOSPIE scholar, I studied at Technische Universität Ilmenau. Working across languages and cultures has shaped how I learn, collaborate and communicate technical ideas.',
    grade: 'Academic average · Tec de Monterrey', spoken: 'Spanish native · English C1 · German C1',
    experienceLabel: '03 / EXPERIENCE', experienceTitle: 'Learning by building.', fullCV: 'CV (PDF · English)',
    contactLabel: "04 / LET'S CONNECT", contactTitle: 'Good work starts with<br><em>a conversation.</em>',
    contactBody: "Have a role, a project or an interesting data challenge? I'd love to hear about it.", sayHello: 'Say hello',
    meta: 'Gael Ordaz — Data Science, Mathematics & Applied AI. Explore my projects, experience and CV.',
    navLabel: 'Main navigation', chartLabel: 'Abstract illustration of data points and a fitted curve',
    experiences: [
      ['Oct 2026 — present', 'Business Intelligence Intern', 'National Unity Insurance Company · Monterrey', 'Preparing and analyzing insurance data for dashboards, reporting and business insights.'],
      ['Feb — Jun 2026', 'Data Science & AI Intern', 'Robert Bosch GmbH · Bühl, Germany', 'Developed and evaluated an XGBoost model using over 100,000 manufacturing records. Built backend tools to analyze and visualize technical data and presented AI applications to cross-functional teams.'],
      ['Feb — Jul 2025', 'Data Science Intern', 'Tecnológico de Monterrey · Arca Continental', 'Built models for product demand and new-product success, feature engineering pipelines with PySpark and Scikit-learn, and experiment tracking with MLflow.'],
      ['Jul 2024 — Jun 2025', 'AI Lab Trainee', 'Monterrey Digital Hub · IBM México', 'Developed AI prototypes for business clients, including an analytics assistant for natural-language SQL queries. Translated business requirements into technical solutions.']
    ]
  },
  es: {
    skip: 'Ir al contenido', language: 'Idioma', navProjects: 'Proyectos', navAbout: 'Sobre mí', navExperience: 'Experiencia', navContact: 'Contacto',
    eyebrow: 'CIENCIA DE DATOS · MATEMÁTICAS · IA APLICADA', heroTitle: 'Datos complejos.<br><em>Posibilidades claras.</em>',
    intro: 'Soy Gael Ordaz. Transformo el pensamiento matemático y el aprendizaje automático en herramientas prácticas para retos reales de negocio.',
    explore: 'Explora mi trabajo', download: 'Descargar CV', based: 'Experiencia en México y Alemania', languages: 'ES · EN · DE', toolkit: 'MIS HERRAMIENTAS',
    selected: '01 / PROYECTOS DESTACADOS', projectsTitle: 'Ideas que se hacen realidad.', allRepos: 'Todos los repositorios',
    p1Title: 'Entender el éxito de una tienda', p1Desc: 'Solución en equipo para el Datathon OXXO: análisis de datos geográficos, demográficos y económicos para predecir si una tienda alcanza su meta de ventas.',
    p2Title: 'Encontrar señales en el correo', p2Desc: 'Detección de correos spam con un clasificador Naive Bayes. Una exploración de cómo los métodos probabilísticos convierten texto en predicciones útiles.',
    p3Title: 'Matemáticas que puedes usar', p3Desc: 'Un ejecutable en Python para el método de ajuste cuadrático que conecta los métodos numéricos con una herramienta computacional práctica.',
    viewProject: 'Ver proyecto', numerical: 'Métodos numéricos', math: 'Matemáticas',
    aboutLabel: '02 / LA PERSONA DETRÁS DE LOS DATOS', aboutTitle: 'Primero, curiosidad.<br><em>Siempre, propósito.</em>',
    aboutLead: 'Soy Gael Arnulfo Ordaz Zamora, con formación en Ciencia de Datos y Matemáticas en el Tecnológico de Monterrey.',
    aboutBody: 'Me gusta conectar el análisis riguroso con problemas que importan a las personas y las organizaciones. Mi experiencia abarca manufactura, seguros y productos de consumo, colaborando con equipos en México y Alemania.',
    aboutExchange: 'Como becario DAAD KOSPIE, estudié en la Technische Universität Ilmenau. Trabajar entre idiomas y culturas ha marcado mi forma de aprender, colaborar y comunicar ideas técnicas.',
    grade: 'Promedio académico · Tec de Monterrey', spoken: 'Español nativo · Inglés C1 · Alemán C1',
    experienceLabel: '03 / EXPERIENCIA', experienceTitle: 'Aprender construyendo.', fullCV: 'CV (PDF · español)',
    contactLabel: '04 / CONECTEMOS', contactTitle: 'Un buen proyecto empieza<br><em>con una conversación.</em>',
    contactBody: '¿Tienes una oportunidad, un proyecto o un reto interesante con datos? Me encantaría conocerlo.', sayHello: 'Escríbeme',
    meta: 'Gael Ordaz — Ciencia de Datos, Matemáticas e IA aplicada. Conoce mis proyectos, experiencia y CV.',
    navLabel: 'Navegación principal', chartLabel: 'Ilustración abstracta de puntos de datos y una curva ajustada',
    experiences: [
      ['Oct 2026 — actualidad', 'Practicante de Business Intelligence', 'National Unity Insurance Company · Monterrey', 'Preparación y análisis de datos de seguros para dashboards, reportes y análisis de negocio.'],
      ['Feb — jun 2026', 'Practicante de Ciencia de Datos e IA', 'Robert Bosch GmbH · Bühl, Alemania', 'Desarrollo y evaluación de un modelo XGBoost con más de 100,000 registros de manufactura. Creación de herramientas de backend para analizar y visualizar datos técnicos y presentación de aplicaciones de IA a equipos de distintas áreas.'],
      ['Feb — jul 2025', 'Practicante de Ciencia de Datos', 'Tecnológico de Monterrey · Arca Continental', 'Modelos para analizar la demanda y predecir el éxito de nuevos productos, pipelines de ingeniería de variables con PySpark y Scikit-learn, y seguimiento de experimentos con MLflow.'],
      ['Jul 2024 — jun 2025', 'AI Lab Trainee', 'Monterrey Digital Hub · IBM México', 'Desarrollo de prototipos de IA para clientes, incluido un asistente analítico para consultas SQL en lenguaje natural. Traducción de necesidades de negocio a soluciones técnicas.']
    ]
  },
  de: {
    skip: 'Zum Inhalt springen', language: 'Sprache', navProjects: 'Projekte', navAbout: 'Über mich', navExperience: 'Erfahrung', navContact: 'Kontakt',
    eyebrow: 'DATA SCIENCE · MATHEMATIK · ANGEWANDTE KI', heroTitle: 'Komplexe Daten.<br><em>Klare Möglichkeiten.</em>',
    intro: 'Ich bin Gael Ordaz. Ich verbinde mathematisches Denken und maschinelles Lernen mit praktischen Werkzeugen für reale geschäftliche Herausforderungen.',
    explore: 'Meine Projekte', download: 'Lebenslauf herunterladen', based: 'Erfahrung in Mexiko und Deutschland', languages: 'ES · EN · DE', toolkit: 'MEINE WERKZEUGE',
    selected: '01 / AUSGEWÄHLTE PROJEKTE', projectsTitle: 'Ideen in der Praxis.', allRepos: 'Alle Repositories',
    p1Title: 'Erfolg im Einzelhandel verstehen', p1Desc: 'Eine Teamlösung für den OXXO Datathon: Analyse geografischer, demografischer und wirtschaftlicher Daten zur Vorhersage, ob eine Filiale ihr Umsatzziel erreicht.',
    p2Title: 'Relevantes im Posteingang erkennen', p2Desc: 'Erkennung von Spam-E-Mails mit einem Naive-Bayes-Klassifikator. Eine Untersuchung, wie probabilistische Methoden Texte in nützliche Vorhersagen übersetzen.',
    p3Title: 'Mathematik greifbar machen', p3Desc: 'Ein ausführbares Python-Programm zur quadratischen Ausgleichsrechnung, das numerische Methoden mit einem praktischen Rechenwerkzeug verbindet.',
    viewProject: 'Projekt ansehen', numerical: 'Numerische Methoden', math: 'Mathematik',
    aboutLabel: '02 / DER MENSCH HINTER DEN DATEN', aboutTitle: 'Neugier als Antrieb.<br><em>Wirkung als Ziel.</em>',
    aboutLead: 'Ich bin Gael Arnulfo Ordaz Zamora und habe einen akademischen Hintergrund in Data Science und Mathematik am Tecnológico de Monterrey.',
    aboutBody: 'Ich verbinde fundierte Analysen mit Problemen, die für Menschen und Unternehmen relevant sind. Meine Erfahrung umfasst Fertigung, Versicherungen und Konsumgüter sowie die Zusammenarbeit mit Teams in Mexiko und Deutschland.',
    aboutExchange: 'Als DAAD-KOSPIE-Stipendiat habe ich an der Technischen Universität Ilmenau studiert. Die Arbeit über Sprach- und Kulturgrenzen hinweg prägt, wie ich lerne, zusammenarbeite und technische Ideen vermittle.',
    grade: 'Notendurchschnitt · Tec de Monterrey', spoken: 'Spanisch: Muttersprache · Englisch C1 · Deutsch C1',
    experienceLabel: '03 / BERUFLICHE ERFAHRUNG', experienceTitle: 'Lernen durch Umsetzung.', fullCV: 'Lebenslauf (PDF · Deutsch)',
    contactLabel: '04 / KONTAKT', contactTitle: 'Gute Arbeit beginnt<br><em>mit einem Gespräch.</em>',
    contactBody: 'Sie haben eine offene Stelle, ein Projekt oder eine spannende Datenfrage? Ich freue mich auf Ihre Nachricht.', sayHello: 'Kontakt aufnehmen',
    meta: 'Gael Ordaz — Data Science, Mathematik und angewandte KI. Projekte, Berufserfahrung und Lebenslauf.',
    navLabel: 'Hauptnavigation', chartLabel: 'Abstrakte Darstellung von Datenpunkten und einer angepassten Kurve',
    experiences: [
      ['Okt. 2026 — heute', 'Praktikant Business Intelligence', 'National Unity Insurance Company · Monterrey', 'Aufbereitung und Analyse von Versicherungsdaten für Dashboards, Berichte und geschäftliche Auswertungen.'],
      ['Feb. — Juni 2026', 'Praktikant Data Science & KI', 'Robert Bosch GmbH · Bühl, Deutschland', 'Entwicklung und Evaluierung eines XGBoost-Modells mit über 100.000 Produktionsdatensätzen. Backend-Werkzeuge zur Analyse und Visualisierung technischer Daten sowie Präsentation von KI-Anwendungen vor verschiedenen Fachbereichen.'],
      ['Feb. — Juli 2025', 'Data-Science-Praktikant', 'Tecnológico de Monterrey · Arca Continental', 'Modelle zur Analyse der Produktnachfrage und Vorhersage des Erfolgs neuer Produkte, Feature-Engineering-Pipelines mit PySpark und Scikit-learn sowie Experiment-Tracking mit MLflow.'],
      ['Juli 2024 — Juni 2025', 'AI Lab Trainee', 'Monterrey Digital Hub · IBM México', 'Entwicklung von KI-Prototypen für Unternehmenskunden, darunter ein Analyseassistent für SQL-Abfragen in natürlicher Sprache. Übersetzung fachlicher Anforderungen in technische Lösungen.']
    ]
  }
};

for (const language of Object.keys(translations)) Object.assign(translations[language], window.forestCopy[language]);

const cvFiles = {
  en: 'Gael-Ordaz-CV-EN.pdf',
  es: 'Gael-Ordaz-CV-ES.pdf',
  de: 'Gael-Ordaz-CV-DE.pdf'
};

function setLanguage(language) {
  const selected = Object.hasOwn(translations, language) ? language : 'en';
  const text = translations[selected];
  document.documentElement.lang = selected;
  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = text[element.dataset.i18n];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(element => {
    // Only trusted, hardcoded translation strings contain HTML.
    element.innerHTML = text[element.dataset.i18nHtml];
  });
  document.querySelector('meta[name="description"]').content = text.meta;
  document.querySelector('meta[property="og:description"]').content = text.meta;
  document.querySelector('nav').setAttribute('aria-label', text.navLabel);
  document.getElementById('world').setAttribute('aria-label', text.mapLabel);
  const selector = document.getElementById('language');
  selector.value = selected;
  selector.setAttribute('aria-label', text.language);
  document.querySelectorAll('[data-cv-download]').forEach(link => {
    link.href = `assets/${cvFiles[selected]}`;
    link.download = cvFiles[selected];
    link.hreflang = selected;
  });
  const list = document.getElementById('experience-list');
  list.replaceChildren();
  text.experiences.forEach(([date, title, company, description]) => {
    const article = document.createElement('article');
    article.className = 'experience-item';
    const dateElement = document.createElement('div');
    dateElement.className = 'experience-date';
    dateElement.textContent = date;
    const content = document.createElement('div');
    [['h3', '', title], ['p', 'experience-company', company], ['p', 'experience-desc', description]].forEach(([tag, className, value]) => {
      const element = document.createElement(tag);
      element.className = className;
      element.textContent = value;
      content.append(element);
    });
    article.append(dateElement, content);
    list.append(article);
  });
  document.dispatchEvent(new CustomEvent('portfolio:language', { detail: { language: selected, text } }));
  try { localStorage.setItem('gael-portfolio-language', selected); } catch { /* Works when storage is unavailable. */ }
}

let preferredLanguage = 'en';
try { preferredLanguage = localStorage.getItem('gael-portfolio-language') || 'en'; } catch { /* English on first visit. */ }
setLanguage(preferredLanguage);
document.getElementById('language').addEventListener('change', event => setLanguage(event.target.value));
document.getElementById('year').textContent = new Date().getFullYear();
