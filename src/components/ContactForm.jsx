import { useState } from "react";
import apiService from "../utils/api";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    setStatus("");

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      const response = await apiService.post("/contact", {
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
      });

      if (response.success) {
        setStatus("Message sent — I will get back to you soon.");
        setStatusType("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        const err = response.error || "Unable to send message. Please try again later.";
        setStatus(err);
        setStatusType("error");
      }
    } catch (error) {
      const err = "Unable to send message. Please try again later.";
      setStatus(err);
      setStatusType("error");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full py-8 bg-gray-100/50">
      <div className="max-w-xl mx-auto px-4">

        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-black mb-2">Contact Us</h2>
          <p className="text-gray-500 text-sm">Fill out the form and we’ll get back to you soon.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg p-4 sm:p-6 shadow-sm max-w-md mx-auto">
          <div className="mb-3">
            <label className="block text-sm font-medium text-black mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your name"
              className="w-full h-10 rounded-md border border-gray-200 px-3 outline-none focus:border-black transition"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          <div className="mb-3">
            <label className="block text-sm font-medium text-black mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              className="w-full h-10 rounded-md border border-gray-200 px-3 outline-none focus:border-black transition"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-black mb-1">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="4"
              placeholder="Write your message..."
              className="w-full rounded-md border border-gray-200 px-3 py-3 outline-none focus:border-black transition resize-none"
            ></textarea>
            {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
          </div>

          {status && (
            <p className={`text-sm mb-3 text-center ${statusType === "success" ? "text-emerald-600" : "text-red-500"}`}>
              {status}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-10 rounded-md bg-black text-white font-semibold hover:bg-gray-900 transition disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
