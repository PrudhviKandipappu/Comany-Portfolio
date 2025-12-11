import React, { useState } from "react";


export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });


    return (
        <section className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6">Contact Us</h2>
        <form className="grid gap-6">
        <input
        type="text"
        placeholder="Your Name"
        className="border p-3 rounded-lg"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
        type="email"
        placeholder="Your Email"
        className="border p-3 rounded-lg"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <textarea
        placeholder="Your Message"
        className="border p-3 rounded-lg h-32"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
        <button className="bg-gray-900 text-white py-3 rounded-lg">Send Message</button>
        </form>
        </section>
    );
}