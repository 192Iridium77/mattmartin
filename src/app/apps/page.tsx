import Apps from "../about/Apps";
import PageFrame from "../components/PageFrame";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apps | Matt Martin",
  description: "Apps I've founded and worked with.",
};

export default function AppsPage() {
  return (
    <PageFrame fluid>
      <Apps />
    </PageFrame>
  );
}
