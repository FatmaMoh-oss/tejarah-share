import dynamic from "next/dynamic";

const ContactMap = dynamic(() => import("./ContactMap"), {
  ssr: false, // ensure client-only
});

export default ContactMap;
