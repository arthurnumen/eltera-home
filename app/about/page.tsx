import type { Metadata } from "next";
import { AboutView } from "../components/Views";

export const metadata: Metadata = {
  title: "About | Eltera",
  description: "Eltera is the joint venture and implementation partner of aZaaS in Indonesia.",
};

export default function Page() {
  return <AboutView />;
}
