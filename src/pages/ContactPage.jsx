import { useState, useEffect } from "react";
import { Button } from "../components/common/button";
import Input from "../components/common/Input";
import Header from "../components/layout/Header";
import Card from "../components/common/Card";

export default function ContactPage() {
  const [msg, setMsg] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
console.log(msg)
console.log(form)

useEffect(() => {
    const savedMsg = JSON.parse(localStorage.getItem("message") || "[]");
    setMsg(savedMsg)
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return
    const newMessage = {
      name: form.name,
      email: form.email,
      message: form.message,
      date: new Date().toISOString(),
    };

    const updatedMsg = [...msg, newMessage];

    setMsg(updatedMsg);
    localStorage.setItem("message", JSON.stringify(updatedMsg));
    setForm({ name: "", email: "", message: "" });
  }

  function handleChange(e) {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  return (
    <>
      <Header />
      <main className="bg-[url(/bg.gif)] bg-center bg-cover min-h-screen flex flex-col items-center justify-center pt-20">
        <form
          onSubmit={handleSubmit}
          className="w-1/2 font-bold flex flex-col gap-3"
        >
          <Input
            label="Full Name"
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your Full name"
          />

          <Input
            label="Email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />

          <div className="flex flex-col gap-2">
            <label className="text-white">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="5"
              className="bg-white outline-none rounded-md p-5"
              placeholder="Enter Your Message..."
            />
          </div>

          <div className="flex justify-end">
            <Button src="/mail.svg" imgSize="w-6">
              Send
            </Button>
          </div>
        </form>
        <Card message={msg}/>
      </main>
    </>
  );
}
