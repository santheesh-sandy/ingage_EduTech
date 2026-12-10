import { useState, useEffect } from "react";
import { X, CheckCircle2 } from "lucide-react";
import Honeypot from "../common/Honeypot";
import { submitForm, isValidEmail, isValidPhone, SUBMIT_ERROR_MESSAGE } from "../../utils/formSubmit";
import "./CourseInquiryModal.css";

export default function CourseInquiryModal({ course, isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    institution: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitVia, setSubmitVia] = useState("endpoint");
  const [submitError, setSubmitError] = useState("");
  const [honeypot, setHoneypot] = useState("");

  // Fresh form for each course; Escape closes; background page doesn't scroll
  useEffect(() => {
    setSubmitted(false);
    setSubmitError("");
  }, [course?.title]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !course) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError("");
    if (!isValidEmail(formData.email)) return setSubmitError("Please enter a valid email address.");
    if (!isValidPhone(formData.phone)) return setSubmitError("Please enter a valid phone number.");
    setIsSubmitting(true);
    try {
      const { via } = await submitForm({
        type: "course_enquiry",
        subject: `Course Enquiry – ${course.title}`,
        honeypot,
        fields: {
          "Course": course.title,
          "Name": formData.name,
          "Email": formData.email,
          "Phone": formData.phone,
          "Institution": formData.institution,
        },
      });
      setSubmitVia(via);
      setSubmitted(true);
    } catch {
      setSubmitError(SUBMIT_ERROR_MESSAGE);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="course-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={course.title}>
      <div className="course-modal-dialog" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="course-modal-close-btn"
          onClick={onClose}
          aria-label="Close inquiry modal"
        >
          <X size={18} />
        </button>

        <div className="course-modal-header">
          <div className="modal-tag-row">
            <span className="modal-category-tag">{course.tag}</span>
            <span className="modal-duration-tag">{course.duration}</span>
          </div>
          <h2 className="modal-course-title">{course.title}</h2>
          <div className="modal-cert-badge">
            <CheckCircle2 size={15} className="cert-check-icon text-brand-green" />
            <span>{course.certification} Included</span>
          </div>
        </div>

        <div className="course-modal-body">
          <div className="modal-labs-box">
            <strong>Hands-on Labs Curriculum:</strong>
            <p>{course.projects}</p>
          </div>

          {submitted ? (
            <div className="modal-success-state">
              <div className="success-icon-ring"><CheckCircle2 size={32} color="#15428F" /></div>
              <h3>{submitVia === "email" ? "Almost Done!" : "Inquiry Sent Successfully!"}</h3>
              {submitVia === "email" ? (
                <p>
                  Your email app has opened with your enquiry for <strong>{course.title}</strong>. Press <strong>Send</strong> there to reach our academic team.
                </p>
              ) : (
                <p>
                  Thank you for your interest in <strong>{course.title}</strong>. Our academic team will get back to you at <strong>{formData.email}</strong> shortly.
                </p>
              )}
              <button
                type="button"
                className="btn btn-navy"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                style={{ marginTop: "16px", minWidth: "140px" }}
              >
                Close
              </button>
            </div>
          ) : (
            <form className="modal-inquiry-form" onSubmit={handleSubmit}>
              <Honeypot value={honeypot} onChange={setHoneypot} />
              <div className="form-row-grid">
                <div className="form-field">
                  <label htmlFor="modal-name">Full Name *</label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    maxLength={120}
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="modal-email">Work / Academic Email *</label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    placeholder="name@institution.edu"
                    maxLength={254}
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-row-grid">
                <div className="form-field">
                  <label htmlFor="modal-phone">Phone Number *</label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    maxLength={20}
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="modal-inst">College / Institution</label>
                  <input
                    id="modal-inst"
                    type="text"
                    placeholder="e.g. Anna University"
                    maxLength={200}
                    autoComplete="organization"
                    value={formData.institution}
                    onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                  />
                </div>
              </div>

              {submitError && (
                <p role="alert" style={{ color: "#b91c1c", fontSize: 13, fontWeight: 600, margin: "4px 0 10px" }}>
                  {submitError}
                </p>
              )}
              <button type="submit" className="btn btn-navy modal-submit-btn" disabled={isSubmitting}>
                {isSubmitting ? "Sending Inquiry..." : "Submit Track Inquiry →"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
