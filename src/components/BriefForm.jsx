import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Phone,
  User,
  Building2,
  Globe,
  Send,
} from "lucide-react";

const vibes = [
  "Corporate",
  "Fun",
  "Trendy",
  "Friendly",
  "Hi-Tech",
  "Minimal",
  "Dark",
  "Light",
];

const features = [
  "Chat Integration",
  "Custom Dashboard",
  "Database",
  "Hover Effects",
  "Security Encryption",
  "Sign Up / Sign In",
  "Newsletter",
  "Website Content",
  "SSL Certification",
  "Custom Forms",
  "Social Media Feed",
  "SEO Optimization",
  "ADA Compliance",
  "Blogs",
  "3rd Party API",
  "Videos & Animations",
];

export default function BriefForm() {
  const [selectedVibes, setSelectedVibes] = useState([]);
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [pagesCount, setPagesCount] = useState(0);
  const [radioAnswers, setRadioAnswers] = useState({});

  // Form states for two-way binding
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [websiteType, setWebsiteType] = useState("Informative");
  const [businessDescription, setBusinessDescription] = useState("");
  const [industry, setIndustry] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [competitor1, setCompetitor1] = useState("");
  const [competitor2, setCompetitor2] = useState("");
  const [competitor3, setCompetitor3] = useState("");
  const [hasDomain, setHasDomain] = useState("");
  const [domainName, setDomainName] = useState("");
  const [pagesList, setPagesList] = useState("");

  // Submitting status states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState("");

  const toggleVibe = (vibe) => {
    setSelectedVibes((prev) =>
      prev.includes(vibe)
        ? prev.filter((v) => v !== vibe)
        : [...prev, vibe]
    );
  };

  const toggleFeature = (feature) => {
    setSelectedFeatures((prev) =>
      prev.includes(feature)
        ? prev.filter((f) => f !== feature)
        : [...prev, feature]
    );
  };

  const handleRadioChange = (question, value) => {
    setRadioAnswers((prev) => ({ ...prev, [question]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    setErrorMessage("");

    const templateParams = {
      client_name: name,
      client_email: email,
      client_phone: phone,
      business_name: businessName,
      website_type: websiteType,
      business_description: businessDescription,
      business_industry: industry,
      target_audience: targetAudience,
      vibes: selectedVibes.join(", ") || "None selected",
      competitors: [competitor1, competitor2, competitor3].filter(Boolean).join(", ") || "None provided",
      has_domain: hasDomain || "Not specified",
      domain_name: domainName || "None provided",
      pages_count: pagesCount,
      pages_list: pagesList || "None specified",
      has_logo: radioAnswers["Do You Have A Website Logo?"] || "Not specified",
      revamp_logo: radioAnswers["Would You Like Us To Revamp Your Logo?"] || "Not specified",
      need_hosting: radioAnswers["Do You Need A Website Hosting Server?"] || "Not specified",
      responsive_website: radioAnswers["Do You Need Smartphone Responsive Website?"] || "Not specified",
      selected_features: selectedFeatures.join(", ") || "None selected"
    };

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJS credentials are not configured. Please define VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in your .env file.");
      }

      await emailjs.send(serviceId, templateId, templateParams, { publicKey });
      setSubmitStatus("success");
      
      // Reset form on success
      setName("");
      setEmail("");
      setPhone("");
      setBusinessName("");
      setWebsiteType("Informative");
      setBusinessDescription("");
      setIndustry("");
      setTargetAudience("");
      setCompetitor1("");
      setCompetitor2("");
      setCompetitor3("");
      setHasDomain("");
      setDomainName("");
      setPagesCount(0);
      setPagesList("");
      setRadioAnswers({});
      setSelectedVibes([]);
      setSelectedFeatures([]);
    } catch (error) {
      console.error("Failed to send email brief:", error);
      const msg = error?.text || error?.message || "Failed to send email. Please check your credentials and connection.";
      setErrorMessage(typeof msg === 'string' ? msg : JSON.stringify(msg));
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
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
            className="
              w-[150px]
              sm:w-[180px]
              md:w-[220px]
              lg:w-[250px]
            "
          />

          <h1
            className="
              mt-4 font-bold uppercase tracking-wide
              text-emerald-400
              text-2xl
              sm:text-3xl
              md:text-4xl
              xl:text-[3rem]
            "
          >
            Website Questionnaire
          </h1>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-10 md:space-y-12">
          {/* Row 1 */}
          <div
            className="
              grid gap-5
              grid-cols-1
              lg:grid-cols-2
              xl:grid-cols-3
            "
          >
            <InputField
              label="Your Name"
              placeholder="Your Name"
              icon={<User size={18} />}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <InputField
              label="Your Email Address"
              placeholder="Your Email Address"
              icon={<Mail size={18} />}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <InputField
              label="Your Phone No"
              placeholder="Phone No"
              icon={<Phone size={18} />}
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          {/* Row 2 */}
          <div
            className="
              grid gap-5
              grid-cols-1
              lg:grid-cols-2
            "
          >
            <InputField
              label="What Is Your Business Name"
              placeholder="What Is Your Business Name"
              icon={<Building2 size={18} />}
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              required
            />

            <div>
              <label className="mb-3 block text-sm font-semibold uppercase tracking-wide">
                What Is The Type Of Your Website
              </label>

              <select
                className="input-style w-full"
                value={websiteType}
                onChange={(e) => setWebsiteType(e.target.value)}
              >
                <option value="Informative">Informative</option>
                <option value="Ecommerce">Ecommerce</option>
                <option value="Portfolio">Portfolio</option>
                <option value="Booking">Booking</option>
                <option value="Corporate">Corporate</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="mb-3 block text-sm font-semibold uppercase tracking-wide">
              Description Of Your Business?
            </label>

            <textarea
              rows={5}
              placeholder="Describe what your business is over here..."
              className="input-style resize-none"
              value={businessDescription}
              onChange={(e) => setBusinessDescription(e.target.value)}
              required
            />
          </div>

          {/* Industry + Audience */}
          <div
            className="
              grid gap-5
              grid-cols-1
              lg:grid-cols-2
            "
          >
            <InputField
              label="What Is Your Business Industry?"
              placeholder="Mention your business industry"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              required
            />

            <InputField
              label="Who Is Your Target Audience?"
              placeholder="Mention your target audience"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              required
            />
          </div>

          {/* Vibes */}
          <div>
            <h2 className="mb-5 text-lg font-bold uppercase">
              What Type Of Overall Feel You Want?
            </h2>

            <div
              className="
                grid gap-4
                grid-cols-2
                sm:grid-cols-3
                md:grid-cols-4
                xl:grid-cols-8
              "
            >
              {vibes.map((vibe) => (
                <button
                  type="button"
                  key={vibe}
                  onClick={() => toggleVibe(vibe)}
                  className={`
                    rounded-xl border px-4 py-4 text-sm font-semibold transition-all duration-300
                    ${
                      selectedVibes.includes(vibe)
                        ? "border-emerald-400 bg-emerald-500 text-black"
                        : "border-white/10 bg-white/5 hover:border-emerald-400 hover:bg-emerald-500/10"
                    }
                  `}
                >
                  {vibe}
                </button>
              ))}
            </div>
          </div>

          {/* Competitors */}
          <div>
            <h2 className="mb-5 text-lg font-bold">
              Kindly Provide Competitors Or Reference Websites
            </h2>

            <div
              className="
                grid gap-5
                grid-cols-1
                lg:grid-cols-3
              "
            >
              <InputField
                placeholder="mention competitor/ref web"
                value={competitor1}
                onChange={(e) => setCompetitor1(e.target.value)}
              />
              <InputField
                placeholder="mention competitor/ref web"
                value={competitor2}
                onChange={(e) => setCompetitor2(e.target.value)}
              />
              <InputField
                placeholder="mention competitor/ref web"
                value={competitor3}
                onChange={(e) => setCompetitor3(e.target.value)}
              />
            </div>
          </div>

          {/* Domain */}
          <div className="space-y-6">
            <div>
              <label className="mb-3 block text-sm font-semibold uppercase tracking-wide">
                Do You Have A Domain Address?
              </label>

              <div className="flex flex-wrap gap-4 justify-center">
                <RadioCard
                  name="domain"
                  label="Yes"
                  value="Yes"
                  checked={hasDomain === "Yes"}
                  onChange={() => setHasDomain("Yes")}
                />
                <RadioCard
                  name="domain"
                  label="No"
                  value="No"
                  checked={hasDomain === "No"}
                  onChange={() => setHasDomain("No")}
                />
              </div>
            </div>

            <InputField
              placeholder="Enter Your Domain"
              icon={<Globe size={18} />}
              value={domainName}
              onChange={(e) => setDomainName(e.target.value)}
            />
          </div>

          {/* Range Slider */}
          <div>
            <label className="mb-4 block text-sm font-semibold uppercase tracking-wide">
              How Many Number Of Pages You Want
            </label>

            <div className="flex flex-col items-center gap-5 md:flex-row md:items-center">
              <div className="flex h-14 w-20 items-center justify-center rounded-xl bg-white text-lg font-bold text-black">
                {pagesCount}
              </div>

              <div className="flex-1">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={pagesCount}
                  onChange={(event) => setPagesCount(Number(event.target.value))}
                  className="w-full accent-emerald-500"
                />
                <div className="mt-3 grid grid-cols-3 text-xs uppercase tracking-wide text-white/70">
                  <span className="text-left">0</span>
                  <span className="text-center">50</span>
                  <span className="text-right">100</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pages */}
          <div>
            <label className="mb-3 block text-sm font-semibold uppercase tracking-wide">
              What Pages Would You Like In Your Website?
            </label>

            <InputField
              placeholder="Home, About Us, Contact Us"
              value={pagesList}
              onChange={(e) => setPagesList(e.target.value)}
            />
          </div>

          {/* Questions */}
          <div className="space-y-8">
            {[
              "Do You Have A Website Logo?",
              "Would You Like Us To Revamp Your Logo?",
              "Do You Need A Website Hosting Server?",
              "Do You Need Smartphone Responsive Website?",
            ].map((item) => (
              <div
                key={item}
                className="
                  flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03]
                  p-5
                  lg:flex-row lg:items-center lg:justify-between
                "
              >
                <h3 className="text-base font-semibold uppercase">
                  {item}
                </h3>

                <div className="flex gap-4 justify-center lg:justify-end">
                  <RadioCard
                    name={item}
                    label="Yes"
                    value="Yes"
                    checked={radioAnswers[item] === "Yes"}
                    onChange={() => handleRadioChange(item, "Yes")}
                  />
                  <RadioCard
                    name={item}
                    label="No"
                    value="No"
                    checked={radioAnswers[item] === "No"}
                    onChange={() => handleRadioChange(item, "No")}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Features */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-8">
            <h2 className="mb-6 text-lg font-bold uppercase">
              Please Check Mark Your Required Website Features
            </h2>

            <div
              className="
                grid gap-4
                grid-cols-1
                sm:grid-cols-2
                md:grid-cols-3
                xl:grid-cols-4
              "
            >
              {features.map((feature) => (
                <label
                  key={feature}
                  className="
                    flex cursor-pointer items-center gap-3 rounded-xl
                    border border-white/10 bg-black/40 px-4 py-4
                    transition-all duration-300 hover:border-emerald-400
                  "
                >
                  <input
                    type="checkbox"
                    checked={selectedFeatures.includes(feature)}
                    onChange={() => toggleFeature(feature)}
                    className="h-4 w-4 accent-emerald-500"
                  />

                  <span className="text-sm font-medium">
                    {feature}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-center pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`
                flex items-center gap-3 rounded-2xl
                bg-emerald-500 px-10 py-4
                text-base font-bold text-black
                transition-all duration-300
                hover:scale-105 hover:bg-emerald-400
                ${isSubmitting ? "opacity-50 cursor-not-allowed scale-100" : ""}
              `}
            >
              {isSubmitting ? "Submitting..." : "Submit Your Brief"}
              <Send size={18} className={isSubmitting ? "animate-spin" : ""} />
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
            Thank you for filling out the questionnaire. Your website details have been sent successfully. We will get in touch with you shortly!
          </p>
          <button
            onClick={() => setSubmitStatus(null)}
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
            onClick={() => setSubmitStatus(null)}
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
  placeholder,
  icon,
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
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400">
            {icon}
          </div>
        )}

        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className={`input-style ${icon ? "pl-12" : ""} text-sm sm:text-base`}
        />
      </div>
    </div>
  );
}

/* Reusable Radio */
function RadioCard({ label, name, value, checked, onChange }) {
  return (
    <label className={`radio-card ${checked ? "radio-card-checked" : ""}`}>
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
      />
      <span className="radio-card-label">{label}</span>
    </label>
  );
}