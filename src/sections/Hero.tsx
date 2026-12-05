import { FaLinkedin } from "react-icons/fa6";
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  MapPin,
  Mail,
  Code2,
  Heart,
} from "lucide-react";
import { SiGithub, SiReact, SiLaravel, SiTypescript } from "react-icons/si";
import portrait from "../assets/jmp.png";
import { profile } from "../data/profile";
import { googleDriveDocumentUrl } from "../utils/credentials";
export function Hero() {
  const resumeUrl = googleDriveDocumentUrl(profile.resumeGoogleDriveUrl);
  return (
    <section
      id="home"
      className="hero section-shell"
      aria-labelledby="hero-title"
    >
      <div className="hero-copy">
        <p className="availability">
          <span />
          Open to internships in 2027
        </p>
        <p className="hero-intro">Hello, I’m John Matthew.</p>
        <h1 id="hero-title">
          Thoughtful code.
          <br />
          <span>Practical solutions.</span>
        </h1>
        <p className="hero-role">
          Full-Stack Web Developer <span>·</span> Computer Science Student
        </p>
        <p className="hero-description">
          Building practical, scalable, and user-centered software solutions.
        </p>
        <div className="hero-buttons">
          <a className="button primary" href="#projects">
            Explore my work <ArrowDown size={18} />
          </a>
          {resumeUrl && (
            <a
              className="button secondary"
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Resume for John Matthew Perez (opens in a new tab)"
            >
              <FileText size={17} aria-hidden="true" />
              View Resume
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          )}
        </div>
        <div className="hero-socials">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            <SiGithub size={19} />
            GitHub <ArrowUpRight size={14} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <FaLinkedin size={18} />
            LinkedIn <ArrowUpRight size={14} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email John Matthew Perez"
          >
            <Mail size={19} />
             Email <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
      <div className="hero-portrait">
        <div className="portrait-topline">
          <span>DEVELOPER. PROBLEM SOLVER.</span>
          <Code2 size={21} />
        </div>
        <div className="portrait-shape">
          <div className="portrait-orbit" aria-hidden="true" />
          <img
            src={portrait}
            alt="John Matthew Perez"
            width="500"
            height="500"
            fetchPriority="high"
          />
          <span className="portrait-spark" aria-hidden="true">
            ✳
          </span>
        </div>
        <div className="portrait-caption">
          <div>
            <strong>{profile.name}</strong>
            <span>
              <MapPin size={13} />
              {profile.location}
            </span>
          </div>
          <a
            href="#about"
            className="portrait-arrow"
            aria-label="More about John"
          >
            <Heart size={24} />
          </a>
        </div>
        <div className="stack-note">
          <SiLaravel />
          <SiReact />
          <SiTypescript />
          <span>Ideas into working software.</span>
        </div>
      </div>
      <div className="highlights">
        <div>
          <span className="highlight-value">
            2<span>+</span>
          </span>
          <span>
            Years of development
            <br />
            experience
          </span>
        </div>
        <div>
          <span className="highlight-value">Level 4</span>
          <span>
            TOPCIT assessment
            <br />
            <strong>700 / 1000</strong>
          </span>
        </div>
        <div>
          <span className="highlight-value">2027</span>
          <span>
            Expected graduation
            <br />
            BS Computer Science
          </span>
        </div>
        <a className="highlight-link" href="#about">
          <span>
            A little about
            <br />
            the person behind the code
          </span>
          <ArrowDown size={22} />
        </a>
      </div>
    </section>
  );
}
