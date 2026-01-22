import React from "react";

export default function Card({ message }) {
  return (
    <section className="flex justify-center w-[80%] mt-10">
      <div className="flex flex-wrap gap-5">
        {message.map((item, idx) => {
          return (
            <div key={idx} className="bg-white p-5 rounded-md w-[30%]">
              <p>Name: {item.name}</p>
              <p>Email: {item.email}</p>
              <p>Message: {item.message}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
