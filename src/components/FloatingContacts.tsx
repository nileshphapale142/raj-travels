import { Phone, MessageCircle } from "lucide-react";

const FloatingContacts = () => {
  return (
    <>
      {/* WhatsApp Button - Bottom Left */}
      <a
        href="https://wa.me/919453788158"
        target="_blank"
        rel="noopener noreferrer"
        className="contact-floating bottom-6 left-6 bg-green-500 hover:bg-green-600 text-white"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      {/* Call Button - Bottom Right */}
      <a
        href="tel:+919453788158"
        className="contact-floating bottom-6 right-6 bg-primary hover:bg-primary-glow text-primary-foreground"
        aria-label="Call us now"
      >
        <Phone className="w-6 h-6" />
      </a>
    </>
  );
};

export default FloatingContacts;