import { useState, useEffect } from "react";
import { X, Clock, Award, CheckCircle2, BookOpen, Layers, Send, User, Mail, Phone, Building } from "lucide-react";
import Honeypot from "../common/Honeypot";
import { submitForm, isValidEmail, isValidPhone, SUBMIT_ERROR_MESSAGE } from "../../utils/formSubmit";
import "./CourseDetailModal.css";

export default function CourseDetailModal({ course, isOpen, onClose }) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    institution: "",
    role: "Student",
  });
  const [submitVia, setSubmitVia] = useState("endpoint");
  const [submitError, setSubmitError] = useState("");
  const [honeypot, setHoneypot] = useState("");

  // A new course starts with a fresh enquiry form (the modal stays mounted between courses)
  useEffect(() => {
    setFormSubmitted(false);
    setSubmitError("");
  }, [course?.id]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !course) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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
        type: "course_enquiry",
        subject: `Course Enquiry – ${course.title}`,
        honeypot,
        fields: {
          "Course": course.title,
          "Name": formData.fullName,
          "Email": formData.email,
          "Phone": formData.phone,
          "College / Organization": formData.institution,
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
    <div className="course-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={course.title}>
      <div className="course-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="course-modal-header">
          <div className="modal-header-meta">
            <span className="modal-category-badge">{course.categoryLabel}</span>
            <span className="modal-duration-badge">
              <Clock size={13} /> {course.duration}
            </span>
          </div>
          <button
            type="button"
            className="course-modal-close"
            onClick={onClose}
            aria-label="Close course details"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="course-modal-body">
          <div className="course-modal-title-row">
            <h2 className="course-modal-title">{course.title}</h2>
            <div className="course-cert-badge">
              <Award size={15} className="text-green" />
              <span>{course.certification}</span>
            </div>
          </div>

          <p className="course-modal-overview">{course.overview || course.description}</p>

          {/* Key Details Grid */}
          <div className="course-detail-sections-grid">
            {/* Left Column: What you'll learn & Outcomes */}
            <div className="detail-col-main">
              {course.whatYouWillLearn && (
                <div className="detail-block">
                  <h4 className="detail-block-title">
                    <BookOpen size={17} className="text-navy" /> What You'll Learn
                  </h4>
                  <ul className="detail-checklist">
                    {course.whatYouWillLearn.map((item, idx) => (
                      <li key={idx} className="checklist-item">
                        <CheckCircle2 size={16} className="check-icon text-green" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {course.learningOutcomes && (
                <div className="detail-block">
                  <h4 className="detail-block-title">
                    <Layers size={17} className="text-navy" /> Learning Outcomes
                  </h4>
                  <ul className="detail-checklist">
                    {course.learningOutcomes.map((outcome, idx) => (
                      <li key={idx} className="checklist-item">
                        <CheckCircle2 size={16} className="check-icon text-green" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {course.skills && (
                <div className="detail-block">
                  <h4 className="detail-block-title">Skills & Technologies Covered</h4>
                  <div className="modal-skills-cloud">
                    {course.skills.map((skill, idx) => (
                      <span key={idx} className="modal-skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Inquire / Enrollment Form */}
            <div className="detail-col-sidebar">
              <div className="modal-inquiry-box">
                <h4 className="inquiry-box-title">Request Syllabus & Enrollment</h4>
                <p className="inquiry-box-sub">
                  Connect with InGage academic counselors for course scheduling, institution licensing, and student voucher details.
                </p>

                {formSubmitted ? (
                  <div className="modal-inquiry-success">
                    <CheckCircle2 size={36} className="text-green" />
                    <h5>{submitVia === "email" ? "Almost done!" : "Inquiry Received!"}</h5>
                    {submitVia === "email" ? (
                      <p>
                        Your email app has opened with your enquiry for <strong>{course.title}</strong>. Press <strong>Send</strong> there to reach our academic team.
                      </p>
                    ) : (
                      <p>
                        Thank you for your interest in <strong>{course.title}</strong>. Our academic team will email syllabus details to <strong>{formData.email}</strong> shortly.
                      </p>
                    )}
                    <button
                      type="button"
                      className="btn btn-navy"
                      onClick={onClose}
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form className="modal-inquiry-form" onSubmit={handleSubmit}>
                    <Honeypot value={honeypot} onChange={setHoneypot} />
                    <div className="form-group">
                      <label htmlFor="modal-name">Full Name *</label>
                      <div className="input-wrap">
                        <User size={15} className="input-icon" />
                        <input
                          id="modal-name"
                          name="fullName"
                          type="text"
                          required
                          placeholder="e.g. Rahul Sharma"
                          maxLength={120}
                          autoComplete="name"
                          value={formData.fullName}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="modal-email">Email Address *</label>
                      <div className="input-wrap">
                        <Mail size={15} className="input-icon" />
                        <input
                          id="modal-email"
                          name="email"
                          type="email"
                          required
                          placeholder="rahul@example.edu"
                          maxLength={254}
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="modal-phone">Phone Number *</label>
                      <div className="input-wrap">
                        <Phone size={15} className="input-icon" />
                        <input
                          id="modal-phone"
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

                    <div className="form-group">
                      <label htmlFor="modal-inst">College / Organization *</label>
                      <div className="input-wrap">
                        <Building size={15} className="input-icon" />
                        <input
                          id="modal-inst"
                          name="institution"
                          type="text"
                          required
                          placeholder="Institution Name"
                          maxLength={200}
                          autoComplete="organization"
                          value={formData.institution}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    {submitError && (
                      <p role="alert" style={{ color: "#b91c1c", fontSize: 13, fontWeight: 600, margin: "4px 0 10px" }}>
                        {submitError}
                      </p>
                    )}
                    <button type="submit" className="btn btn-primary modal-submit-btn" disabled={isSubmitting}>
                      <span>{isSubmitting ? "Submitting..." : "Request Track Syllabus"}</span>
                      <Send size={15} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
