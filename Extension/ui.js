// ====================
// UI Helpers
// ====================

function createTranslationElement(text){

    let vi =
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

    return vi;

}

function insertTranslation(
    paragraph,
    text
){

    const vi =
    createTranslationElement(
        text
    );

    paragraph.insertAdjacentElement(
        "afterend",
        vi
    );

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