import { profile } from "../data/portfolio.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <div>
          <p className="footer-name">{profile.name}</p>
          <p className="footer-note">Informatics student · Expected graduate, January 2027</p>
        </div>
        <p className="copyright">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
