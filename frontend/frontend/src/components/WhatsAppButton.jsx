// src/components/WhatsAppButton.jsx
import { WHATSAPP_CONTACT } from "./contacts"; // ✅ Correct path

const WhatsAppButton = ({ className }) => {
  const { phoneNumber, defaultMessage } = WHATSAPP_CONTACT;

  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    defaultMessage
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      style={{ textDecoration: "none" }}
    >
      Contact via WhatsApp
    </a>
  );
};

export default WhatsAppButton;
