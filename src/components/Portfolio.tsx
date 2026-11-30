"use client";

import { useEffect, useState } from "react";
import { categories, projects, type Category } from "@/data/projects";
import PenaltyGame from "./PenaltyGame";
import ExperienceTimeline from "./ExperienceTimeline";
import ProjectScreenshot from "./ProjectScreenshot";
import { FeaturedVisual, ProjectArt } from "./ProjectVisuals";
import StickyHeader from "./StickyHeader";

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path
        d={diagonal ? "M4 16 16 4M6 4h10v10" : "M3 10h13m-5-5 5 5-5 5"}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Portfolio() {
  const [category, setCategory] = useState<Category>("All");
  const [featured, setFeatured] = useState(0);
  const [spotlight, setSpotlight] = useState<string | null>(null);
  const visibleProjects = projects.filter(
    (project) => category === "All" || project.category === category,
  );

  useEffect(() => {
    if (!spotlight) return;
    const card = document.getElementById(`project-${spotlight}`);
    card?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      block: "center",
    });
  }, [spotlight]);

  function surpriseMe() {
    const choices = projects.filter((project) => project.art !== spotlight);
    const next = choices[Math.floor(Math.random() * choices.length)];
    setCategory("All");
    setSpotlight(next.art);
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <StickyHeader />
      <main id="main">
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="pulse" /> NEW YORK · BUILDING EVERYWHERE
            </div>
            <h1 id="hero-title">
              I make digital
              <br />
              things feel <em>human.</em>
            </h1>
            <p>
              I&apos;m Nikhil — a software engineer building thoughtful
              experiences across iOS and the web. I like the details that make
              something useful feel a little special.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                Explore my work <ArrowIcon />
              </a>
              <a
                className="text-link"
                href="https://www.linkedin.com/in/nikhil-prajith-kumar"
                target="_blank"
                rel="noopener noreferrer"
              >
                Meet me on LinkedIn <ArrowIcon diagonal />
              </a>
            </div>
          </div>
          <div className="hero-art-wrap">
            <FeaturedVisual active={featured} />
            <div className="feature-switch" aria-label="Featured project">
              <span>TAKE A PEEK</span>
              <div>
                {["Canvas", "Stories", "Games"].map((label, index) => (
                  <button
                    key={label}
                    type="button"
                    className={featured === index ? "active" : ""}
                    onClick={() => setFeatured(index)}
                    aria-pressed={featured === index}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <span>DESIGNED TO BE CURIOUS &nbsp; ✳</span>
          </div>
        </section>

        <section
          className="work-section"
          id="work"
          aria-labelledby="work-title"
        >
          <div className="shell">
            <div className="section-heading">
              <div>
                <div className="eyebrow">01 / SELECTED WORK</div>
                <h2 id="work-title">
                  Things I&apos;ve
                  <br />
                  <em>put into the world.</em>
                </h2>
              </div>
              <p>
                From playful experiments to practical tools, these projects all
                started with a question: what if this could work a little
                better?
              </p>
            </div>
            <div className="filter-row" aria-label="Filter projects">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={category === item ? "selected" : ""}
                  aria-pressed={category === item}
                >
                  {item}
                  <span>
                    {item === "All"
                      ? String(projects.length).padStart(2, "0")
                      : String(
                          projects.filter(
                            (project) => project.category === item,
                          ).length,
                        ).padStart(2, "0")}
                  </span>
                </button>
              ))}
              <button
                className="surprise-button"
                type="button"
                onClick={surpriseMe}
                aria-label="Surprise me with a project"
              >
                <b aria-hidden="true">✳</b> Surprise me
              </button>
            </div>
            <span className="sr-only" aria-live="polite">
              {spotlight
                ? `Showing ${projects.find((project) => project.art === spotlight)?.title}`
                : ""}
            </span>
            <div className="project-grid">
              {visibleProjects.map((project) => (
                <article
                  className={`project-card${spotlight === project.art ? " spotlight" : ""}`}
                  key={project.title}
                  id={`project-${project.art}`}
                >
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-image-link"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    {project.art === "board" ||
                    project.art === "book" ||
                    project.art === "field" ? (
                      <ProjectScreenshot
                        kind={project.art}
                        title={project.title}
                        url={
                          project.art === "board"
                            ? "vibeway.vercel.app"
                            : project.art === "book"
                              ? "collab-book.vercel.app"
                              : "localhost:8080"
                        }
                      />
                    ) : (
                      <ProjectArt kind={project.art} />
                    )}
                    <span className="project-open" aria-hidden="true">
                      <ArrowIcon diagonal />
                    </span>
                  </a>
                  <div className="project-info">
                    <div>
                      <span className="project-kicker">{project.kicker}</span>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                    </div>
                    <div className="project-footer">
                      <div className="tags">
                        {project.stack.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <div className="project-links">
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Code <ArrowIcon diagonal />
                        </a>
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Live site <ArrowIcon diagonal />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <a
              className="more-work"
              href="https://github.com/NikhilPrajith?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
            >
              There&apos;s more on GitHub <ArrowIcon diagonal />
            </a>
          </div>
        </section>

        <PenaltyGame />
        <section
          className="about-section"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="shell about-grid">
            <div>
              <div className="eyebrow">02 / A LITTLE ABOUT ME</div>
              <h2 id="about-title">
                Engineer by trade.
                <br />
                <em>Maker by nature.</em>
              </h2>
              <div className="about-shape" aria-hidden="true">
                <span>NP</span>
                <i>✳</i>
              </div>
            </div>
            <div className="about-copy">
              <p className="about-lead">
                I&apos;m Nikhil Prajith Kumar, an iOS engineer at Snap and a
                City College of New York alum.
              </p>
              <p>
                My work spans client side experiences, full stack web projects,
                and the occasional game. I enjoy turning a rough idea into
                something people can actually use, then polishing the small
                moments along the way.
              </p>
              <div className="about-detail">
                <span>WHERE I&apos;M BASED</span>
                <strong>New York, NY</strong>
              </div>
              <div className="about-detail">
                <span>WHAT I LIKE BUILDING</span>
                <strong>Useful, expressive software</strong>
              </div>
            </div>
          </div>
        </section>

        <div className="timeline-section">
          <div className="shell timeline-inner">
            <ExperienceTimeline />
          </div>
        </div>

        <section
          className="contact-section"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="shell contact-inner">
            <div className="eyebrow">03 / SAY HELLO</div>
            <h2 id="contact-title">
              Have an idea?
              <br />
              <em>Let&apos;s make it real.</em>
            </h2>
            <p>
              For projects, collaborations, or just a good conversation — my
              inbox is open.
            </p>
            <a
              className="contact-button"
              href="mailto:nikhil.prajithkumar@gmail.com"
            >
              Get in touch <ArrowIcon diagonal />
            </a>
            <div className="contact-star" aria-hidden="true">
              ✳
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <span>© {new Date().getFullYear()} NIKHIL PRAJITH KUMAR</span>
          <div>
            <a
              href="https://github.com/NikhilPrajith"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/nikhil-prajith-kumar"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a href="mailto:nikhil.prajithkumar@gmail.com">Email</a>
          </div>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
