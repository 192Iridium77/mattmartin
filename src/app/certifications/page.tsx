import Certificates from "../about/Certifications";
import PageFrame from "../components/PageFrame";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certifications | Matt Martin",
  description: "My professional certifications and credentials.",
};

export default function CertificationsPage() {
  return (
    <PageFrame fluid>
      <Certificates />
    </PageFrame>
  );
}
