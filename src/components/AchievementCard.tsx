import { useState } from "react";
import {
  Award,
  Orbit,
  Trophy,
  FileText,
  BadgeCheck,
  ArrowUpRight,
} from "lucide-react";
import type { Achievement } from "../types/portfolio";
import {
  googleDriveDocumentUrl,
  certificateThumbnail,
  httpsUrl,
} from "../utils/credentials";
export function AchievementCard({
  achievement,
  index,
}: {
  achievement: Achievement;
  index: number;
}) {
  const Icon = [Award, Orbit, Trophy][index] ?? Award;
  const certificate = googleDriveDocumentUrl(achievement.certificateUrl);
  const verification = httpsUrl(achievement.credentialVerificationUrl);
  const thumbnail = certificateThumbnail(achievement.certificateThumbnail);
  const [failedThumbnail, setFailedThumbnail] = useState<string>();
  return (
    <article
      className={`achievement-card ${index === 0 ? "primary-achievement" : ""}`}
    >
      <div className="achievement-top">
        <span className="achievement-icon">
          <Icon size={26} strokeWidth={1.5} />
        </span>
        <span className="recognition">{achievement.recognition}</span>
      </div>
      <p className="achievement-date">{achievement.date}</p>
      <h3>{achievement.title}</h3>
      {achievement.issuingOrganization && (
        <p className="achievement-subtitle">
          {achievement.issuingOrganization}
        </p>
      )}
      {achievement.score && (
        <p
          className="achievement-result"
          aria-label={`Score: ${achievement.score}`}
        >
          {achievement.score}
        </p>
      )}
      <p className="achievement-detail">{achievement.description}</p>
      {achievement.detail && (
        <p className="achievement-detail">{achievement.detail}</p>
      )}
      {certificate && thumbnail && failedThumbnail !== thumbnail && (
        <img
          className="certificate-thumbnail"
          src={thumbnail}
          alt={`Redacted certificate preview for ${achievement.title}`}
          loading="lazy"
          width="640"
          height="450"
          onError={() => setFailedThumbnail(thumbnail)}
        />
      )}
      {(certificate || verification) && (
        <div className="credential-actions">
          {certificate && (
            <a
              className="credential-button"
              href={certificate}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View Certificate for ${achievement.title} (opens in a new tab)`}
            >
              <FileText size={17} aria-hidden="true" />
              <span>View Certificate</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          {verification && (
            <a
              className="credential-button"
              href={verification}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Verify Credential for ${achievement.title} (opens in a new tab)`}
            >
              <BadgeCheck size={17} aria-hidden="true" />
              <span>Verify Credential</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      )}
    </article>
  );
}
