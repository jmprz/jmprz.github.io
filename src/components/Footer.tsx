import { ArrowUp } from "lucide-react";
export function Footer() {
  return (
    <footer className="section-shell footer">
      <a className="wordmark" href="#home" aria-label="John Matthew Perez home">
        jmprz<span>.</span>
      </a>
      <p>
        © {new Date().getFullYear()} John Matthew Perez. Built with care & a
        little curiosity.
      </p>
      <a href="#home" className="back-top">
        Back to top <ArrowUp size={16} />
      </a>
    </footer>
  );
}
