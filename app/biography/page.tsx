import "@fontsource-variable/noto-sans-telugu/index.css";
import Site from "../../components/Site";
import { read } from "../../lib/read";

export const metadata = {
  title: "My Biography | Pulijala Prashanth Goud",
  description:
    "My journey from Noble High School to physical education and computer science, my work and my interests. Read in English or Telugu.",
};

export default async function BiographyPage() {
  return <Site biography profile={await read()} />;
}
