import { useState, useEffect } from "react";
import { CheckCircle2, ArrowRight, Mail, Send, X, User, GraduationCap, Phone, Upload } from "lucide-react";
import Honeypot from "../common/Honeypot";
import { internshipDomains } from "../../data/internshipData";
import {
  submitForm,
  validateUpload,
  isValidEmail,
  isValidPhone,
  SUBMIT_ERROR_MESSAGE,
} from "../../utils/formSubmit";
import "./InternshipCTA.css";

// Track options mirror the domain cards so "Apply" on a card preselects the right one
const TRACK_OPTIONS = internshipDomains.map((d) => d.title);

export default function InternshipCTA({ selectedTrack, onClearSelectedTrack }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    institution: "",
    degreeBranch: "",
    yearOfStudy: "Final Year",
    domain: selectedTrack ? (selectedTrack.title || selectedTrack.name) : TRACK_OPTIONS[0],
    note: "",
    resumeFile: null,
  });
  const [submitVia, setSubmitVia] = useState("endpoint");
  const [submitError, setSubmitError] = useState("");
  const [honeypot, setHoneypot] = useState("");

  useEffect(() => {
    if (selectedTrack) {
      setIsModalOpen(true);
      setFormData((prev) => ({
        ...prev,
        domain: selectedTrack.title || selectedTrack.name || prev.domain,
      }));
    }
  }, [selectedTrack]);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFormSubmitted(false);
    setSubmitError("");
    if (onClearSelectedTrack) onClearSelectedTrack();
  };

  // Escape closes the dialog; background page doesn't scroll while it is open
  useEffect(() => {
    if (!isModalOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") handleCloseModal();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isModalOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const fileError = validateUpload(file);
    setSubmitError(fileError);
    if (fileError) {
      e.target.value = "";
      setFormData((prev) => ({ ...prev, resumeFile: null }));
      return;
    }
    setFormData((prev) => ({ ...prev, resumeFile: file }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError("");
    if (!isValidEmail(formData.email)) return setSubmitError("Please enter a valid email address.");
    if (!isValidPhone(formData.phone)) return setSubmitError("Please enter a valid phone number.");
    setIsSubmitting(true);
    try {
      const { via } = await submitForm({
        type: "internship",
        subject: `Internship Application – ${formData.domain} – ${formData.fullName}`,
        honeypot,
        file: formData.resumeFile,
        fields: {
          "Track": formData.domain,
          "Name": formData.fullName,
          "Email": formData.email,
          "Phone": formData.phone,
          "College / University": formData.institution,
          "Degree & branch": formData.degreeBranch,
          "Year of study": formData.yearOfStudy,
          "Statement of interest": formData.note,
        },
      });
      setSubmitVia(via);
      setFormSubmitted(true);
    } catch {
      setSubmitError(SUBMIT_ERROR_MESSAGE);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="intern-cta-section" id="apply">
      <div className="container">
        <div className="intern-cta-card">
          <div className="cta-glow-1" aria-hidden="true" />
          <div className="cta-glow-2" aria-hidden="true" />

          <div className="intern-cta-content">
            <span className="intern-cta-badge">
              ADMISSIONS OPEN
            </span>

            <h2 className="intern-cta-title">
              READY TO START?
            </h2>

            <p className="intern-cta-desc">
              Bring your curiosity, build practical skills and explore what's possible with emerging technology. Join an immersive engineering cohort at InGage.
            </p>

            <div className="intern-cta-actions">
              <button
                type="button"
                className="btn btn-primary intern-cta-btn-main"
                onClick={handleOpenModal}
              >
                APPLY FOR AN INTERNSHIP <ArrowRight size={16} />
              </button>

              <a
                href="mailto:info@ingageedutech.com?subject=Internship%20Inquiry%20-%20InGage%20EduTech"
                className="btn intern-cta-btn-glass"
              >
                <Mail size={16} /> TALK TO INGAGE
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Application Modal */}
      {isModalOpen && (
        <div className="intern-modal-backdrop" onClick={handleCloseModal} role="dialog" aria-modal="true" aria-label="Internship application">
          <div className="intern-modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="intern-modal-header">
              <div>
                <span className="modal-eyebrow">INGAGE INTERNSHIP APPLICATION</span>
                <h3 className="modal-title">Begin Your Immersion Track</h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={handleCloseModal}
                aria-label="Close application form"
              >
                <X size={20} />
              </button>
            </div>

            <div className="intern-modal-body">
              {formSubmitted ? (
                <div className="modal-success-state">
                  <div className="modal-success-icon-wrap">
                    <CheckCircle2 size={36} className="text-green" />
                  </div>
                  <h4 className="modal-success-title">{submitVia === "email" ? "Almost Done!" : "Application Received!"}</h4>
                  {submitVia === "email" ? (
                    <p className="modal-success-desc">
                      Your email app has opened with your internship application. Attach your resume and press <strong>Send</strong> to complete it.
                    </p>
                  ) : (
                    <p className="modal-success-desc">
                      Thank you for applying for the InGage Internship. Our academic enablement coordinators will review your technical background and reach out to <strong>{formData.email}</strong> shortly.
                    </p>
                  )}
                  <button
                    type="button"
                    className="btn btn-navy"
                    onClick={handleCloseModal}
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                <form className="intern-app-form" onSubmit={handleSubmit}>
                  <Honeypot value={honeypot} onChange={setHoneypot} />
                  <div className="intern-form-grid">
                    <div className="form-field">
                      <label htmlFor="form-fullName">Full Name *</label>
                      <div className="input-icon-wrap">
                        <User size={16} className="field-icon" />
                        <input
                          id="form-fullName"
                          name="fullName"
                          type="text"
                          required
                          placeholder="e.g. Kavitha Raman"
                          maxLength={120}
                          autoComplete="name"
                          value={formData.fullName}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label htmlFor="form-email">Email Address *</label>
                      <div className="input-icon-wrap">
                        <Mail size={16} className="field-icon" />
                        <input
                          id="form-email"
                          name="email"
                          type="email"
                          required
                          placeholder="kavitha@example.edu"
                          maxLength={254}
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label htmlFor="form-phone">Contact Phone *</label>
                      <div className="input-icon-wrap">
                        <Phone size={16} className="field-icon" />
                        <input
                          id="form-phone"
                          name="phone"
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          maxLength={20}
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label htmlFor="form-institution">College / University *</label>
                      <div className="input-icon-wrap">
                        <GraduationCap size={16} className="field-icon" />
                        <input
                          id="form-institution"
                          name="institution"
                          type="text"
                          required
                          placeholder="e.g. Anna University / Premier Tech Institute"
                          maxLength={200}
                          value={formData.institution}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label htmlFor="form-degreeBranch">Degree & Branch *</label>
                      <input
                        id="form-degreeBranch"
                        name="degreeBranch"
                        type="text"
                        required
                        placeholder="e.g. B.E. Computer Science / ECE / Mechatronics"
                        maxLength={200}
                        value={formData.degreeBranch}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="form-domain">Track of Interest *</label>
                      <select
                        id="form-domain"
                        name="domain"
                        value={formData.domain}
                        onChange={handleChange}
                      >
                        {TRACK_OPTIONS.map((track) => (
                          <option key={track} value={track}>
                            {track}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field full-width">
                      <label htmlFor="intern-resume">Attach Resume / Academic Profile (PDF, DOCX up to 10MB)</label>
                      <div className="input-icon-wrap" style={{ padding: "8px 12px", background: "#f8fafc", border: "1px dashed #cbd5e1", borderRadius: "8px" }}>
                        <Upload size={16} className="field-icon" style={{ color: "#15428F" }} />
                        <input
                          id="intern-resume"
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileChange}
                          style={{ fontSize: "13px", cursor: "pointer", width: "100%" }}
                        />
                      </div>
                      {formData.resumeFile && (
                        <span style={{ fontSize: "12px", color: "#059669", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "4px", marginTop: "4px" }}>
                          <CheckCircle2 size={13} /> Selected: {formData.resumeFile.name} ({(formData.resumeFile.size / 1024).toFixed(1)} KB)
                        </span>
                      )}
                    </div>

                    <div className="form-field full-width">
                      <label htmlFor="form-note">Brief Statement of Technical Interest</label>
                      <textarea
                        id="form-note"
                        name="note"
                        rows="3"
                        placeholder="Share a brief overview of your technical interests, past projects or tools you have worked with..."
                        maxLength={2000}
                        value={formData.note}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {submitError && (
                    <p role="alert" style={{ color: "#b91c1c", fontSize: 13, fontWeight: 600, margin: "4px 0 10px" }}>
                      {submitError}
                    </p>
                  )}

                  <div className="form-actions">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={handleCloseModal}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                      {isSubmitting ? "Submitting Application..." : "Submit Internship Application"} <Send size={15} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
