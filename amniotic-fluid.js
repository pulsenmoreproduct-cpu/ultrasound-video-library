"use strict";

const afvRoutes = new Map([
    ["normal|meir|ag", "afv-ag-meir-normal"],
    ["normal|meir|cg", "afv-cg-meir-normal"],
    ["normal|blcu|ag", "afv-ag-blcu-normal"],
    ["normal|blcu|cg", "afv-cg-blcu-normal"],
    ["abnormal|meir|ag", "afv-ag-meir-abnormal"],
    ["abnormal|meir|cg", "afv-cg-meir-abnormal"],
    ["abnormal|blcu|ag", "afv-ag-blcu-abnormal"],
    ["abnormal|blcu|cg", "afv-cg-blcu-abnormal"]
]);

const afvForm = document.getElementById("afv-filters");
const afvStatus = document.getElementById("afv-selection-status");
const afvReset = document.getElementById("afv-reset");

afvForm.addEventListener("change", () => {
    const formData = new FormData(afvForm);
    const selections = [
        formData.get("afvStatus"),
        formData.get("location"),
        formData.get("scanType")
    ];

    if (selections.some((selection) => typeof selection !== "string")) {
        return;
    }

    const resultId = afvRoutes.get(selections.join("|"));
    if (!resultId) {
        afvStatus.textContent = "No matching result was found for this selection.";
        return;
    }

    afvStatus.textContent = "All options selected. Opening matching videos.";
    window.location.hash = resultId;
});

document.querySelectorAll(".afv-back").forEach((link) => {
    link.addEventListener("click", () => {
        const selectedCount = afvForm.querySelectorAll('input[type="radio"]:checked').length;
        afvStatus.textContent = selectedCount === 3
            ? "Your selections are kept. Change any option to view a different result."
            : "Choose one option in each group to view matching videos.";
    });
});

afvReset.addEventListener("click", () => {
    afvForm.reset();
    afvStatus.textContent = "Choose one option in each group to view matching videos.";
    window.location.hash = "afv-filters";
});
