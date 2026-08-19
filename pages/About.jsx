"use client";

import { useEffect, useState } from "react";

const About = () => {
    const [about, setAbout] = useState(null);
    const [experiences, setExperiences] = useState([]);
    const [skills, setSkills] = useState({
        main: {},
        extra: {},
    });

    useEffect(() => {
        async function fetchAbout() {
            try {
                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/about`,
                    {
                        cache: "no-store",
                    }
                );

                if (!res.ok) return;

                const json = await res.json();
                setAbout(json.data);
            } catch (error) {
                console.error(
                    "About data fetch করতে সমস্যা হয়েছে:",
                    error
                );
            }
        }

        async function fetchExperiences() {
            try {
                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/experiences`,
                    {
                        cache: "no-store",
                    }
                );

                if (!res.ok) return;

                const json = await res.json();
                setExperiences(json.data);
            } catch (error) {
                console.error(
                    "Experience data fetch করতে সমস্যা হয়েছে:",
                    error
                );
            }
        }

        async function fetchSkills() {
            try {
                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/skills`,
                    {
                        cache: "no-store",
                    }
                );

                if (!res.ok) return;

                const json = await res.json();
                setSkills(json.data);
            } catch (error) {
                console.error(
                    "Skills data fetch করতে সমস্যা হয়েছে:",
                    error
                );
            }
        }

        fetchAbout();
        fetchExperiences();
        fetchSkills();
    }, []);

    if (!about) return null;

    return (
        <>
            {/* About */}
            <section
                id="about"
                data-scroll-index={1}
                className="section about-section gray-bg-1"
            >
                <div className="container">
                    <div className="about-me">
                        <div className="row align-items-start">

                            {/* Left Side */}
                            <div className="col-lg-6 pb-4 pb-lg-0">

                                <div className="title-01">
                                    <span>About Me</span>
                                </div>

                                <div className="about-me-text pb-5">

                                    <h3>
                                        My Name Is {about.name}
                                    </h3>

                                    <h5>
                                        <span>I Am Available</span>{" "}
                                        {about.heading}
                                    </h5>

                                    <p>{about.bio}</p>

                                    <div className="row pt-2">

                                        {/* Projects */}
                                        <div className="col-auto">
                                            <div className="a-count">
                                                <span className="count">
                                                    {about.projects_completed}
                                                </span>

                                                <div className="a-count-text">
                                                    Projects <br />
                                                    Completed.
                                                </div>
                                            </div>
                                        </div>

                                        {/* Clients */}
                                        <div className="col-auto">
                                            <div className="a-count">
                                                <span className="count">
                                                    {about.satisfied_clients}
                                                </span>

                                                <div className="a-count-text">
                                                    Satisfied <br />
                                                    Clients.
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>

                                <hr />

                                {/* Experience */}
                                <div className="title-01 mt-5">
                                    <span>Experience</span>
                                </div>

                                <div className="resume-box">
                                    <ul>
                                        {experiences.map((exp, index) => (
                                            <li key={exp.id || index}>

                                                <div className="icon">
                                                    <i className="fas fa-briefcase" />
                                                </div>

                                                <span className="time">
                                                    {exp.period}
                                                </span>

                                                <h5>
                                                    {exp.company}
                                                    {exp.role
                                                        ? ` - ${exp.role}`
                                                        : ""}
                                                </h5>

                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Social Links */}
                                <div className="about-content pt-5">
                                    <ul>

                                        {/* Github */}
                                        {about.social_links?.github && (
                                            <li>
                                                <div className="a-icon">
                                                    <i className="fab fa-github" />
                                                </div>

                                                <div className="a-text">
                                                    <a
                                                        className="text-reset stretched-link"
                                                        href={
                                                            about.social_links.github
                                                        }
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        Github
                                                    </a>
                                                </div>
                                            </li>
                                        )}

                                        {/* WhatsApp */}
                                        {about.social_links?.whatsapp && (
                                            <li>
                                                <div className="a-icon">
                                                    <i className="fab fa-whatsapp" />
                                                </div>

                                                <div className="a-text">
                                                    <a
                                                        className="text-reset stretched-link"
                                                        href={`https://wa.me/${about.social_links.whatsapp}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        WhatsApp Me
                                                    </a>
                                                </div>
                                            </li>
                                        )}

                                        {/* Email */}
                                        {about.social_links?.email && (
                                            <li>
                                                <div className="a-icon">
                                                    <i className="fa fa-envelope" />
                                                </div>

                                                <div className="a-text">
                                                    <a
                                                        className="text-reset stretched-link"
                                                        href={`mailto:${about.social_links.email}`}
                                                    >
                                                        Mail Me
                                                    </a>
                                                </div>
                                            </li>
                                        )}

                                        {/* Facebook */}
                                        {about.social_links?.facebook && (
                                            <li>
                                                <div className="a-icon">
                                                    <i className="fab fa-facebook" />
                                                </div>

                                                <div className="a-text">
                                                    <a
                                                        className="text-reset stretched-link"
                                                        href={
                                                            about.social_links.facebook
                                                        }
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        Facebook
                                                    </a>
                                                </div>
                                            </li>
                                        )}

                                        {/* LinkedIn */}
                                        {about.social_links?.linkedin && (
                                            <li>
                                                <div className="a-icon">
                                                    <i className="fab fa-linkedin" />
                                                </div>

                                                <div className="a-text">
                                                    <a
                                                        className="text-reset stretched-link"
                                                        href={
                                                            about.social_links.linkedin
                                                        }
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        Linkedin
                                                    </a>
                                                </div>
                                            </li>
                                        )}

                                    </ul>
                                </div>
                            </div>

                            {/* Right Side - Skills */}
                            <div className="col-lg-6 sticky-lg-top ps-xl-5">

                                <div className="row align-items-start">

                                    {/* Main Skills */}
                                    <div className="col-xl-6 py-4">

                                        <div className="title-01">
                                            <span>SKILLS</span>
                                        </div>

                                        {Object.entries(
                                            skills.main || {}
                                        ).map(([group, items]) => (
                                            <div key={group}>

                                                <h6 className="pb-4 skill-heading">
                                                    {group}:
                                                </h6>

                                                <div className="skills">

                                                    {Array.isArray(items) &&
                                                        items.map(
                                                            (skill) => (
                                                                <div
                                                                    className="skill-lt"
                                                                    key={
                                                                        skill.id ||
                                                                        skill.name
                                                                    }
                                                                >

                                                                    <h6 className="dark-color">
                                                                        {
                                                                            skill.name
                                                                        }

                                                                        {skill.note
                                                                            ? ` (${skill.note})`
                                                                            : ""}
                                                                    </h6>

                                                                    {skill.percentage !==
                                                                        null &&
                                                                        skill.percentage !==
                                                                            undefined && (
                                                                            <div className="skill-bar">

                                                                                <div
                                                                                    className="skill-bar-in"
                                                                                    role="progressbar"
                                                                                    aria-valuenow={
                                                                                        skill.percentage
                                                                                    }
                                                                                    aria-valuemin={
                                                                                        0
                                                                                    }
                                                                                    aria-valuemax={
                                                                                        100
                                                                                    }
                                                                                    style={{
                                                                                        width: `${skill.percentage}%`,
                                                                                    }}
                                                                                >
                                                                                    <span>
                                                                                        {
                                                                                            skill.percentage
                                                                                        }
                                                                                        %
                                                                                    </span>
                                                                                </div>

                                                                            </div>
                                                                        )}

                                                                </div>
                                                            )
                                                        )}

                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Extra Skills */}
                                    <div className="col-xl-6 py-4">

                                        <div className="title-01">
                                            <span>EXTRA SKILLS</span>
                                        </div>

                                        {Object.entries(
                                            skills.extra || {}
                                        ).map(([group, items]) => (
                                            <div key={group}>

                                                <h6 className="pb-4 skill-heading">
                                                    {group}:
                                                </h6>

                                                <div className="skills">

                                                    {Array.isArray(items) &&
                                                        items.map(
                                                            (skill) => (
                                                                <div
                                                                    className="skill-lt"
                                                                    key={
                                                                        skill.id ||
                                                                        skill.name
                                                                    }
                                                                >

                                                                    <h6 className="dark-color">
                                                                        {
                                                                            skill.name
                                                                        }

                                                                        {skill.note
                                                                            ? ` (${skill.note})`
                                                                            : ""}
                                                                    </h6>

                                                                    {skill.percentage !==
                                                                        null &&
                                                                        skill.percentage !==
                                                                            undefined && (
                                                                            <div className="skill-bar">

                                                                                <div
                                                                                    className="skill-bar-in"
                                                                                    role="progressbar"
                                                                                    aria-valuenow={
                                                                                        skill.percentage
                                                                                    }
                                                                                    aria-valuemin={
                                                                                        0
                                                                                    }
                                                                                    aria-valuemax={
                                                                                        100
                                                                                    }
                                                                                    style={{
                                                                                        width: `${skill.percentage}%`,
                                                                                    }}
                                                                                >
                                                                                    <span>
                                                                                        {
                                                                                            skill.percentage
                                                                                        }
                                                                                        %
                                                                                    </span>
                                                                                </div>

                                                                            </div>
                                                                        )}

                                                                </div>
                                                            )
                                                        )}

                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* End About */}
        </>
    );
};

export default About;