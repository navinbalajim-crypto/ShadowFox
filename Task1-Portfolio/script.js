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
    let currentPage = 0;

    const showSheet = (index) => {
        if (!sheets.length) return;
        currentPage = (index + sheets.length) % sheets.length;
        sheets.forEach((sheet, i) => sheet.classList.toggle("is-active", i === currentPage));
        if (pageNum) pageNum.textContent = `${currentPage + 1} / ${sheets.length}`;
    };

    if (prevBtn) prevBtn.addEventListener("click", () => showSheet(currentPage - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => showSheet(currentPage + 1));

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
