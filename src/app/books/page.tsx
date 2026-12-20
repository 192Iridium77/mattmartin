import type { Metadata } from "next";
import SectionHeading from "../components/SectionHeading";
import PageFrame from "../components/PageFrame";
import { BooksList } from "./List";

export const metadata: Metadata = {
  title: "Books | Matt Martin",
  description: "Books I'm reading and recommending.",
};

export default function BooksPage() {
  return (
    <PageFrame>
      <div className="page-section">
        <SectionHeading section="books" />
        <div className="section-body">
          <BooksList />
        </div>
      </div>
    </PageFrame>
  );
}
