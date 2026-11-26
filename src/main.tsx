import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { profile } from './data/profile';
import { siteText } from './data/siteText';
import { artworks } from './data/artworks';
import { profkom, initiation } from './data/webProjects';
import { ordered, type ArtCategory, type Media } from './data/types';
import { ImageGallery, MediaView, type OpenGallery } from './components/Media';
import { ImageLightbox } from './components/ImageLightbox';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { Header } from './components/Header';
import { ProjectProcess } from './components/ProjectProcess';
import './styles.css';

const routes = [
  { id: 'home', label: siteText.navigation.home },
  { id: 'projects', label: siteText.navigation.projects },
];

const currentPage = () => {
  const page = window.location.hash.replace('#/', '');
  return routes.some(route => route.id === page) ? page : 'home';
};

const selectedArt = {
  faculty: artworks.find(item => item.id === 'faculty-day-2026')!,
  shirts: artworks.filter(item => item.id === 'trip-2025' || item.id === 'trip-2026'),
  other: artworks.find(item => item.id === 'other')!,
};

function createPageGallery(open: OpenGallery, allImages: Media[]): OpenGallery {
  return (images, index) => {
    const globalIndex = allImages.indexOf(images[index]);
    open(globalIndex === -1 ? images : allImages, globalIndex === -1 ? index : globalIndex);
  };
}

function Home() {
  const photo: Media = {
    id: 'portrait', src: profile.photo, alt: siteText.home.photoAlt, width: 4793, height: 4793,
  };

  return <>
    <section className="hero professional-hero">
      <div className="hero-copy">
        <div className="hero-copy-top">
          <p className="eyebrow">{siteText.home.heroEyebrow}</p>
          <h1>{siteText.home.firstName}<br/><span>{siteText.home.lastName}</span></h1>
          <p className="name-caption professional-title">{profile.role}</p>
        </div>
        <p className="intro">
          {profile.intro.split(/\n\s*\n/).map((part, index) => (
            <span className="intro-part" key={index}>{part}</span>
          ))}
        </p>
      </div>
      <div className="profile-artwork"><MediaView item={photo} eager/></div>
    </section>

    <section className="about-section">
      <div className="section-intro">
        <p className="eyebrow">{siteText.home.aboutEyebrow}</p>
        <h2>{siteText.home.aboutTitle}<br/><span className="muted">{siteText.home.aboutSubtitle}</span></h2>
      </div>
      <div className="areas">
        {profile.areas.map(area => <article key={area.title}>
          <p className="eyebrow">{area.label}</p>
          <h3>{area.title}</h3>
          <p>{area.text}</p>
        </article>)}
      </div>
    </section>

    <section className="contact-section">
      <div>
        <p className="eyebrow">{siteText.home.contactEyebrow}</p>
        <h2>{siteText.home.contactTitle}<span className="accent">{siteText.home.contactTitleAccent}</span></h2>
        <p>{siteText.home.contactDescription}</p>
      </div>
      <div className="contacts">
        {profile.contacts.map(contact => <div className="contact" key={contact.label}>
          <span>{contact.label}</span>
          <span className="contact-values">
            {(contact.links ?? [contact]).map((link, index) => <React.Fragment key={link.href || index}>
              {index > 0 && <span className="contact-separator" aria-hidden="true"> · </span>}
              {link.href
                ? <a href={link.href} target={link.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer">{link.value}</a>
                : <span className="muted">{link.value}</span>}
            </React.Fragment>)}
          </span>
        </div>)}
      </div>
    </section>
  </>;
}

function ArtContent({ category, open, heading = 'h2' }: {
  category: ArtCategory;
  open: OpenGallery;
  heading?: 'h2' | 'h3';
}) {
  const Heading = heading;
  return <>
    <div className="category-heading">
      <Heading>{category.title}</Heading>
      {category.description && <p>{category.description}</p>}
    </div>
    {category.workflow && <ProjectProcess data={category.workflow} headingLevel={heading === 'h2' ? 3 : 4}/>} 
    {ordered(category.projects).map(project => <article key={project.id} className="art-project">
      {project.title && <h3>{project.title}</h3>}
      {project.description && <p>{project.description}</p>}
      <div className="art-works">
        {ordered(project.works).map(work => <section key={work.id} data-work={work.id} className={work.images.length > 1 ? 'work full' : 'work'}>
          {work.title && <h4>{work.title}</h4>}
          {work.description && <p>{work.description}</p>}
          <ImageGallery images={work.images} open={open} layout={work.layout}/>
        </section>)}
      </div>
    </article>)}
  </>;
}

function Projects({ open }: { open: OpenGallery }) {
  const projectImages: Media[] = [
    ...profkom.comparisons.flatMap(pair => [pair.before, pair.after]),
    ...profkom.images,
    ...selectedArt.faculty.projects.flatMap(project => project.works.flatMap(work => work.images)),
    ...initiation.images,
    ...selectedArt.shirts.flatMap(category => category.projects.flatMap(project => project.works.flatMap(work => work.images))),
    ...selectedArt.other.projects.flatMap(project => project.works.flatMap(work => work.images)),
  ];
  const openProjects = createPageGallery(open, projectImages);

  return <div className="projects-page">
    <div className="page-heading">
      <p className="eyebrow">{siteText.projects.eyebrow}</p>
      <h1>{siteText.projects.title}<span className="accent">{siteText.projects.titleAccent}</span></h1>
      <p>{siteText.projects.description}</p>
    </div>

    <section className="project" id="profkom-redesign">
      <p className="eyebrow">01 · {siteText.projects.redesignLabel}</p>
      <h2>{profkom.title}</h2>
      <p>{profkom.description}</p>
      {profkom.workflow && <ProjectProcess data={profkom.workflow}/>} 
      <div className="comparisons redesign-grid">
        {profkom.comparisons.map(pair => <BeforeAfterSlider key={pair.id} {...pair}/>)}
        <ImageGallery images={profkom.images} open={openProjects} className="redesign-print"/>
      </div>
    </section>

    <section className="project art-category" id="faculty-day" data-category={selectedArt.faculty.id}>
      <p className="eyebrow">02 · {siteText.projects.eventLabel}</p>
      <ArtContent category={selectedArt.faculty} open={openProjects}/>
    </section>

    <section className="project" id="initiation">
      <p className="eyebrow">03 · {siteText.projects.identityLabel}</p>
      <h2>{initiation.title}</h2>
      <p>{initiation.description}</p>
      <ImageGallery images={initiation.images} open={openProjects} className="identity-gallery"/>
    </section>

    <section className="project project-collection" id="shirts">
      <p className="eyebrow">04 · {siteText.projects.merchLabel}</p>
      <h2>{siteText.projects.shirtsTitle}</h2>
      <p>{siteText.projects.shirtsDescription}</p>
      {selectedArt.shirts.map(category => <article className="portfolio-subproject art-category" key={category.id} data-category={category.id}>
        <ArtContent category={category} open={openProjects} heading="h3"/>
      </article>)}
    </section>

    <section className="project art-category" id="other" data-category={selectedArt.other.id}>
      <p className="eyebrow">05 · {siteText.projects.otherLabel}</p>
      <ArtContent category={selectedArt.other} open={openProjects}/>
    </section>
  </div>;
}

function App() {
  const [page, setPage] = useState(currentPage);
  const [lightbox, setLightbox] = useState<{ images: Media[]; index: number } | null>(null);
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    const onChange = () => {
      setPage(currentPage()); setLightbox(null); window.scrollTo(0, 0);
      requestAnimationFrame(() => main.current?.focus());
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  useEffect(() => {
    document.title = `${routes.find(route => route.id === page)?.label} — Владимир Волков`;
  }, [page]);

  const open: OpenGallery = (images, index) => setLightbox({ images, index });
  return <>
    <a href="#main" className="skip-link" onClick={event => { event.preventDefault(); main.current?.focus(); }}>{siteText.navigation.skipLink}</a>
    <Header routes={routes} page={page}/>
    <main id="main" ref={main} tabIndex={-1}>{page === 'home' ? <Home/> : <Projects open={open}/>}</main>
    <footer>
      <span>{siteText.footer.copyright} {new Date().getFullYear()} {profile.name}</span>
      <span>{siteText.footer.tagline}</span>
      <a href="#/home">{siteText.navigation.home}</a>
    </footer>
    {lightbox && <ImageLightbox images={lightbox.images} initialIndex={lightbox.index} close={() => setLightbox(null)}/>} 
  </>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
