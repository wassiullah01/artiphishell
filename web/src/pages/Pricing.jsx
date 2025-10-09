import React, { useId, useState } from "react";
import "../styles/pricing.css";

/* ====== MUI Joy (for the success modal) ====== */
import Modal from "@mui/joy/Modal";
import ModalDialog from "@mui/joy/ModalDialog";
import DialogTitle from "@mui/joy/DialogTitle";
import DialogContent from "@mui/joy/DialogContent";
import DialogActions from "@mui/joy/DialogActions";
import Button from "@mui/joy/Button";

/* Simple accordion item */
function FAQItem({ q, a, defaultOpen = false }) {
    const [open, setOpen] = useState(defaultOpen);
    const id = useId();
    return (
        <div className={`faq-item ${open ? "open" : ""}`}>
            <button
                className="faq-q"
                aria-expanded={open}
                aria-controls={`faq-${id}`}
                onClick={() => setOpen((v) => !v)}
            >
                <span>{q}</span>
                <svg className="chev" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
                </svg>
            </button>
            <div id={`faq-${id}`} className="faq-a" role="region">
                {a}
            </div>
        </div>
    );
}

function QuoteForm() {
    const [values, setValues] = useState({
        email: "",
        first: "",
        last: "",
        company_name: "",
        software_type: "",  
        message: "",
        subscribe: false,
    });
    const [errors, setErrors] = useState({});
    const [openModal, setOpenModal] = useState(false);

    const cbId = useId();

    const onChange = (e) => {
        const { name, value, type, checked } = e.target;
        setValues((v) => ({ ...v, [name]: type === "checkbox" ? checked : value }));

        // live clear error on typing
        if (errors[name]) {
            setErrors((prev) => {
                const next = { ...prev };
                delete next[name];
                return next;
            });
        }
    };

    const validate = () => {
        const nextErrors = {};
        if (!values.email.trim()) nextErrors.email = "This field is required";
        else {
            // very light email check
            const re = /\S+@\S+\.\S+/;
            if (!re.test(values.email)) nextErrors.email = "Enter a valid email";
        }
        if (!values.first.trim()) nextErrors.first = "This field is required";
        if (!values.last.trim()) nextErrors.last = "This field is required";
        if (!values.company_name.trim()) nextErrors.company_name = "This field is required";
        if (!values.software_type.trim()) nextErrors.software_type = "This field is required";
        return nextErrors;
    };

    const onSubmit = (e) => {
        e.preventDefault();
        const nextErrors = validate();
        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            // focus the first errored input
            const firstKey = Object.keys(nextErrors)[0];
            const el = document.querySelector(`[name="${firstKey}"]`);
            if (el) el.focus({ preventScroll: false });
            return;
        }

        // (You can POST values here to your backend)
        // console.log("Pricing request:", values);

        // Show success modal
        setOpenModal(true);
    };

    return (
        <>
            <form className="quote-card" onSubmit={onSubmit} noValidate>
                <h3 className="quote-title">Get started today</h3>
                <p className="quote-sub">Fill out the form below and we’ll send you a custom quote</p>

                <label className={`field ${errors.email ? "error" : ""}`}>
                    <span>Work Email*</span>
                    <input
                        required
                        type="email"
                        name="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={onChange}
                        placeholder="you@company.com"
                    />
                    {errors.email && <small className="error-text">{errors.email}</small>}
                </label>

                <div className="grid-2">
                    <label className={`field ${errors.first ? "error" : ""}`}>
                        <span>First Name*</span>
                        <input required name="first" value={values.first} onChange={onChange} placeholder="Ada" />
                        {errors.first && <small className="error-text">{errors.first}</small>}
                    </label>
                    <label className={`field ${errors.last ? "error" : ""}`}>
                        <span>Last Name*</span>
                        <input required name="last" value={values.last} onChange={onChange} placeholder="Lovelace" />
                        {errors.last && <small className="error-text">{errors.last}</small>}
                    </label>
                </div>

                <label className={`field ${errors.company_name ? "error" : ""}`}>
                    <span>Company Name*</span>
                    <input
                        type="text"
                        name="company_name"
                        value={values.company_name}
                        onChange={onChange}
                        placeholder="Enter your company name"
                        required
                    />
                    {errors.company_name && <small className="error-text">{errors.company_name}</small>}
                </label>

                <label className={`field ${errors.software_type ? "error" : ""}`}>
                    <span>Software Type*</span>
                    <input
                        type="text"
                        name="software_type"
                        value={values.software_type}
                        onChange={onChange}
                        placeholder="What kind of software do you need tested?"
                        required
                    />
                    {errors.software_type && <small className="error-text">{errors.software_type}</small>}
                </label>

                <label className="field">
                    <span>Additional Comments</span>
                    <textarea
                        className="input"
                        name="message"
                        value={values.message}
                        onChange={onChange}
                        placeholder="Write a message for us..."
                        rows={4}
                        style={{ resize: "vertical" }}
                    />
                </label>

                <div className="check fancy" style={{ margin: "17px 6px" }}>
                    <div className="checkbox-wrapper-19">
                        <input
                            id={cbId}
                            type="checkbox"
                            name="subscribe"
                            checked={values.subscribe}
                            onChange={onChange}
                        />
                        <label htmlFor={cbId} className="check-box" />
                    </div>
                    <label htmlFor={cbId} className="check-label">Subscribe me to Artiphishell updates</label>
                </div>

                <button className="btn btn-primary w-full" type="submit">Get pricing</button>

                <p className="privacy">We care about your privacy. Read our <a href="/privacy">Privacy Policy</a>.</p>
            </form>

            {/* ===== Success Modal ===== */}
            <Modal open={openModal} onClose={() => setOpenModal(false)}>
                <ModalDialog
                    sx={{
                        maxWidth: 520,
                        bgcolor: "rgba(16,20,40,0.96)",
                        borderRadius: "16px",
                        border: "1px solid rgba(100,220,255,.18)",
                        boxShadow: "0 30px 60px rgba(0,0,0,.45), 0 0 20px rgba(100,220,255,.10)",
                        backdropFilter: "blur(10px)",
                        color: "#eaf0ff",
                    }}
                >
                    <DialogTitle sx={{ fontWeight: 800, letterSpacing: "-.2px", justifyContent: "center", marginBottom: "10px" }}>
                        Request received 🎉
                    </DialogTitle>
                    <DialogContent sx={{ color: "#aeb8d4", textAlign: "center", fontSize: "15px" }}>
                        Thanks for reaching out! We’ve received your details and our team will contact you shortly
                        with a custom quote tailored to your requirements
                    </DialogContent>
                    <DialogActions sx={{ gap: 1.2 }}>
                        <Button
                            onClick={() => setOpenModal(false)}
                            variant="solid"
                            sx={{
                                fontWeight: 700,
                                background:
                                    "linear-gradient(90deg, var(--accent-1,#00ffe7), var(--accent-2,#6c63ff))",
                                color: "#0f1324",
                            }}
                        >
                            OK
                        </Button>
                    </DialogActions>
                </ModalDialog>
            </Modal>
        </>
    );
}

export default function Pricing() {
    return (
        <main className="pricing">
            {/* HERO */}
            <section className="pricing-hero compact">
                <div className="container hero-inner">
                    <p className="eyebrow">Plans and Pricing</p>
                    <h1 className="hero-title">Artiphishell AI-Driven Security Platform</h1>
                    <p className="hero-sub">
                        Scale secure development with autonomous vulnerability triage, real-time patch validation,
                        and continuous AI-assisted protection for modern engineering teams.
                    </p>
                </div>
            </section>

            {/* Animated background layer under split */}
            <div className="pricing-bg" aria-hidden="true">
                <div className="flow a" />
                <div className="flow b" />
                <svg className="tech-lines" viewBox="0 0 1600 800" preserveAspectRatio="none">
                    <g opacity="0.30" fill="none" strokeLinecap="round">
                        <path className="line"
                            d="M0,160 C280,90 560,90 840,160 S1400,230 1600,160"
                            stroke="url(#grad)" strokeWidth="2" />
                        <path className="line delay1"
                            d="M0,260 C280,190 560,190 840,260 S1400,330 1600,260"
                            stroke="url(#grad)" strokeWidth="2" />
                        <path className="line delay2"
                            d="M0,360 C280,290 560,290 840,360 S1400,430 1600,360"
                            stroke="url(#grad)" strokeWidth="2" />
                        <defs>
                            <linearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="rgba(140,170,255,.15)" />
                                <stop offset="100%" stopColor="rgba(100,240,255,.18)" />
                            </linearGradient>
                        </defs>
                    </g>
                </svg>
                <div className="grid-overlay" />
            </div>

            {/* QUOTE + FAQ SPLIT */}
            <section className="pricing-quote improved">
                <div className="container split">
                    <div className="left">
                        <h2 className="quote-head">Get a custom quote</h2>
                        <p className="lede">
                            We align pricing to your value. Your active developers form the base, with add-ons like 
                            <span className="accent"> verified PoCs</span>, <span className="accent">AI-generated patches</span>, and <span className="accent">runtime
                                protection</span>. Share a quick overview of your stack, and we’ll design a precise plan that integrates seamlessly into your CI/CD pipeline
                        </p>

                        <div className="faqs">
                            <FAQItem
                                q="How is Artiphishell licensed?"
                                a={
                                    <p>
                                        Artiphishell is offered as an <span style={{color: "white"}}>annual subscription</span> based on the number of <span style={{color: "white"}}>active developers</span>. Add-ons include automated patching, SBOM/CVE validation, and premium support, available for <span style={{color: "white"}}>cloud, private-cloud,</span> or <span style={{color: "white"}}>on-prem</span> deployments.
                                    </p>
                                }
                            />
                            <FAQItem
                                q="How does Artiphishell find and fix vulnerabilities?"
                                a={
                                    <p>
                                        Our <span style={{color: "white"}}>Cyber Reasoning System (CRS)</span> uses advanced AI-driven analysis to detect real vulnerabilities, reproduce them with <span style={{color: "white"}}>verified PoCs</span>, and automatically generate safe, validated patches — all traceable with detailed logs.
                                    </p>
                                }
                            />
                            <FAQItem
                                q="Which tools and workflows does it integrate with?"
                                a={
                                    <p>
                                        Artiphishell connects with tools like <span style={{color: "white"}}>Snyk, Checkmarx, Semgrep, GitHub Actions, GitLab CI,</span> and <span style={{color: "white"}}>Jenkins</span>, and syncs directly to <span style={{color: "white"}}>Jira</span> or <span style={{color: "white"}}>Azure Boards</span> for streamlined triage and tracking.
                                    </p>
                                }
                            />
                            <FAQItem
                                q="Does my source code stay secure?"
                                a={
                                    <p>
                                        Yes. For <span style={{color: "white"}}>on-prem</span> and <span style={{color: "white"}}>private-cloud</span> options, your source code <span style={{color: "white"}}>never leaves your environment</span>. We use encryption, allowlists, and access control to ensure full data protection.
                                    </p>
                                }
                            />
                            <FAQItem
                                q="What kind of support can I expect?"
                                a={
                                    <p>
                                        Standard support comes with all plans. <span style={{color: "white"}}>Premium tiers</span> include faster response SLAs, dedicated security engineers, and integration support to tailor Artiphishell to your environment.
                                    </p>
                                }
                            />
                        </div>
                    </div>

                    <div className="right">
                        <QuoteForm />
                    </div>
                </div>
            </section>
        </main>
    );
}
