/**
 * NAVINBALAJI M | EDITORIAL ENGINEERING PORTFOLIO
 * Theme persistence, Motion toggle, Notebook roll/flip, Native <dialog>, & Contact Drafts
 */

document.addEventListener("DOMContentLoaded", () => {
    const root = document.documentElement;

    // 1. Dual-Theme Toggle (Warm Alabaster Light <-> Warm Obsidian Dark)
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    const savedTheme = localStorage.getItem("nb_theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

    const applyTheme = (theme) => {
        root.setAttribute("data-theme", theme);
        if (themeToggleBtn) {
            const isDark = theme === "dark";
            themeToggleBtn.setAttribute("aria-pressed", String(isDark));
            themeToggleBtn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
        }
    };
    applyTheme(initialTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
            localStorage.setItem("nb_theme", next);
            applyTheme(next);
        });
    }

    // 2. Reduced Motion Toggle
    const motionToggleBtn = document.getElementById("motionToggleBtn");
    if (motionToggleBtn) {
        motionToggleBtn.addEventListener("click", () => {
            const isReduced = root.getAttribute("data-motion") === "reduced";
            if (isReduced) {
                root.removeAttribute("data-motion");
                motionToggleBtn.setAttribute("aria-pressed", "false");
            } else {
                root.setAttribute("data-motion", "reduced");
                motionToggleBtn.setAttribute("aria-pressed", "true");
            }
        });
    }

    // 3. Mobile Drawer
    const mobileToggle = document.getElementById("mobileToggle");
    const mobileDrawer = document.getElementById("mobileDrawer");
    const setDrawerOpen = (open) => {
        if (!mobileToggle || !mobileDrawer) return;
        mobileDrawer.classList.toggle("is-open", open);
        mobileDrawer.inert = !open;
        mobileToggle.setAttribute("aria-expanded", String(open));
        if (!open) mobileToggle.focus();
    };

    if (mobileToggle && mobileDrawer) {
        mobileToggle.addEventListener("click", () => {
            const isOpen = mobileDrawer.classList.contains("is-open");
            setDrawerOpen(!isOpen);
        });
        mobileDrawer.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => setDrawerOpen(false));
        });
    }

    // 4. Interactive Notebook Roll / Flip
    const sheets = Array.from(document.querySelectorAll(".notebook-sheet"));
    const prevBtn = document.getElementById("notebookPrevBtn");
    const nextBtn = document.getElementById("notebookNextBtn");
    const pageNum = document.getElementById("notebookPageNum");
    const tabBtns = Array.from(document.querySelectorAll(".notebook-tab-btn"));
    let currentPage = 0;

    const showSheet = (index) => {
        if (!sheets.length) return;
        currentPage = (index + sheets.length) % sheets.length;
        sheets.forEach((sheet, i) => sheet.classList.toggle("is-active", i === currentPage));
        tabBtns.forEach((tab, i) => {
            const active = i === currentPage;
            tab.classList.toggle("is-active", active);
            tab.setAttribute("aria-selected", String(active));
        });
        if (pageNum) pageNum.textContent = `${currentPage + 1} / ${sheets.length}`;
    };

    tabBtns.forEach((btn, i) => {
        btn.addEventListener("click", () => showSheet(i));
    });

    // Quick Jump Command Palette (Ctrl+K / Cmd+K)
    const cmdDialog = document.getElementById("cmdDialog");
    const cmdPaletteBtn = document.getElementById("cmdPaletteBtn");
    const closeCmdBtn = document.getElementById("closeCmdBtn");
    const cmdResumeBtn = document.getElementById("cmdResumeBtn");
    const cmdThemeBtn = document.getElementById("cmdThemeBtn");

    if (cmdPaletteBtn && cmdDialog) {
        cmdPaletteBtn.addEventListener("click", () => cmdDialog.showModal());
    }
    if (closeCmdBtn && cmdDialog) {
        closeCmdBtn.addEventListener("click", () => cmdDialog.close());
    }
    if (cmdDialog) {
        cmdDialog.querySelectorAll("a.cmd-item").forEach((a) => {
            a.addEventListener("click", () => cmdDialog.close());
        });
        document.addEventListener("keydown", (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                if (cmdDialog.open) cmdDialog.close();
                else cmdDialog.showModal();
            }
        });
    }
    if (cmdResumeBtn && cmdDialog) {
        cmdResumeBtn.addEventListener("click", () => {
            cmdDialog.close();
            const rm = document.getElementById("resumeModal");
            if (rm && typeof rm.showModal === "function") rm.showModal();
        });
    }
    if (cmdThemeBtn && themeToggleBtn && cmdDialog) {
        cmdThemeBtn.addEventListener("click", () => {
            themeToggleBtn.click();
            cmdDialog.close();
        });
    }

    if (prevBtn) prevBtn.addEventListener("click", () => showSheet(currentPage - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => showSheet(currentPage + 1));

    const notebookStage = document.querySelector(".notebook-stage");
    if (notebookStage) {
        notebookStage.addEventListener("keydown", (e) => {
            if (e.key === "ArrowLeft") showSheet(currentPage - 1);
            if (e.key === "ArrowRight") showSheet(currentPage + 1);
        });
    }

    // 4b. Selected Work Category Filter
    const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
    const workItems = Array.from(document.querySelectorAll(".work-item"));
    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.getAttribute("data-filter");
            filterBtns.forEach((b) => {
                const active = b === btn;
                b.classList.toggle("is-active", active);
                b.setAttribute("aria-pressed", String(active));
            });
            workItems.forEach((item) => {
                const match = filter === "all" || item.getAttribute("data-category") === filter;
                item.classList.toggle("is-hidden", !match);
                if (match) item.classList.add("is-revealed");
            });
        });
    });

    // 4c. Reading Progress Bar, Smooth Anchor Scroll & Active Section Highlighting
    const readingProgress = document.getElementById("readingProgress");
    const heroCopy = document.querySelector(".hero-copy");
    const notebookStageEl = document.querySelector(".notebook-stage");

    if (readingProgress) {
        window.addEventListener("scroll", () => {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
            readingProgress.style.width = `${pct}%`;

            const reduced = root.getAttribute("data-motion") === "reduced" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (!reduced && window.scrollY < 700) {
                const offset = window.scrollY * 0.08;
                if (heroCopy) heroCopy.style.transform = `translateY(${offset}px)`;
                if (notebookStageEl) notebookStageEl.style.transform = `translateY(${offset * -0.5}px)`;
            } else {
                if (heroCopy) heroCopy.style.transform = "";
                if (notebookStageEl) notebookStageEl.style.transform = "";
            }
        }, { passive: true });
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (e) => {
            const targetId = anchor.getAttribute("href");
            if (!targetId || targetId === "#") return;
            const target = document.querySelector(targetId);
            if (!target) return;
            e.preventDefault();
            const reduced = root.getAttribute("data-motion") === "reduced" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
        });
    });

    const navLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link"));
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if ("IntersectionObserver" in window && sections.length && navLinks.length) {
        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute("id");
                    navLinks.forEach((link) => {
                        link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
                    });
                }
            });
        }, { rootMargin: "-35% 0px -55% 0px" });
        sections.forEach((sec) => navObserver.observe(sec));
    }

    // 4d. Editorial Scroll-Reveal
    const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
    if ("IntersectionObserver" in window && revealEls.length) {
        const revealObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-revealed");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add("is-revealed"));
    }

    // 5. Native <dialog> ATS Resume Modal
    const resumeModal = document.getElementById("resumeModal");
    const openBtns = [
        document.getElementById("navResumeBtn"),
        document.getElementById("openResumeModalBtn"),
        document.getElementById("mobileResumeBtn")
    ].filter(Boolean);
    const closeBtn = document.getElementById("closeResumeModalBtn");
    const printBtn = document.getElementById("printResumeBtn");

    openBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (mobileDrawer && mobileDrawer.classList.contains("is-open")) {
                mobileDrawer.classList.remove("is-open");
                mobileDrawer.inert = true;
            }
            if (resumeModal && typeof resumeModal.showModal === "function") {
                resumeModal.showModal();
            }
        });
    });

    if (closeBtn && resumeModal) {
        closeBtn.addEventListener("click", () => resumeModal.close());
    }
    if (printBtn) {
        printBtn.addEventListener("click", () => window.print());
    }

    // 6. Honest Static Contact Form (mailto: + Clipboard)
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");
    const copyDraftBtn = document.getElementById("copyDraftBtn");

    const buildDraft = () => {
        const name = document.getElementById("senderName")?.value.trim() || "";
        const email = document.getElementById("senderEmail")?.value.trim() || "";
        const message = document.getElementById("senderMessage")?.value.trim() || "";
        return { name, email, message };
    };

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                if (formStatus) formStatus.textContent = "Please fill in a valid name, email, and message.";
                return;
            }
            const { name, email, message } = buildDraft();
            const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
            const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
            window.location.href = `mailto:navinbalaji@example.com?subject=${subject}&body=${body}`;
            if (formStatus) formStatus.textContent = "Opening your email client with the prepared draft.";
        });
    }

    if (copyDraftBtn) {
        copyDraftBtn.addEventListener("click", async () => {
            const { name, email, message } = buildDraft();
            const text = `From: ${name} (${email})\n\n${message}`.trim();
            try {
                await navigator.clipboard.writeText(text);
                if (formStatus) formStatus.textContent = "Message draft copied to clipboard.";
            } catch {
                if (formStatus) formStatus.textContent = "Clipboard access unavailable; please copy manually.";
            }
        });
    }
});
