import React from "react";
import Header from "../components/layout/Header";
import { Button } from "../components/common/button";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="bg-[url(/bg.gif)] bg-center bg-cover h-screen flex items-center">
        <section className="flex-1/2 font-bold px-[10%]">
          <h1 className="text-5xl">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quidem,
            corporis?
          </h1>
        </section>
        <section className="flex-1/2 flex flex-col gap-5 px-[10%]">
          <h1 className="text-2xl text-center font-semibold">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quidem,
            corporis?
          </h1>
          <div className="flex justify-center">
            <Button className="bg-white p-3 rounded-full">
              {"</> Get Started"}
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
