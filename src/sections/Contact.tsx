import { FaLinkedin } from "react-icons/fa6";
import { ArrowUpRight, Mail } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { SectionHeading } from "../components/SectionHeading";
import { ContactForm } from "../components/ContactForm";
import { profile } from "../data/profile";
export function Contact() {
  return (
    <section id="contact" className="section-shell section-space">
      <div className="contact-panel">
        <div className="contact-copy">
          <SectionHeading
            eyebrow="Let’s connect"
            title="Good things start with a conversation."
          />
          <p>
            Have an opportunity, a question, or an idea? I’d love to hear from
            you.
          </p>
          <p className="contact-availability">
            <span />
            Open to software development and IT internship opportunities in
            2027.
          </p>
          <a className="email-link" href={`mailto:${profile.email}`}>
            <Mail size={19} />
            <span>{profile.email}</span>
            <ArrowUpRight size={16} />
          </a>
          <div className="contact-socials">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <SiGithub />
              GitHub <ArrowUpRight size={15} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin />
              LinkedIn <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
