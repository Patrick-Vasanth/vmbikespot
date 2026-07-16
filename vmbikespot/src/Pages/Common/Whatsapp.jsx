import WhatsAppIcon from "@mui/icons-material/WhatsApp";

export default function Whatsapp() {
  const phoneNumber = "91944452884"; // Replace with actual number (include country code)
  const message = "Hello! I'm interested in your services."; // Optional default message
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <div
      aria-label="chat on WhatsApp"
      style={{
        width: 55,
        height: 55,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        borderBottomLeftRadius: 30,
        border: "2px solid #000",
        background: "#25d368",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "fixed",
        bottom: "20px",
        right: "20px",
        color: "#fff",
        boxShadow: "4px 4px 3px 2px #000",
      }}
      onClick={() => window.open(whatsappLink, "_blank")}
    >
      <WhatsAppIcon style={{ fontSize: "50px !important" }} />
    </div>
  );
}
