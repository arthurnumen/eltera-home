import type { Metadata } from "next";
import { ProductView } from "../components/Views";

export const metadata: Metadata = {
  title: "BOA Spark | Eltera",
  description: "BOA Spark by aZaaS, delivered in Indonesia by Eltera. ionTone AI that guides, suggests, helps and operates.",
};

export default function Page() {
  return <ProductView />;
}
