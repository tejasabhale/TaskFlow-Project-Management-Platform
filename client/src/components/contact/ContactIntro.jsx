import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ArrowUpRight } from "lucide-react";
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion";
import MaskedLine from "../about/MaskedLine";
import { EASE } from "../about/aboutData";
import { EMAIL } from "./contactData";

/* Links stay orange; on hover an underline draws in from the left.
   Kept here as plain CSS so it beats the global `a` / `a:hover` rules. */
const contactLinkStyles = `
.contact-link,
.contact-link:hover,
.contact-link:focus-visible {
    color: var(--primary);
}
.contact-link-text {
    background-image: linear-gradient(currentColor, currentColor);
    background-repeat: no-repeat;
    background-position: 0 100%;
    background-size: 0% 2px;
    padding-bottom: 2px;
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
    transition: background-size 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.contact-link:hover .contact-link-text,
.contact-link:focus-visible .contact-link-text {
    background-size: 100% 2px;
}
@media (prefers-reduced-motion: reduce) {
    .contact-link-text {
        transition: none;
    }
}
`;

export default function ContactIntro() {
    const reduce = usePrefersReducedMotion();
    const detailsRef = useRef(null);

    // contact rows settle in right after the headline (gsap)
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                return;
            }

            gsap.from("[data-detail]", {
                autoAlpha: 0,
                y: 18,
                duration: 0.7,
                ease: "power3.out",
                stagger: 0.1,
                delay: 0.7,
                clearProps: "all",
            });
        }, detailsRef);

        return () => ctx.revert();
    }, []);

    return (
        <div>
            <style>{contactLinkStyles}</style>

            <h1 className="max-w-xl text-3xl font-extrabold leading-[1.12] tracking-[-0.04em] min-[400px]:text-4xl sm:text-5xl sm:leading-[1.05] sm:tracking-[-0.045em] lg:text-6xl">
                <MaskedLine reduce={reduce}>Questions, feedback</MaskedLine>
                <MaskedLine reduce={reduce} delay={0.08}>
                    or a problem?
                </MaskedLine>
                <MaskedLine reduce={reduce} delay={0.16}>
                    Tell us.
                </MaskedLine>
            </h1>

            <motion.p
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.4 }}
                className="mt-7 max-w-md text-base leading-8 text-[var(--text-muted)] sm:text-lg"
            >
                Send us a message about TaskFlow. If you only need a quick
                answer, the FAQ covers workspaces, roles and tasks.
            </motion.p>

            <dl ref={detailsRef} className="mt-12 max-w-md border-t border-[var(--border)]">
                <div
                    data-detail
                    className="grid gap-1 border-b border-[var(--border)] py-5 sm:grid-cols-[6rem_1fr] sm:gap-6"
                >
                    <dt className="text-sm text-[var(--text-muted)]">Email</dt>
                    <dd>
                        <a
                            href={`mailto:${EMAIL}`}
                            className="contact-link text-base font-bold"
                        >
                            <span className="contact-link-text break-all">
                                {EMAIL}
                            </span>
                        </a>
                    </dd>
                </div>

                <div
                    data-detail
                    className="grid gap-1 border-b border-[var(--border)] py-5 sm:grid-cols-[6rem_1fr] sm:gap-6"
                >
                    <dt className="text-sm text-[var(--text-muted)]">Answers</dt>
                    <dd>
                        <Link
                            to="/faq"
                            className="contact-link group inline-flex items-center gap-1.5 text-base font-bold"
                        >
                            <span className="contact-link-text">
                                Read the FAQ
                            </span>
                            <ArrowUpRight
                                size={16}
                                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                        </Link>
                    </dd>
                </div>
            </dl>
        </div>
    );
}