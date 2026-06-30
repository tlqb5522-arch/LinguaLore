// ====================
// UI Helpers
// ====================

function createTranslationElement(text){

    const container =
    document.createElement("div");

    container.className =
    "translated-container";

    container.style.position =
    "relative";

    const vi =
    document.createElement("p");

    vi.className =
    "translated-text";

    vi.innerText =
    text;

    vi.style.color =
    "#00ff99";

    vi.style.fontStyle =
    "italic";

    vi.style.marginTop =
    "5px";

    vi.style.marginBottom =
    "20px";

    container.appendChild(
        vi
    );

    return container;

}

function insertTranslation(
    paragraph,
    text
){

    const element =
    createTranslationElement(
        text
    );

    paragraph.insertAdjacentElement(
        "afterend",
        element
    );

    return element;

}

function updateProgress(
    current,
    total
){

    chrome.runtime.sendMessage(
        {
            action: "progress",
            current,
            total
        },
        () => {

            if (chrome.runtime.lastError) {
                return;
            }

        }
    );

}