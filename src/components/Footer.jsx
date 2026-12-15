import { Fragment } from "react";
import { education, profile } from "../data/portfolio.js";

const footerLinks = profile.contactChannels.filter((channel) => channel.label !== "WhatsApp");

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <div>
          <p className="footer-name">{profile.name}</p>
          <p className="footer-note">Informatics student · Expected graduate, {education.expectedGraduation}</p>
          <p className="footer-contact">
            {footerLinks.map((channel, index) => (
              <Fragment key={channel.label}>
                {index > 0 && <span aria-hidden="true"> · </span>}
                <a
                  href={channel.href}
                  target={channel.href.startsWith("http") ? "_blank" : undefined}
                  rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  {channel.label === "Email" ? channel.value : channel.label}
                </a>
              </Fragment>
            ))}
          </p>
        </div>
        <p className="copyright">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
