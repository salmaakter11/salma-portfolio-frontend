"use client";

import React, { useEffect, useState } from "react";

const Project = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchProjects() {
            try {
                setLoading(true);
                setError("");

                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/projects`,
                    {
                        cache: "no-store",
                    }
                );

                if (!res.ok) {
                    throw new Error("Failed to fetch projects");
                }

                const json = await res.json();

                console.log("PROJECT API:", json);

                setProjects(json.data || []);
            } catch (error) {
                console.error("Project fetch error:", error);
                setError("Projects load করতে সমস্যা হয়েছে.");
            } finally {
                setLoading(false);
            }
        }

        fetchProjects();
    }, []);

    /*
    |--------------------------------------------------------------------------
    | Group projects by category
    |--------------------------------------------------------------------------
    */

    const groupedProjects = projects.reduce((groups, project) => {
        const category = project.category || "Other";

        if (!groups[category]) {
            groups[category] = [];
        }

        groups[category].push(project);

        return groups;
    }, {});

    /*
    |--------------------------------------------------------------------------
    | Loading
    |--------------------------------------------------------------------------
    */

    if (loading) {
        return (
            <section
                id="portfolio"
                className="section portfolio-section gray-bg-1"
            >
                <div className="container">
                    <div className="section-heading">
                        <h3>
                            <span>My Portfolio</span>
                        </h3>
                    </div>

                    <div className="text-center py-5">
                        <p>Loading projects...</p>
                    </div>
                </div>
            </section>
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Error
    |--------------------------------------------------------------------------
    */

    if (error) {
        return (
            <section
                id="portfolio"
                className="section portfolio-section gray-bg-1"
            >
                <div className="container">
                    <div className="section-heading">
                        <h3>
                            <span>My Portfolio</span>
                        </h3>
                    </div>

                    <div className="alert alert-danger">
                        {error}
                    </div>
                </div>
            </section>
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Main UI
    |--------------------------------------------------------------------------
    */

    return (
        <section
            id="portfolio"
            data-scroll-index={3}
            className="section portfolio-section gray-bg-1"
        >
            <div className="container">

                {/* Section Heading */}
                <div className="section-heading">
                    <h3>
                        <span>My Portfolio</span>
                    </h3>
                </div>

                {/* No Projects */}
                {projects.length === 0 ? (
                    <div className="text-center py-5">
                        <p>No projects found.</p>
                    </div>
                ) : (
                    Object.entries(groupedProjects).map(
                        ([category, categoryProjects]) => (
                            <div
                                key={category}
                                className="project mb-5"
                            >

                                {/* Category Heading */}
                                <h3 className="skill-heading section-heading">
                                    {category}
                                </h3>

                                {/* Projects */}
                                <div className="lightbox-gallery">
                                    <div className="row g-3 g-lg-4 portfolio-content">

                                        {categoryProjects.map(
                                            (item, index) => (
                                                <div
                                                    key={
                                                        item.id ??
                                                        `${category}-${item.title}-${index}`
                                                    }
                                                    className="col-sm-6 col-lg-4 grid-item"
                                                >

                                                    <div className="portfolio-box">

                                                        {/* =====================================================
                                                            WITH PROJECT URL
                                                        ====================================================== */}

                                                        {item.project_url ? (
                                                            <a
                                                                href={
                                                                    item.project_url
                                                                }
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="portfolio-link"
                                                            >

                                                                {/* Image */}
                                                                <div className="portfolio-img">
                                                                    {item.thumbnail ? (
                                                                        <img
                                                                            src={
                                                                                item.thumbnail
                                                                            }
                                                                            title={
                                                                                item.title
                                                                            }
                                                                            alt={
                                                                                item.title
                                                                            }
                                                                            loading="lazy"
                                                                        />
                                                                    ) : (
                                                                        <div className="no-image">
                                                                            No Image
                                                                        </div>
                                                                    )}
                                                                </div>

                                                                {/* Text */}
                                                                <div className="portfolio-text">

                                                                    <h6>
                                                                        {
                                                                            item.title
                                                                        }
                                                                    </h6>

                                                                    <p>
                                                                        {
                                                                            item.type
                                                                        }
                                                                    </p>

                                                                    <span className="gallery-link">
                                                                        <i className="bi bi-arrow-up-right-circle" />
                                                                    </span>

                                                                </div>

                                                            </a>
                                                        ) : (

                                                            /* =================================================
                                                               WITHOUT PROJECT URL
                                                            ================================================== */

                                                            <div className="portfolio-link">

                                                                {/* Image */}
                                                                <div className="portfolio-img">
                                                                    {item.thumbnail ? (
                                                                        <img
                                                                            src={
                                                                                item.thumbnail
                                                                            }
                                                                            title={
                                                                                item.title
                                                                            }
                                                                            alt={
                                                                                item.title
                                                                            }
                                                                            loading="lazy"
                                                                        />
                                                                    ) : (
                                                                        <div className="no-image">
                                                                            No Image
                                                                        </div>
                                                                    )}
                                                                </div>

                                                                {/* Text */}
                                                                <div className="portfolio-text">

                                                                    <h6>
                                                                        {
                                                                            item.title
                                                                        }
                                                                    </h6>

                                                                    <p>
                                                                        {
                                                                            item.type
                                                                        }
                                                                    </p>

                                                                </div>

                                                            </div>
                                                        )}

                                                    </div>

                                                </div>
                                            )
                                        )}

                                    </div>
                                </div>

                            </div>
                        )
                    )
                )}

            </div>
        </section>
    );
};

export default Project;