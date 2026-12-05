import { ArrowUpRight, GraduationCap, MapPin } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { profile } from "../data/profile";
export function About() {
  return (
    <section id="about" className="section-shell section-space about-section">
      <div>
        <SectionHeading
          eyebrow="A little about me"
          title="Curious by nature. Builder by practice."
        />
        <p className="about-introduction">{profile.introduction}</p>
        <p className="location">
          <MapPin size={17} />
          Based in {profile.location}
        </p>
      </div>
      <div className="about-side">
        <div className="education">
          <GraduationCap size={27} strokeWidth={1.5} />
          <div>
            <p className="eyebrow">Learning & growing</p>
            <h3>BS Computer Science</h3>
            <p>Eulogio “Amang” Rodriguez Institute of Science and Technology</p>
            <span>EARIST – Manila · 2023–2027 (Expected)</span>
          </div>
        </div>
        <div className="interests">
          <p className="eyebrow">What I’m drawn to</p>
          <ul>
            {profile.interests.map((interest) => (
              <li key={interest}>
                <ArrowUpRight size={15} />
                {interest}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
