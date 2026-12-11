import { Mail, MapPin } from "lucide-react";

export default function ContactInfo() {
  return (
    <section className="contact-details">
      <h2>Contact details</h2>
      <ul>
        <li><Mail size={19} /> <a href="mailto:agbamkingsley@gmail.com">agbamkingsley@gmail.com</a></li>
        <li><MapPin size={19} /> Lagos, Nigeria</li>
      </ul>
    </section>
  );
}
