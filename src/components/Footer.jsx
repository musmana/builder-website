import { useLocation } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const location = useLocation();
  const hideFooter = ["/login", "/signup"].includes(location.pathname);
  if (hideFooter) return null;

  return (
    <footer className="bg-primary text-white px-10 py-10 mt-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3">
            <img src="logo.png" alt="Logo" className="w-12 h-12 bg-white rounded-full p-1" />
            <h2 className="text-2xl font-inter font-bold">Magizh Builders</h2>
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-3">Pricing</h3>
          <ul className="space-y-2">
            <li>About</li>
            <li>Add Properties</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-3">Legal</h3>
          <ul className="space-y-2">
            <li>Privacy Policy</li>
            <li>Licence Agreement</li>
            <li>Terms of Use</li>
            <li>Cookie Policy</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-3">Get In Touch</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <MapPin size={50} />
              <span>39, Kodambakkam Road, Ethirj Nagar, West Mambalam, Chennai-600033, Tamilnadu, India.</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={18} /> <span>+91 123 456 789</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={18} /> <span>Info@magizhbuilders.com</span>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
