import type { Metadata } from "next";
import { SolutionsView } from "../components/Views";

export const metadata: Metadata = {
  title: "Solutions | Eltera",
  description: "How BOA Spark is applied in retail, F&B, distribution, services and small manufacturing.",
};

export default function Page() {
  return <SolutionsView />;
}
