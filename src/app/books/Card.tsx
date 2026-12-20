"use client";

import React from "react";
import { Book } from "./book.types";
import { LazyLoadImage } from "react-lazy-load-image-component";

interface BookCardProps {
  book: Book;
}

function BookCard({ book }: BookCardProps) {
  return (
    <div className="w-full p-4">
      <div className="media-frame group/book relative overflow-hidden border border-ochre/20 transition hover:border-ochre/45">
        <LazyLoadImage
          aria-label={book.title}
          src={book.image?.url}
          alt={book.image?.alt ?? book.title}
          width="800"
          className="aspect-[10/16] w-full object-cover brightness-[0.92] contrast-[0.95] saturate-[0.95] transition duration-300 group-hover/book:brightness-105 group-hover/book:saturate-100"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-steel-deep/15 mix-blend-multiply transition duration-300 group-hover/book:bg-steel-deep/5"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-steel-deep/30 via-transparent to-ochre/[0.04] transition duration-300 group-hover/book:from-steel-deep/10"
        />
      </div>
    </div>
  );
}

export default BookCard;
