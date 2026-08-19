"use client";

import { useEffect, useState } from "react";

const Sidebar = () => {
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const sections = [
            document.getElementById("home"),
            document.getElementById("about"),
            document.getElementById("portfolio"),
            document.getElementById("contact"),
        ].filter(Boolean);

        const observer = new IntersectionObserver(
            (entries) => {
                const visibleSections = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            b.intersectionRatio - a.intersectionRatio
                    );

                if (visibleSections.length > 0) {
                    setActiveSection(visibleSections[0].target.id);
                }
            },
            {
                root: null,
                rootMargin: "-20% 0px -60% 0px",
                threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
            }
        );

        sections.forEach((section) => {
            observer.observe(section);
        });

        return () => {
            sections.forEach((section) => {
                observer.unobserve(section);
            });
        };
    }, []);

    const menuItems = [
        {
            id: "home",
            title: "Home",
            icon: "bi-house-door",
        },
        {
            id: "about",
            title: "About",
            icon: "bi-person",
        },
        {
            id: "portfolio",
            title: "Portfolio",
            icon: "bi-columns",
        },
        {
            id: "contact",
            title: "Contact",
            icon: "bi-telephone",
        },
    ];

    const handleMenuClick = (id) => {
        setActiveSection(id);

        const section = document.getElementById(id);

        if (section) {
            section.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    };

    return (
        <>
            {/* Mobile Header */}
            <header className="main-header d-lg-none">
                <div className="container">

                    <div className="logo">
                        <a
                            className="navbar-brand"
                            href="#home"
                            onClick={(e) => {
                                e.preventDefault();
                                handleMenuClick("home");
                            }}
                        >
                            <img
                                className="logo-dark"
                                src="/assets/img/salma-logo.jpg"
                                title="Salma Akter"
                                alt="Salma Akter Logo"
                                width={100}
                            />
                        </a>
                    </div>

                    <div className="ms-auto">
                        <button
                            type="button"
                            className="toggler-menu"
                            aria-label="Toggle menu"
                        >
                            <span />
                        </button>
                    </div>

                </div>
            </header>


            {/* Desktop Sidebar */}
            <div className="header-left-fixed one-page-nav">

                {/* Logo */}
                <div className="logo">
                    <a
                        className="navbar-brand"
                        href="#home"
                        onClick={(e) => {
                            e.preventDefault();
                            handleMenuClick("home");
                        }}
                    >
                        <img
                            className="logo-dark"
                            src="/assets/img/salma-logo.jpg"
                            title="Salma Akter"
                            alt="Salma Akter Logo"
                            width={100}
                        />
                    </a>
                </div>


                {/* Navigation */}
                <ul className="main-menu">

                    {menuItems.map((item) => (
                        <li
                            key={item.id}
                            className={
                                activeSection === item.id
                                    ? "active"
                                    : ""
                            }
                        >
                            <a
                                href={`#${item.id}`}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleMenuClick(item.id);
                                }}
                            >
                                <span className="m-icon">
                                    <i
                                        className={`bi ${item.icon}`}
                                    />
                                </span>

                                <span className="m-text">
                                    {item.title}
                                </span>
                            </a>
                        </li>
                    ))}

                </ul>

            </div>
        </>
    );
};

export default Sidebar;