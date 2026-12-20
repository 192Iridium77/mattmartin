import React from "react";
import SectionHeading from "../components/SectionHeading";

const certificatesData = [
  "graphql-by-example",
  "go-the-complete-developers-guide",
  "design-patterns-in-javascript",
  "creating-accessible-websites",
  "webpack-5-in-2023-optimizing-for-production",
];

const Certificates = () => {
  return (
    <div id="credentials" className="page-section">
      <SectionHeading section="credentials" />
      <div className="section-body media-grid">
        {certificatesData.map((certificate, index) => (
          <a
            key={certificate}
            className="media-frame group/cert relative block overflow-hidden border border-ochre/20 transition hover:border-ochre/45"
            href={`/certificates/${certificate}.pdf`}
          >
            <img
              src={`/certificates/${certificate}.jpeg`}
              alt={`Certificate ${index + 1}`}
              className="w-full brightness-[0.92] contrast-[0.95] saturate-[0.95] transition duration-300 group-hover/cert:brightness-105 group-hover/cert:saturate-100"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-steel-deep/15 mix-blend-multiply transition duration-300 group-hover/cert:bg-steel-deep/5"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-steel-deep/30 via-transparent to-ochre/[0.04] transition duration-300 group-hover/cert:from-steel-deep/10"
            />
          </a>
        ))}
      </div>
    </div>
  );
};

export default Certificates;
