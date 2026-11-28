
import { Link } from "react-router-dom";
import {
  BookOpen,
  FacebookIcon,
  InstagramIcon,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  YoutubeIcon,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t bg-card">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-5">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
                <BookOpen className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-heading text-xl font-bold">
                LearnWell
              </span>
            </Link>

            <p className="mt-3 text-sm text-muted-foreground">
              Empowering learners worldwide with quality education
              and practical learning resources.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-foreground">
              Quick Links
            </h4>

            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-primary">Home</Link></li>
              <li><Link to="/courses" className="hover:text-primary">Courses</Link></li>
              <li><Link to="/topics/codingqa" className="hover:text-primary">Coding Q&A</Link></li>
              <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-primary">Contact Us</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-heading font-bold text-foreground">
              Categories
            </h4>

            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/topics/html" className="hover:text-primary">Web Development</Link></li>
              <li><Link to="/topics/python" className="hover:text-primary">Python Programming</Link></li>
              <li><Link to="/topics/dsa" className="hover:text-primary">Data Structures</Link></li>
              <li><Link to="/topics/javascript" className="hover:text-primary">JavaScript</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-foreground">
              Contact
            </h4>

            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <a href="mailto:learnwell67@gmail.com" className="break-all hover:text-primary">
                  learnwell67@gmail.com
                </a>
              </li>

              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <a href="tel:+917738105048" className="hover:text-primary">
                  +91 773 8105048
                </a>
              </li>

              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0" />
                Mumbai, India
              </li>
            </ul>
          </div>

          {/* Social & Legal */}
          <div>
            <h4 className="font-heading font-bold text-foreground">
              Follow Us
            </h4>

            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Linkedin className="h-4 w-4" />
                <a href="https://www.linkedin.com/company/learnwell" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  LinkedIn
                </a>
              </li>

              <li className="flex items-center gap-2">
                <FacebookIcon className="h-4 w-4" />
                <a href="https://www.facebook.com/profile.php?id=61574343124270" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  Facebook
                </a>
              </li>

              <li className="flex items-center gap-2">
                <InstagramIcon className="h-4 w-4" />
                <a href="https://www.instagram.com/learn_well12" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  Instagram
                </a>
              </li>

              <li className="flex items-center gap-2">
                <YoutubeIcon className="h-4 w-4" />
                <a href="https://www.youtube.com/@learn_well-x3z" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  YouTube
                </a>
              </li>
            </ul>

            <h4 className="mt-6 font-heading font-bold text-foreground">
              Legal
            </h4>

            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/privacy-policy" className="hover:text-primary">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-primary">Terms & Conditions</Link></li>
            </ul>
          </div>

        </div>

        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          © 2026 LearnWell. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
