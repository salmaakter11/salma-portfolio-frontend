"use client";

import { useEffect, useState } from "react";

const Footer = () => {
    const [contactInfo, setContactInfo] = useState(null);

    useEffect(() => {
        async function fetchContactInfo() {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contact-info`, { cache: "no-store" });
                if (!res.ok) return;
                const json = await res.json();
                setContactInfo(json.data);
            } catch (error) {
                console.error("Footer Info fetch করতে সমস্যা হয়েছে:", error);
            }
        }
        fetchContactInfo();
    }, []);

    if (!contactInfo) return null;

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-info">
                    <div className="footer-avatar">
                        {contactInfo.footer_logo && (
                            <img src={contactInfo.footer_logo} title="" alt={contactInfo.footer_name} />
                        )}
                    </div>
                    <h6>{contactInfo.footer_name}</h6>
                </div>

                <ul className="nav social-link">
                    {contactInfo.social_links?.facebook && (
                        <li>
                            <a href={contactInfo.social_links.facebook} target="_blank" rel="noopener noreferrer">
                                <i className="fab fa-facebook" />
                            </a>
                        </li>
                    )}
                    {contactInfo.social_links?.twitter && (
                        <li>
                            <a href={contactInfo.social_links.twitter} target="_blank" rel="noopener noreferrer">
                                <i className="fab fa-twitter" />
                            </a>
                        </li>
                    )}
                    {contactInfo.social_links?.instagram && (
                        <li>
                            <a href={contactInfo.social_links.instagram} target="_blank" rel="noopener noreferrer">
                                <i className="fab fa-instagram" />
                            </a>
                        </li>
                    )}
                    {contactInfo.social_links?.pinterest && (
                        <li>
                            <a href={contactInfo.social_links.pinterest} target="_blank" rel="noopener noreferrer">
                                <i className="fab fa-pinterest" />
                            </a>
                        </li>
                    )}
                </ul>

                <p className="copyright">{contactInfo.copyright_text}</p>
            </div>
        </footer>
    );
};

export default Footer;