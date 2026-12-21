import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CalendarCheck, CheckCircle2, Clock, PhoneCall } from 'lucide-react';
import { DEPARTMENTS, SITE } from '../data/hospitalData.js';

gsap.registerPlugin(ScrollTrigger);

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  department: DEPARTMENTS[0],
  preferredDate: '',
  notes: '',
};

export function AppointmentSection() {
  const sectionRef = useRef(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.appt__panel', {
        y: 40,
        opacity: 0,
        duration: 0.95,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.phone.trim()) next.phone = 'Please provide a contact number.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.preferredDate) next.preferredDate = 'Please select a preferred date.';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="appointment" ref={sectionRef} className="section-surface appt">
      <div className="container">
        <div className="appt__shell">
          <div className="appt__panel appt__info">
            <span className="eyebrow eyebrow--light">07 / Appointment Booking</span>
            <h2 className="display-heading appt__title">
              Schedule a <span className="serif-accent">consultation</span>
            </h2>
            <p className="lead-text lead-text--light">
              Submit your preferred department and date below. Once integrated with your
              hospital scheduling desk, this form routes enquiries directly to patient
              coordination.
            </p>

            <div className="appt__highlights">
              <div className="appt__highlight">
                <span className="appt__highlight-icon">
                  <CalendarCheck size={18} />
                </span>
                <div>
                  <strong>Structured Enquiries</strong>
                  <span>Select your cardiology service and preferred consultation window.</span>
                </div>
              </div>

              <div className="appt__highlight">
                <span className="appt__highlight-icon">
                  <Clock size={18} />
                </span>
                <div>
                  <strong>Consultation Hours</strong>
                  <span>{SITE.contact.hours}</span>
                </div>
              </div>

              <div className="appt__highlight">
                <span className="appt__highlight-icon">
                  <PhoneCall size={18} />
                </span>
                <div>
                  <strong>Direct Desk (Placeholder)</strong>
                  <span>{SITE.contact.phone}</span>
                </div>
              </div>
            </div>

            <p className="appt__disclaimer">
              Medical notice: This enquiry form is for scheduled consultations only. For urgent
              chest pain or medical emergencies, seek immediate emergency medical services.
            </p>
          </div>

          <div className="appt__panel appt__form-wrap">
            {submitted ? (
              <div className="appt__success" role="status" aria-live="polite">
                <span className="appt__success-icon">
                  <CheckCircle2 size={36} />
                </span>
                <h3>Enquiry Recorded (Demo Preview)</h3>
                <p>
                  Thank you, <strong>{form.fullName}</strong>. Your request for{' '}
                  <strong>{form.department}</strong> on <strong>{form.preferredDate}</strong>{' '}
                  passed form validation. Connect this form to your booking API to deliver live
                  confirmations.
                </p>
                <button type="button" className="btn btn--navy" onClick={handleReset}>
                  <span>Submit Another Enquiry</span>
                </button>
              </div>
            ) : (
              <form className="appt__form" onSubmit={handleSubmit} noValidate>
                <div className="appt__row">
                  <label className="field">
                    <span>Full Name *</span>
                    <input
                      type="text"
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.fullName)}
                    />
                    {errors.fullName && <small className="field__error">{errors.fullName}</small>}
                  </label>

                  <label className="field">
                    <span>Phone Number *</span>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+00 0000 000 000"
                      autoComplete="tel"
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone && <small className="field__error">{errors.phone}</small>}
                  </label>
                </div>

                <div className="appt__row">
                  <label className="field">
                    <span>Email Address *</span>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <small className="field__error">{errors.email}</small>}
                  </label>

                  <label className="field">
                    <span>Preferred Date *</span>
                    <input
                      type="date"
                      name="preferredDate"
                      value={form.preferredDate}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.preferredDate)}
                    />
                    {errors.preferredDate && (
                      <small className="field__error">{errors.preferredDate}</small>
                    )}
                  </label>
                </div>

                <label className="field">
                  <span>Department / Service</span>
                  <select name="department" value={form.department} onChange={handleChange}>
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="field">
                  <span>Additional Notes (Optional)</span>
                  <textarea
                    name="notes"
                    rows={4}
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Share preferred time window or general enquiry notes (avoid sensitive medical records in web forms)."
                  />
                </label>

                <button type="submit" className="btn btn--crimson appt__submit">
                  <span>Request Appointment</span>
                  <ArrowUpRight size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
