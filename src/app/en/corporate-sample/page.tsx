import type { Metadata } from "next";
import CorporateSampleClient from "../../zh/corporate-sample/CorporateSampleClient";

export const metadata: Metadata = {
  title: "Corporate Free Sample Request (2-Can Set) | Pingna Day",
  description:
    "Request a complimentary 2-can corporate tasting set of Pingna Day Sparkling Paochong Tea and Sparkling Orange Scented Tea.",
};

export default function Page() {
  return <CorporateSampleClient locale="en" />;
}
