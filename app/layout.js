import Script from "next/script";
import Layout from "@/app/layouts/Layout";

export const metadata = {
    title: "Salma - Portfolio",
    description: "Salma - Portfolio",
    keywords: ["Salma", "Portfolio", "Web Developer"],
    icons: {
        icon: "/assets/img/favicon.JPG",
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link
                    rel="stylesheet"
                    href="/assets/vendor/bootstrap/css/bootstrap.min.css"
                />

                <link
                    rel="stylesheet"
                    href="/assets/vendor/font-awesome/css/all.min.css"
                />

                <link
                    rel="stylesheet"
                    href="/assets/css/style.css"
                />
            </head>

            <body>
                <Layout>
                    {children}
                </Layout>

                <Script
                    src="/assets/js/jquery-3.5.1.min.js"
                    strategy="afterInteractive"
                />

                <Script
                    src="/assets/vendor/appear/jquery.appear.js"
                    strategy="afterInteractive"
                />

                <Script
                    src="/assets/vendor/bootstrap/js/bootstrap.bundle.min.js"
                    strategy="afterInteractive"
                />

                <Script
                    src="/assets/vendor/one-page/scrollIt.min.js"
                    strategy="afterInteractive"
                />

                <Script
                    src="/assets/js/custom.js"
                    strategy="afterInteractive"
                />
            </body>
        </html>
    );
}