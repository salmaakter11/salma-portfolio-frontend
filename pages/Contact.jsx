"use client";

import { useEffect, useState } from "react";

const Contact = () => {
    const [contactInfo, setContactInfo] = useState(null);
    const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
    const [status, setStatus] = useState("");

    useEffect(() => {
        async function fetchContactInfo() {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contact-info`, { cache: "no-store" });
                if (!res.ok) return;
                const json = await res.json();
                setContactInfo(json.data);
            } catch (error) {
                console.error("Contact Info fetch করতে সমস্যা হয়েছে:", error);
            }
        }
        fetchContactInfo();
    }, []);

    function handleChange(e) {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setStatus("sending");

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contact`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!res.ok) throw new Error("Failed");

            setStatus("success");
            setFormData({ name: "", email: "", subject: "", message: "" });
        } catch (error) {
            console.error("Message পাঠাতে সমস্যা হয়েছে:", error);
            setStatus("error");
        }
    }

    return (
        <>
            {/* contactus */}
            <section
                id="contactus"
                data-scroll-index={4}
                className="section contactus-section gray-bg-1"
            >
                <div className="container">
                    <div className="row gy-5">
                        <div className="col-lg-5 d-flex">
                            <div className="d-flex flex-column w-100">
                                <div className="contact-info">
                                    <h3>Get in Touch</h3>
                                    <ul>
                                        {contactInfo?.email && (
                                            <li>
                                                <div className="icon">
                                                    <i className="bi-chat-left-dots-fill" />
                                                </div>
                                                <div className="text">
                                                    <label>Mail</label>
                                                    <p>
                                                        <span>
                                                            <a className="text-reset" href={`mailto:${contactInfo.email}`}>
                                                                {contactInfo.email}
                                                            </a>
                                                        </span>
                                                    </p>
                                                </div>
                                            </li>
                                        )}

                                        {(contactInfo?.address_line1 || contactInfo?.address_line2) && (
                                            <li>
                                                <div className="icon">
                                                    <i className="bi-compass" />
                                                </div>
                                                <div className="text">
                                                    <label>Visit us</label>
                                                    <p>
                                                        <span>
                                                            {contactInfo.address_line1} <br /> {contactInfo.address_line2}
                                                        </span>
                                                    </p>
                                                </div>
                                            </li>
                                        )}

                                        {contactInfo?.phone && (
                                            <li>
                                                <div className="icon">
                                                    <i className="bi-phone" />
                                                </div>
                                                <div className="text">
                                                    <label>Call us</label>
                                                    <p>
                                                        <span>{contactInfo.phone}</span>
                                                    </p>
                                                </div>
                                            </li>
                                        )}
                                    </ul>

                                    {contactInfo?.map_embed_url && (
                                        <div className="google-map mt-5">
                                            <div className="ratio ratio-21x9">
                                                <iframe
                                                    src={contactInfo.map_embed_url}
                                                    allowFullScreen=""
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-7 ps-xl-5">
                            <div className="contact-form">
                                <div className="contact-head">
                                    <h4>Contact Us</h4>
                                </div>

                                {status === "success" && (
                                    <div className="alert alert-success">Message সফলভাবে পাঠানো হয়েছে! ধন্যবাদ।</div>
                                )}
                                {status === "error" && (
                                    <div className="alert alert-danger">কিছু একটা সমস্যা হয়েছে, আবার চেষ্টা করো।</div>
                                )}

                                <form id="contact-form" method="POST" onSubmit={handleSubmit}>
                                    <div className="row gx-3 gy-4">
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label className="form-label">First name</label>
                                                <input
                                                    name="name"
                                                    id="name"
                                                    placeholder="Name *"
                                                    className="form-control"
                                                    type="text"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label className="form-label">Your Email</label>
                                                <input
                                                    name="email"
                                                    id="email"
                                                    placeholder="Email *"
                                                    className="form-control"
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-group">
                                                <label className="form-label">Subject</label>
                                                <input
                                                    name="subject"
                                                    id="subject"
                                                    placeholder="Subject *"
                                                    className="form-control"
                                                    type="text"
                                                    value={formData.subject}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Your message</label>
                                                <textarea
                                                    name="message"
                                                    id="message"
                                                    placeholder="Your message *"
                                                    rows={4}
                                                    className="form-control"
                                                    value={formData.message}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="send">
                                                <button
                                                    className="px-btn w-100"
                                                    type="submit"
                                                    disabled={status === "sending"}
                                                >
                                                    {status === "sending" ? "পাঠানো হচ্ছে..." : "Send Message"}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* End contactus */}
        </>
    );
};

export default Contact;