"use strict";

(() => {
    const panel = document.querySelector(".video-information");
    if (!panel || panel.querySelector(".what-are-we-looking-at")) {
        return;
    }

    const section = document.createElement("section");
    section.className = "what-are-we-looking-at";

    const heading = document.createElement("h3");
    heading.textContent = "What Are We Looking At?";

    const placeholder = document.createElement("p");
    placeholder.textContent = "Clinical explanation coming soon.";

    section.append(heading, placeholder);
    panel.append(section);
})();
