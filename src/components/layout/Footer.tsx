import { Link } from "react-router-dom";
import {
  Car,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";
import { useSettings } from "@/components/hooks/useSettings";

const Footer = () => {
  const { settings } = useSettings();
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              {/* <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #0066cc, #ff6600)",
                }}
              >
                <Car className="w-6 h-6 text-white" />
              </div> */}
              <div>
                {/* <div className="text-lg" style={{ fontWeight: 700 }}>
                  Carmart
                </div> */}
                <div className="">
                  <img src="/carmart_logo2.png" className="w-[180px]" alt="" />
                </div>
                {/* <div className="text-xs text-gray-400">Premium Auto Sales</div> */}
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Your trusted partner in finding the perfect vehicle. Quality cars,
              exceptional service.
            </p>
            {/* <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-400 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-700 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div> */}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4" style={{ fontWeight: 600 }}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/cars"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Browse Inventory
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Blog & News
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4" style={{ fontWeight: 600 }}>
              Our Services
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li>New Vehicle Sales</li>
              <li>Used Vehicle Sales</li>
              <li>Vehicle Financing</li>
              <li>Trade-In Services</li>
              <li>Extended Warranties</li>
              <li>Test Drives</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4" style={{ fontWeight: 600 }}>
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-primary-foreground/80">
                <Phone className="h-4 w-4 text-accent" />
                <span>0{settings?.phone}</span>
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/80">
                <Mail className="h-4 w-4 text-accent" />
                <span>{settings?.contact_email}</span>
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/80">
                <MapPin className="h-4 w-4 text-accent" />
                <span>
                  {settings?.town}, {settings?.city}
                </span>
              </li>
            </ul>
            {/* <div className="mt-4">
              <p className="text-gray-400">
                <strong>Hours:</strong>
                <br />
                Mon-Fri: 9:00 AM - 7:00 PM
                <br />
                Sat: 9:00 AM - 6:00 PM
                <br />
                Sun: 10:00 AM - 5:00 PM
              </p>
            </div> */}
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Carmart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
