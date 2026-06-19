import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Send } from "lucide-react";
import { useSubmitBrief } from "../hooks/useSubmitBrief";

const logoStyles = [
  { label: "Symbol or Icon", value: "Symbol or Icon", img: "https://apexcreativedesigns.com/brief/wp-content/uploads/2023/12/logo1.png" },
  { label: "Letter Mark", value: "Letter Mark", img: "https://apexcreativedesigns.com/brief/wp-content/uploads/2023/12/logo2.png" },
  { label: "Mascot/ Character Logos", value: "Mascot Logos", img: "https://apexcreativedesigns.com/brief/wp-content/uploads/2023/12/logo3.png" },
  { label: "Combination Mark", value: "Combination Mark", img: "https://apexcreativedesigns.com/brief/wp-content/uploads/2023/12/logo5.png" },
  { label: "Word Mark", value: "Word Mark", img: "https://apexcreativedesigns.com/brief/wp-content/uploads/2023/12/logo4.png" },
  { label: "Emblem", value: "Emblem", img: "https://apexcreativedesigns.com/brief/wp-content/uploads/2023/12/logo6.png" },
];

const fonts = [
  { label: "monospace", font: "monospace" },
  { label: "Friandise", font: "serif" },
  { label: "COMIC", font: "'Comic Sans MS', cursive" },
  { label: "GOTHIC", font: "Impact, sans-serif" },
  { label: "Handwritten", font: "cursive" },
  { label: "Serif", font: "'Times New Roman', serif" },
  { label: "TECHNO", font: "'Courier New', Courier, monospace" },
  { label: "D-DIN Condensed", font: "'Arial Narrow', sans-serif" },
  { label: "LEMON MILK", font: "sans-serif" },
  { label: "STENCIL", font: "stencil" },
  { label: "Script", font: "brush script mt, cursive" },
  { label: "San serif", font: "sans-serif" },
  { label: "Retro", font: "Georgia, serif" },
  { label: "Narrow", font: "'Arial Narrow', sans-serif" },
];

const colors = [
  { label: "Peach", bg: "linear-gradient(90deg, #ffcba4, #ffb38a)" },
  { label: "Yellow", bg: "linear-gradient(90deg, #ffeb3b, #fbc02d)" },
  { label: "Purple", bg: "linear-gradient(90deg, #ce93d8, #8e24aa)" },
  { label: "Maroon", bg: "linear-gradient(90deg, #b71c1c, #7f0000)" },
  { label: "Aqua", bg: "linear-gradient(90deg, #84ffff, #00e5ff)" },
  { label: "Black", bg: "linear-gradient(90deg, #e0e0e0, #212121, #000000)" },
  { label: "Gold", bg: "linear-gradient(90deg, #fff59d, #fbc02d, #f57f17)" },
  { label: "Blue", bg: "linear-gradient(90deg, #90caf9, #1e88e5, #0d47a1)" },
  { label: "Red", bg: "linear-gradient(90deg, #ef9a9a, #e53935, #b71c1c)" },
  { label: "Green", bg: "linear-gradient(90deg, #c8e6c9, #4caf50, #1b5e20)" },
  { label: "Neutrals", bg: "linear-gradient(90deg, #f5f5f5, #9e9e9e, #424242)" },
  { label: "Pink", bg: "linear-gradient(90deg, #f8bbd0, #d81b60, #880e4f)" },
  { label: "Brown", bg: "linear-gradient(90deg, #d7ccc8, #795548, #3e2723)" },
  { label: "Turquoise", bg: "linear-gradient(90deg, #b2ebf2, #00acc1, #006064)" },
];

export default function BriefForm() {
  const [formData, setFormData] = useState({
    contactName: "",
    email: "",
    logoName: "",
    companySlogan: "",
    phone: "",
    industry: "",
    businessDescription: "",
    logoRequirements: "",
    competitorsReference: "",
  });

  const [logoStyle, setLogoStyle] = useState("");
  const [selectedFonts, setSelectedFonts] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);

  // Use the custom hook for form submission
  const { submitBrief, isSubmitting, submitStatus, errorMessage, resetStatus } = useSubmitBrief();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleFont = (font) => {
    setSelectedFonts((prev) =>
      prev.includes(font) ? prev.filter((f) => f !== font) : [...prev, font]
    );
  };

  const toggleColor = (color) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      contactName: formData.contactName,
      email: formData.email,
      logoName: formData.logoName,
      companySlogan: formData.companySlogan,
      phone: formData.phone,
      industry: formData.industry,
      businessDescription: formData.businessDescription,
      logoRequirements: formData.logoRequirements,
      competitorsReference: formData.competitorsReference,
      logoStyle: logoStyle || "Not specified",
      selectedFonts: selectedFonts.join(", ") || "Not specified",
      selectedColors: selectedColors.join(", ") || "Not specified",
    };

    const result = await submitBrief(payload);
    
    if (result.success) {
      // Reset form
      setFormData({
        contactName: "",
        email: "",
        logoName: "",
        companySlogan: "",
        phone: "",
        industry: "",
        businessDescription: "",
        logoRequirements: "",
        competitorsReference: "",
      });
      setLogoStyle("");
      setSelectedFonts([]);
      setSelectedColors([]);
    }
  };

  return (
    <>
      <section className="brief-form-section relative overflow-hidden text-center lg:text-left text-white py-16 px-4 sm:px-6 lg:px-10">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 h-72 w-72 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="brief-form-container relative mx-auto w-full max-w-[1200px] px-2 sm:px-4 z-10">
        {/* Header */}
        <div className="mb-12 flex flex-col items-center justify-center text-center">
          <img
            src="/weblogo1.svg"
            alt="Logo"
            className="w-[150px] sm:w-[180px] md:w-[220px] lg:w-[250px]"
          />
          <h1 className="mt-4 font-bold uppercase tracking-wide text-emerald-400 text-2xl sm:text-3xl md:text-4xl xl:text-[3rem]">
            Logo Questionnaire
          </h1>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-10 md:space-y-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Left Column Inputs */}
            <div className="space-y-6">
              <InputField
                label="Contact Person Name (As Provided Initially)"
                name="contactName"
                value={formData.contactName}
                onChange={handleChange}
                required
              />
              <InputField
                label="Email (As Provided Initially)"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <InputField
                label="Logo Name"
                name="logoName"
                value={formData.logoName}
                onChange={handleChange}
                required
              />
              <InputField
                label="Company Slogan"
                name="companySlogan"
                value={formData.companySlogan}
                onChange={handleChange}
              />
              <InputField
                label="Personal Phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <InputField
                label="Industry"
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                required
              />
            </div>

            {/* Right Column TextAreas */}
            <div className="space-y-6 flex flex-col h-full">
              <div className="flex-1 flex flex-col">
                <label className="mb-3 block text-sm font-semibold uppercase tracking-wide">
                  Describe Your Business
                </label>
                <textarea
                  name="businessDescription"
                  className="input-style flex-1 resize-none min-h-[150px]"
                  value={formData.businessDescription}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="flex-1 flex flex-col">
                <label className="mb-3 block text-sm font-semibold uppercase tracking-wide">
                  What You Want In Your Logo
                </label>
                <textarea
                  name="logoRequirements"
                  className="input-style flex-1 resize-none min-h-[150px]"
                  value={formData.logoRequirements}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            
          </div>

          {/* Competitors Reference */}
          <div>
            <InputField
              label="Competitors Reference"
              name="competitorsReference"
              value={formData.competitorsReference}
              onChange={handleChange}
            />
          </div>

          {/* Logo Styles */}
          <div>
            <h2 className="mb-5 text-lg font-bold uppercase text-emerald-400">
              Choose Logo Type
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {logoStyles.map((style) => (
                <RadioCard
                  key={style.value}
                  name="logoStyle"
                  label={style.label}
                  value={style.value}
                  imgSrc={style.img}
                  checked={logoStyle === style.value}
                  onChange={() => setLogoStyle(style.value)}
                />
              ))}
            </div>
          </div>

          {/* Logo Fonts */}
          <div>
            <h2 className="mb-5 text-lg font-bold uppercase text-emerald-400">
              Choose Logo Fonts
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {fonts.map((f) => {
                const isSelected = selectedFonts.includes(f.label);
                return (
                  <button
                    type="button"
                    key={f.label}
                    onClick={() => toggleFont(f.label)}
                    className={`
                      relative flex items-center justify-center p-4 border rounded-xl transition-all duration-300 min-h-[80px]
                      ${
                        isSelected
                          ? "border-emerald-400 bg-emerald-500/10 scale-[1.02]"
                          : "border-white/10 bg-black/40 hover:border-emerald-400 hover:bg-white/5"
                      }
                    `}
                  >
                    <span style={{ fontFamily: f.font }} className="text-xl">{f.label}</span>
                    {isSelected && (
                      <div className="absolute -top-2 -right-2 bg-emerald-500 rounded-full w-5 h-5 flex items-center justify-center text-black font-bold text-xs">
                        ✓
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Logo Colors */}
          <div>
            <h2 className="mb-5 text-lg font-bold uppercase text-emerald-400">
              Choose Logo Colour
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {colors.map((c) => {
                const isSelected = selectedColors.includes(c.label);
                return (
                  <button
                    type="button"
                    key={c.label}
                    onClick={() => toggleColor(c.label)}
                    className={`
                      relative flex flex-col border rounded-xl overflow-hidden transition-all duration-300
                      ${
                        isSelected
                          ? "border-emerald-400 scale-[1.02] shadow-[0_0_15px_rgba(52,211,153,0.3)]"
                          : "border-white/10 hover:border-emerald-400"
                      }
                    `}
                  >
                    <div 
                      className="h-16 w-full opacity-90"
                      style={{ background: c.bg }} 
                    />
                    <div className="bg-black/80 py-2 w-full text-xs uppercase tracking-wide font-semibold text-center text-white/90">
                      {c.label}
                    </div>
                    {isSelected && (
                      <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md rounded-full w-5 h-5 flex items-center justify-center text-emerald-400 font-bold text-xs">
                        ✓
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-center pt-8">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`
                flex items-center gap-3 rounded-2xl
                bg-emerald-500 px-16 py-4
                text-base font-bold text-black uppercase tracking-wider
                transition-all duration-300
                hover:scale-105 hover:bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.4)]
                ${isSubmitting ? "opacity-50 cursor-not-allowed scale-100 shadow-none" : ""}
              `}
            >
              {isSubmitting ? "Submitting..." : "Submit"}
              {!isSubmitting && <Send size={18} />}
            </button>
          </div>
        </form>
      </div>
    </section>

    {/* Success Modal */}
    {submitStatus === "success" && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity duration-300">
        <div className="relative max-w-md w-full bg-neutral-900/95 border border-emerald-500/30 rounded-3xl p-8 text-center shadow-2xl shadow-emerald-500/10 transform scale-100 transition-all duration-300">
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-emerald-500/10 text-emerald-400 mb-6 border border-emerald-500/20 animate-pulse">
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-wide">Brief Submitted!</h3>
          <p className="text-gray-300 text-sm mb-6 leading-relaxed">
            Thank you for filling out the questionnaire. Your logo details have been sent successfully. We will get in touch with you shortly!
          </p>
          <button
            onClick={resetStatus}
            className="w-full py-3 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold uppercase tracking-wider text-sm transition-all duration-300 hover:scale-[1.02] cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    )}

    {/* Error Modal */}
    {submitStatus === "error" && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity duration-300">
        <div className="relative max-w-md w-full bg-neutral-900/95 border border-red-500/30 rounded-3xl p-8 text-center shadow-2xl shadow-red-500/10 transform scale-100 transition-all duration-300">
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-red-500/10 text-red-400 mb-6 border border-red-500/20">
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-wide">Submission Failed</h3>
          <p className="text-gray-300 text-sm mb-6 leading-relaxed">
            {errorMessage || "Something went wrong while sending your brief. Please try again later."}
          </p>
          <button
            onClick={resetStatus}
            className="w-full py-3 px-6 rounded-xl bg-red-500 hover:bg-red-400 text-white font-bold uppercase tracking-wider text-sm transition-all duration-300 hover:scale-[1.02] cursor-pointer"
          >
            Try Again
          </button>
        </div>
      </div>
    )}
  </>
);
}

/* Reusable Input */
function InputField({
  label,
  value,
  onChange,
  type = "text",
  name,
  required,
}) {
  return (
    <div>
      {label && (
        <label className="mb-3 block text-sm font-semibold uppercase tracking-wide">
          {label}
        </label>
      )}

      <div className="relative">
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          className="input-style text-sm sm:text-base w-full"
        />
      </div>
    </div>
  );
}

/* Reusable Radio Card for Logo Types */
function RadioCard({ label, name, value, checked, onChange, imgSrc }) {
  return (
    <label className={`
      relative cursor-pointer flex flex-col border rounded-xl overflow-hidden transition-all duration-300 bg-black/40
      ${checked ? "border-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.2)] scale-[1.02]" : "border-white/10 hover:border-emerald-400/50"}
    `}>
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="hidden"
      />
      
      {/* Top radio dot */}
      <div className="absolute top-3 right-3 w-4 h-4 rounded-full border-2 border-white/30 flex items-center justify-center">
        {checked && <div className="w-2 h-2 rounded-full bg-emerald-400" />}
      </div>
      
      {imgSrc && (
        <div className="p-6 flex items-center justify-center h-40">
          <img src={imgSrc} alt={label} className="max-w-full max-h-full object-contain" />
        </div>
      )}
      <div className="bg-white/5 border-t border-white/5 p-4 text-center">
        <span className="text-sm font-semibold uppercase tracking-wide">{label}</span>
      </div>
    </label>
  );
}