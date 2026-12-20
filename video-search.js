"use strict";

(() => {
    const videos = [
        { title: "BLCUS – 003 CG", href: "blcus-003-cg.html", category: "Amniotic Fluid", libraryCategory: "Amniotic Fluid", scanType: "CG", notes: "Beilinson | Normal AF", week: "32 5/7" },
        { title: "BLCUS-003", href: "blcus-003.html", category: "Amniotic Fluid", libraryCategory: "Amniotic Fluid", scanType: "AG", notes: "Beilinson | Normal AF", week: "32 5/7" },
        { title: "BLCUS - 008", href: "blcus-008.html", category: "Amniotic Fluid", libraryCategory: "Amniotic Fluid", scanType: "AG", notes: "Beilinson | Normal AF", week: "32 5/7" },
        { title: "BLCUS – 013", href: "blcus-013.html", category: "Amniotic Fluid", libraryCategory: "Amniotic Fluid", scanType: "CG", notes: "Beilinson | Normal AF", week: "27 3/7" },
        { title: "BLCUS - 016", href: "blcus-016.html", category: "Amniotic Fluid", libraryCategory: "Amniotic Fluid", scanType: "AG", notes: "Beilinson | Abnormal AF", week: "32 2/7" },
        { title: "BLCUS - 020", href: "blcus-020.html", category: "Amniotic Fluid", libraryCategory: "Amniotic Fluid", scanType: "CG", notes: "Beilinson | Normal AF", week: "27 4/7" },
        { title: "BLCUS - 024", href: "blcus-024.html", category: "Amniotic Fluid", libraryCategory: "Amniotic Fluid", scanType: "AG", notes: "Beilinson | Abnormal AF", week: "36 5/7" },
        { title: "BLCUS – 028 AG", href: "blcus-028-ag.html", category: "Amniotic Fluid", libraryCategory: "Amniotic Fluid", scanType: "AG", notes: "Beilinson | Normal AF", week: "38 2/7" },
        { title: "BLCUS – 028 CG", href: "blcus-028-cg.html", category: "Amniotic Fluid", libraryCategory: "Amniotic Fluid", scanType: "CG", notes: "Beilinson | Normal AF", week: "38 2/7" },
        { title: "BLCUS - 029", href: "blcus-029.html", category: "Amniotic Fluid", libraryCategory: "Amniotic Fluid", scanType: "AG", notes: "Beilinson | Abnormal AF", week: "25 4/7" },
        { title: "BLCUS - 030", href: "blcus-030.html", category: "Amniotic Fluid", libraryCategory: "Amniotic Fluid", scanType: "CG", notes: "Beilinson | Abnormal AF", week: "24 6/7" },
        { title: "Amniotic Fluid", href: "bpp-amniotic-fluid.html", category: "BPP", libraryCategory: "BPP", scanType: "CG", notes: "BPP | Amniotic Fluid", week: "29" },
        { title: "Anatomy Profile", href: "bpp-anatomy-profile.html", category: "BPP", libraryCategory: "BPP", scanType: "AG", notes: "Anatomy Profile", week: "20" },
        { title: "Full BPP case", href: "bpp-full-case.html", category: "BPP", libraryCategory: "BPP", scanType: "CG", notes: "Breathing", week: "30" },
        { title: "HOLA Biometry", href: "bpp-hola-biometry.html", category: "BPP", libraryCategory: "BPP", scanType: "AG", notes: "HOLA Biometry", week: "24" },
        { title: "Movement", href: "bpp-movement.html", category: "BPP", libraryCategory: "BPP", scanType: "CG", notes: "BPP | Movement", week: "29" },
        { title: "Placenta", href: "bpp-placenta.html", category: "Placenta", libraryCategory: "BPP", scanType: "CG", notes: "BPP - Placenta", week: "29" },
        { title: "Spine", href: "bpp-spine.html", category: "Spine", libraryCategory: "BPP", scanType: "CG", notes: "BPP - Spine", week: "29" },
        { title: "BPP -- Heart", href: "heart-bpp.html", category: "Heart", libraryCategory: "Heart", scanType: "CG", notes: "BPP - Heart", week: "29" },
        { title: "Four Chamber Heart View", href: "heart-four-chamber.html", category: "Heart", libraryCategory: "Heart", scanType: "AG", notes: "Four Chamber Heart View", week: "24" },
        { title: "Meirs Case Study", href: "meirs-case-study.html", category: "Amniotic Fluid", libraryCategory: "Amniotic Fluid", scanType: "AG", notes: "Meir | Normal AF", week: "" },
        { title: "Meir AG", href: "meir-ag.html", category: "Amniotic Fluid", libraryCategory: "Amniotic Fluid", scanType: "AG", notes: "Meir | Normal case", week: "19", videoId: "3NQNAPRA39GG_2_1" },
        { title: "BPP - Movement", href: "movement-bpp.html", category: "Movement", libraryCategory: "Movement", scanType: "CG", notes: "BPP | Movement", week: "29" },
        { title: "High Risk Doppler", href: "other-high-risk-doppler.html", category: "Other", libraryCategory: "Other", scanType: "CG", notes: "High Risk Doppler", week: "32" },
        { title: "Preterm Cord Insertion", href: "other-preterm-cord-insertion.html", category: "Other", libraryCategory: "Other", scanType: "AG", notes: "Preterm Cord Insertion", week: "36" }
    ];

    const categoryCounts = new Map();
    videos.forEach((video) => {
        categoryCounts.set(video.libraryCategory, (categoryCounts.get(video.libraryCategory) || 0) + 1);
    });

    document.querySelectorAll("[data-video-category]").forEach((countElement) => {
        const category = countElement.getAttribute("data-video-category");
        const count = categoryCounts.get(category);
        if (count === undefined) {
            throw new Error(`No video count is defined for category "${category}".`);
        }

        const noun = count === 1 ? "video" : "videos";
        countElement.textContent = countElement.classList.contains("category-video-summary")
            ? `${count} ${noun} in this category`
            : `${count} ${noun}`;
    });

    const input = document.getElementById("video-search-input");
    const status = document.getElementById("video-search-status");
    const resultsContainer = document.getElementById("video-search-results");

    if (!input) {
        return;
    }

    const searchScope = input.closest("[data-search-category]");
    const scopedCategory = searchScope
        ? searchScope.getAttribute("data-search-category")
        : "";

    function normalize(value) {
        return value
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, " ")
            .trim();
    }

    function renderResults() {
        const query = normalize(input.value);
        resultsContainer.replaceChildren();

        if (!query) {
            resultsContainer.hidden = true;
            status.textContent = "Search by title, category, notes, scan type, or gestational week.";
            return;
        }

        const terms = query.split(/\s+/);
        const matches = videos.filter((video) => {
            if (scopedCategory && video.libraryCategory !== scopedCategory) {
                return false;
            }

            const searchableTokens = normalize([
                video.title,
                `Category ${video.category}`,
                `Library category ${video.libraryCategory}`,
                `Scan type ${video.scanType}`,
                `Notes ${video.notes}`,
                video.videoId ? `Video ID ${video.videoId}` : "",
                video.week ? `Gestational week ${video.week}` : ""
            ].join(" ")).split(/\s+/);

            return terms.every((term) => searchableTokens.some((token) =>
                token === term || (!/^\d+$/.test(term) && token.startsWith(term))
            ));
        });

        resultsContainer.hidden = false;
        status.textContent = matches.length === 1
            ? "1 video found."
            : `${matches.length} videos found.`;

        if (matches.length === 0) {
            const emptyMessage = document.createElement("p");
            emptyMessage.className = "video-search-result-meta";
            emptyMessage.textContent = "No videos match your search.";
            resultsContainer.append(emptyMessage);
            return;
        }

        matches.forEach((video) => {
            const link = document.createElement("a");
            link.className = "video-search-result";
            link.href = video.href;

            const title = document.createElement("span");
            title.className = "video-search-result-title";
            title.textContent = video.title;

            const details = document.createElement("span");
            details.className = "video-search-result-meta";
            details.textContent = [
                video.category,
                video.scanType,
                video.notes,
                video.week ? `Week ${video.week}` : ""
            ].filter(Boolean).join(" / ");

            link.append(title, details);
            resultsContainer.append(link);
        });
    }

    input.addEventListener("input", renderResults);
})();
