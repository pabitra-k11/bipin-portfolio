"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "Wedding Film",
    budget: "₹25,000 – ₹50,000",
    details: "",
    honeypot: "" // Hidden anti-spam field
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const projectTypes = [
    "Wedding Film",
    "Wedding Highlight",
    "Instagram Reel",
    "YouTube Short",
    "Brand Video",
    "Event Video",
    "Other"
  ];

  const budgetRanges = [
    "Under ₹10,000",
    "₹10,000 – ₹25,000",
    "₹25,000 – ₹50,000",
    "₹50,000 – ₹1,00,000",
    "₹1,00,000+",
    "Let's Discuss"
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Spam honeypot check
    if (formData.honeypot) {
      // Quietly drop bot submission
      setStatus("success");
      return;
    }

    if (!formData.name.trim() || !formData.email.trim() || !formData.details.trim()) {
      setStatus("error");
      setErrorMessage("Please fill out all required fields.");
      return;
    }

    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          projectType: formData.projectType,
          budget: formData.budget,
          details: formData.details
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus("success");
        // Trigger celebratory confetti in theme colors
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#B81D24", "#FAF8F5", "#9C151B"]
        });
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Something went wrong. Please try again or contact me directly by email/WhatsApp.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again or contact me directly by email/WhatsApp.");
    }
  };

  return (
    <div className="w-full bg-white border border-[#E5DFD3] p-8 sm:p-12 rounded-3xl shadow-md">
      {status === "success" ? (
        <div className="py-12 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#B81D24]/10 text-[#B81D24] flex items-center justify-center mx-auto border border-[#B81D24]/30">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl font-serif-heading text-[#1C1C1C]">Thank you!</h3>
            <p className="text-sm text-[#66625B] max-w-md mx-auto">
              Your message has been sent successfully. I&apos;ll get back to you as soon as possible.
            </p>
          </div>
          <button
            onClick={() => {
              setStatus("idle");
              setFormData({
                name: "",
                email: "",
                phone: "",
                projectType: "Wedding Film",
                budget: "₹25,000 – ₹50,000",
                details: "",
                honeypot: ""
              });
            }}
            className="px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FAF8F5] border border-[#E5DFD3] text-[#1C1C1C] hover:border-[#B81D24] hover:text-[#B81D24] transition-colors"
          >
            Send Another Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Honeypot field - Hidden from human users */}
          <input
            type="text"
            name="honeypot"
            value={formData.honeypot}
            onChange={handleChange}
            style={{ display: "none" }}
            tabIndex={-1}
            autoComplete="off"
          />

          {/* Name & Email Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs uppercase tracking-widest text-[#1C1C1C] font-semibold">
                Your Name <span className="text-[#B81D24]">*</span>
              </label>
              <input
                id="name"
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Meera Mehta"
                className="w-full bg-[#FAF8F5] border border-[#E5DFD3] rounded-xl px-4 py-3.5 text-sm text-[#1C1C1C] placeholder-[#66625B]/40 focus:outline-none focus:border-[#B81D24] transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-xs uppercase tracking-widest text-[#1C1C1C] font-semibold">
                Email Address <span className="text-[#B81D24]">*</span>
              </label>
              <input
                id="email"
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="meera@example.com"
                className="w-full bg-[#FAF8F5] border border-[#E5DFD3] rounded-xl px-4 py-3.5 text-sm text-[#1C1C1C] placeholder-[#66625B]/40 focus:outline-none focus:border-[#B81D24] transition-colors"
              />
            </div>
          </div>

          {/* Phone & Project Type Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="phone" className="text-xs uppercase tracking-widest text-[#1C1C1C] font-semibold">
                Phone / WhatsApp <span className="text-[#66625B] font-normal">(Optional)</span>
              </label>
              <input
                id="phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full bg-[#FAF8F5] border border-[#E5DFD3] rounded-xl px-4 py-3.5 text-sm text-[#1C1C1C] placeholder-[#66625B]/40 focus:outline-none focus:border-[#B81D24] transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="projectType" className="text-xs uppercase tracking-widest text-[#1C1C1C] font-semibold">
                Project Type <span className="text-[#B81D24]">*</span>
              </label>
              <select
                id="projectType"
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                className="w-full bg-[#FAF8F5] border border-[#E5DFD3] rounded-xl px-4 py-3.5 text-sm text-[#1C1C1C] focus:outline-none focus:border-[#B81D24] transition-colors cursor-pointer"
              >
                {projectTypes.map((type) => (
                  <option key={type} value={type} className="bg-white text-[#1C1C1C]">
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Budget Selection */}
          <div className="space-y-2">
            <label htmlFor="budget" className="text-xs uppercase tracking-widest text-[#1C1C1C] font-semibold">
              Estimated Budget Range
            </label>
            <select
              id="budget"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className="w-full bg-[#FAF8F5] border border-[#E5DFD3] rounded-xl px-4 py-3.5 text-sm text-[#1C1C1C] focus:outline-none focus:border-[#B81D24] transition-colors cursor-pointer"
            >
              {budgetRanges.map((range) => (
                <option key={range} value={range} className="bg-white text-[#1C1C1C]">
                  {range}
                </option>
              ))}
            </select>
          </div>

          {/* Details Textarea */}
          <div className="space-y-2">
            <label htmlFor="details" className="text-xs uppercase tracking-widest text-[#1C1C1C] font-semibold">
              Project Details & Story Vision <span className="text-[#B81D24]">*</span>
            </label>
            <textarea
              id="details"
              name="details"
              rows={5}
              required
              value={formData.details}
              onChange={handleChange}
              placeholder="Tell me about your event dates, footage format, music preferences, or vision..."
              className="w-full bg-[#FAF8F5] border border-[#E5DFD3] rounded-xl px-4 py-3.5 text-sm text-[#1C1C1C] placeholder-[#66625B]/40 focus:outline-none focus:border-[#B81D24] transition-colors resize-y"
            />
          </div>

          {/* Error Alert */}
          {status === "error" && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center space-x-3">
              <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={status === "submitting"}
            data-cursor="SEND"
            className="w-full py-4 px-8 rounded-full bg-[#B81D24] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#9C151B] disabled:opacity-50 transition-all duration-300 shadow-sm flex items-center justify-center space-x-2"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Send Project Inquiry</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
