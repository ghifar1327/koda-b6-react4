import React from "react";
import Header from "../components/layout/Header";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="bg-[url(/bg.gif)] bg-center bg-cover h-screen flex items-center ">
        <section className="font-bold px-[20%]">
          <h1 className="text-9xl w-[70%] text-white">
            Ship a site win $10.00
          </h1>
        </section>
      </main>
    </>
  );
}
