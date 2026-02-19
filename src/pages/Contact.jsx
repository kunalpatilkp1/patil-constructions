import { useState } from "react";
import SectionTitle from "../components/SectionTitle";

const Contact = () => {
  const [form, setForm] = useState({
    name:"",
    email:"",
    message:""
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    console.log("Lead:", form);
    alert("Demo form submitted");
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-20">

      <SectionTitle title="Contact Us" />

      <form onSubmit={handleSubmit} className="grid gap-6">

        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="p-4 bg-black border border-gold/20"
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="p-4 bg-black border border-gold/20"
        />

        <textarea
          name="message"
          placeholder="Message"
          value={form.message}
          onChange={handleChange}
          className="p-4 bg-black border border-gold/20"
        />

        <button className="bg-gold text-black py-4 font-semibold">
          Send Message
        </button>

      </form>

    </div>
  );
};

export default Contact;
