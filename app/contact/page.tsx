import type { Metadata } from "next";
import { ContactView } from "../components/Views";

export const metadata: Metadata = {
  title: "Book a demo | Eltera",
  description: "See BOA Spark working on one of your own workflows.",
};

export default function Page() {
  return <ContactView />;
}
