import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendMessage = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    const data = await res.json();
    alert(data.message || data.error);
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto" }}>
      <h2>Contact Me</h2>

      <form onSubmit={sendMessage}>
        <input
          name="name"
          placeholder="Your Name"
          onChange={handleChange}
        />
        <br />

        <input
          name="email"
          placeholder="Your Email"
          onChange={handleChange}
        />
        <br />

        <textarea
          name="message"
          placeholder="Message"
          onChange={handleChange}
        />
        <br />

        <button type="submit">Send</button>
      </form>
    </div>
  );
}