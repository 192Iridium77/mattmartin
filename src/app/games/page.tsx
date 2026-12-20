import Games from "../about/Games";
import PageFrame from "../components/PageFrame";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Games | Matt Martin",
  description: "Games I've created and worked on.",
};

export default function GamesPage() {
  return (
    <PageFrame fluid>
      <Games />
    </PageFrame>
  );
}
