"use client";

import React, { useState } from "react";
import Card from "./Card";
import { sortBy } from "lodash";

const filters = [
  { id: "wealth", label: "Wealth" },
  { id: "growth", label: "Growth" },
  { id: "business", label: "Business" },
  { id: "health", label: "Health" },
] as const;

export const BooksList = () => {
  const [selectedFilter, setSelectedFilter] = useState("");

  const books: any[] = [
    {
      title: "Psychology of Money",
      image: {
        url: "https://m.media-amazon.com/images/I/71TRUbzcvaL._SL1500_.jpg",
      },
      tag: "wealth",
    },
    {
      title: "Strong Money Australia",
      image: {
        url: "https://m.media-amazon.com/images/I/61rwbLVyU0L._SY522_.jpg",
      },
      tag: "wealth",
    },
    {
      title: "Tax $ecrets of the Rich",
      image: {
        url: "https://m.media-amazon.com/images/I/41ZKeYZKxeL._SY445_SX342_.jpg",
      },
      tag: "wealth",
    },
    {
      title: "Get Started Investing",
      image: {
        url: "https://m.media-amazon.com/images/I/41tqnJfnYGL._SY445_SX342_.jpg",
      },
      tag: "wealth",
    },
    {
      title: "Money Magnet",
      image: {
        url: "https://m.media-amazon.com/images/I/41z7Adw97VL._SY445_SX342_.jpg",
      },
      tag: "wealth",
    },
    {
      title: "The Barefoot Investor",
      image: {
        url: "https://m.media-amazon.com/images/I/51ghP8dUZ1L._SY445_SX342_.jpg",
      },
      tag: "wealth",
    },
    {
      title: "Rich Dad Poor Dad",
      image: {
        url: "https://m.media-amazon.com/images/I/51Hfv2MfNGL._SY445_SX342_.jpg",
      },
      tag: "wealth",
    },
    {
      title: "Be Useful",
      image: {
        url: "https://m.media-amazon.com/images/I/81givEjDHtL._AC_UY436_FMwebp_QL65_.jpg",
      },
      tag: "growth",
    },
    {
      title: "The Diary of a CEO",
      image: {
        url: "https://m.media-amazon.com/images/I/41qOk-K-B2L._SY344_BO1,204,203,200_QL70_ML2_.jpg",
      },
      tag: "business",
    },
    {
      title: "Lifespan",
      image: {
        url: "https://m.media-amazon.com/images/I/51Uq+wgRJCL._SY445_SX342_.jpg",
      },
      tag: "health",
    },
    {
      title: "Why we Sleep",
      image: {
        url: "https://m.media-amazon.com/images/I/41qtjHuyIqL._SY445_SX342_.jpg",
      },
      tag: "health",
    },
    {
      title: "The Telomere Effect",
      image: {
        url: "https://m.media-amazon.com/images/I/51sX-q+6XmL._SY445_SX342_.jpg",
      },
      tag: "health",
    },
    {
      title: "The Lean Startup",
      image: {
        url: "https://m.media-amazon.com/images/I/51CTIr1bJxL._SY445_SX342_.jpg",
      },
      tag: "business",
    },
    {
      title: "The Personal MBA",
      image: {
        url: "https://m.media-amazon.com/images/I/411AhoeewjL._SY445_SX342_.jpg",
      },
      tag: "business",
    },
    {
      title: "Start with Why",
      image: {
        url: "https://m.media-amazon.com/images/I/51XeVKQCuNL._SY445_SX342_.jpg",
      },
      tag: "business",
    },
    {
      title: "The Culture Code",
      image: {
        url: "https://m.media-amazon.com/images/I/415gxAISkiL._SY445_SX342_.jpg",
      },
      tag: "business",
    },
    {
      title: "The Talent Code",
      image: {
        url: "https://m.media-amazon.com/images/I/414-PRbpjKL._SY445_SX342_.jpg",
      },
      tag: "business",
    },
    {
      title: "Atomic Habits",
      image: {
        url: "https://m.media-amazon.com/images/I/51-nXsSRfZL._SY445_SX342_.jpg",
      },
      tag: "growth",
    },
    {
      title: "Make your bed",
      image: {
        url: "https://m.media-amazon.com/images/I/41mZ3G9bcmL._SY445_SX342_.jpg",
      },
      tag: "growth",
    },
    {
      title: "The Mountain is You",
      image: {
        url: "https://m.media-amazon.com/images/I/41N62t+ANTL._SY445_SX342_.jpg",
      },
      tag: "growth",
    },
    {
      title: "Never Split the Difference",
      image: {
        url: "https://m.media-amazon.com/images/I/41XQlCeEUaL._SY445_SX342_.jpg",
      },
      tag: "business",
    },
    {
      title: "Do Hard Things",
      image: {
        url: "https://m.media-amazon.com/images/I/41N+aBO5ouL._SY445_SX342_.jpg",
      },
      tag: "growth",
    },
    {
      title: "Good to Great",
      image: {
        url: "https://m.media-amazon.com/images/I/41OsGfas+FL._SY445_SX342_.jpg",
      },
      tag: "business",
    },
    {
      title: "Zero to One",
      image: {
        url: "https://m.media-amazon.com/images/I/51JkDEpHUQL._SY445_SX342_.jpg",
      },
      tag: "business",
    },
    {
      title: "This is Marketing",
      image: {
        url: "https://m.media-amazon.com/images/I/41fSSCIrnjL._SY445_SX342_.jpg",
      },
      tag: "business",
    },
    {
      title: "Data Is Everybody's Business",
      image: {
        url: "https://m.media-amazon.com/images/I/51IYDVa-ueL._SY445_SX342_.jpg",
      },
      tag: "business",
    },
    {
      title: "The StorySelling Method",
      image: {
        url: "https://m.media-amazon.com/images/I/41nRbb-AT3L._SY445_SX342_.jpg",
      },
      tag: "business",
    },
    {
      title: "The Oxygen Advantage",
      image: {
        url: "https://m.media-amazon.com/images/I/51PY-bZWJ0L._SY445_SX342_.jpg",
      },
      tag: "health",
    },
    {
      title: "The Four",
      image: {
        url: "https://m.media-amazon.com/images/I/41tf7UsmhsL._SY445_SX342_.jpg",
      },
      tag: "business",
    },
    {
      title: "The Algebra of Happiness",
      image: {
        url: "https://m.media-amazon.com/images/I/41qlrJWdHZL._SY445_SX342_.jpg",
      },
      tag: "growth",
    },
    {
      title: "Algorithms to Live by",
      image: {
        url: "https://m.media-amazon.com/images/I/41aKUPBkc1L._SY445_SX342_.jpg",
      },
      tag: "growth",
    },
  ];

  const filtered = selectedFilter
    ? books.filter((book) => book.tag === selectedFilter)
    : sortBy(books, "title");

  const toggleFilter = (tag: string) => {
    setSelectedFilter((current) => (current === tag ? "" : tag));
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-b border-ochre/20 pb-6">
        {filters.map(({ id, label }) => {
          const active = selectedFilter === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => toggleFilter(id)}
              className={`relative pb-1 text-xs uppercase tracking-[0.16em] transition ${
                active
                  ? "text-ochre after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-ochre"
                  : "text-parchment/55 hover:text-ochre"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
      <div className="mt-10 flex flex-wrap">
        {filtered.map((book) => (
          <div key={book.title} className="w-6/12 md:w-3/12">
            <Card book={book} />
          </div>
        ))}
      </div>
    </div>
  );
};
