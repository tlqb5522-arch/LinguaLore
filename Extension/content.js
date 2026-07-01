console.log("AO3 Translator content.js loaded");
const ACTIONS = {
    TRANSLATE: "translate",
    STOP_TRANSLATION: "stopTranslation",

    READ: "read",
    READ_VI: "readVi",

    PAUSE: "pause",
    RESUME: "resume",
    STOP: "stop",

    SET_SPEED: "setSpeed",

    CLEAR_TRANSLATION: "clearTranslation",

    PROGRESS: "progress"
};
let stopTranslation = false;
let resumeIndex = 0;
let readingRate = 1.0;

// ====================
// Resume Helpers
// ====================

async function getResumeIndex(){

    const saved =
    await chrome.storage.local.get(
        "lastIndex"
    );

    return saved.lastIndex || 0;

}

async function saveResumeIndex(
    index
){

    await chrome.storage.local.set({
        lastIndex:index
    });

}

// ====================
// Translation Helpers
// ====================

function normalizeQuotes(text){

    return text
        .replace(/"\s+"/g,'" ')
        .replace(/"\./g,'".')
        .replace(/\.\s+"/g,'. "');

}

function postProcessTranslation(text) {

    if (!text) {
        return text;
    }

    const rules = [

        // ==========================
        // AO3 Status
        // ==========================

        {
            id: 1,
            category: "AO3 Status",
            description: "NOW COMPLETE!",
            from: /^Bây giờ hoàn thành!?$/i,
            to: "Đã hoàn thành!"
        }

    ];

    for (const rule of rules) {

        text = text.replace(
            rule.from,
            rule.to
        );

    }

    return text;

}

function splitSentences(text){

    return (
        text.match(
            /[^.!?]+[.!?]+|[^.!?]+$/g
        ) || [text]
    );

}

function getParagraphData(
    paragraph,
    index
){

    let englishText =
    paragraph.innerText.trim();

    const cacheKey =
    createCacheKey(index);

    let sentences =
    splitSentences(
        englishText
    );

    return {
        englishText,
        cacheKey,
        sentences
    };

}

async function requestTranslation(
    text
){

    console.log(
        "Sending request..."
    );

    const response =
    await fetch(
        "http://127.0.0.1:5000/translate",
        {
            method:"POST",
            headers:{
                "Content-Type":
                "application/json"
            },
            body:JSON.stringify({
                text
            })
        }
    );

    console.log(
        "Response received"
    );

    if(!response.ok){

        throw new Error(
            `HTTP ${response.status}`
        );

    }

    return await response.json();

}

async function translateSentences(sentences){

    let translatedSentences = [];

    for(const sentence of sentences){

        if (stopTranslation) {
            break;
        }

        console.log("Sending request...");

        const data =
        await requestTranslation(
            sentence
        );

        if (stopTranslation) {
            break;
        }

        console.log(
            "Translated:",
            data.translation
        );

        translatedSentences.push(
            data.translation
        );

        await new Promise(
            r => setTimeout(r,50)
        );

    }

    return translatedSentences.join(" ");

}

function createReportId(
    index
){

    return `${location.pathname}_${index}`;

}

async function saveTranslationReport(
    reportData
){

    const STORAGE_KEY =
    "translationReports";

    const result =
    await chrome.storage.local.get(
        STORAGE_KEY
    );

    const reports =
    result[STORAGE_KEY] || [];

    if(
        reports.some(
            report =>
            report.id === reportData.id
        )
    ){

        console.log(
            "Report already exists."
        );

        return false;

    }

    console.log("===== BEFORE PUSH =====");
    console.log(reports);

    reports.push(
        reportData
    );

    console.log("===== AFTER PUSH =====");
    console.log(reports);

    await chrome.storage.local.set({

        [STORAGE_KEY]:
        reports

    });

    const verify =
    await chrome.storage.local.get(
        STORAGE_KEY
    );

    console.log("===== VERIFY =====");
    console.log(verify);

    console.log(
        "Translation reported:",
        reportData
    );

    return true;

}

function attachReportButton(
    container,
    reportData
){

    const reportButton =
    document.createElement("button");

    reportButton.className =
    "report-button";

    reportButton.innerText =
    "🚩";

    reportButton.title =
    "Report Translation";

    reportButton.style.position =
    "absolute";

    reportButton.style.top =
    "0";

    reportButton.style.right =
    "0";

    reportButton.style.border =
    "none";

    reportButton.style.background =
    "transparent";

    reportButton.style.cursor =
    "pointer";

    reportButton.style.opacity =
    "0.3";

    reportButton.onmouseenter =
    () => {

        reportButton.style.opacity = "1";

    };

    reportButton.onmouseleave =
    () => {

        reportButton.style.opacity = "0.3";

    };

    reportButton.onclick =
    async () => {

        const issue =
        prompt(
            "Nhập cụm từ hoặc lỗi cần báo (không bắt buộc):"
        );

        if(issue === null){

            return;

        }

        const finalReport = {

            ...reportData,

            issue:
            issue.trim()

        };

        await saveTranslationReport(
            finalReport
        );

        alert(
            "🚩 Đã lưu report!"
        );

    };

container.appendChild(
    reportButton
);
}

async function translateParagraph(
    paragraph,
    index,
    cacheKey,
    sentences
) {

    const cachedTranslation =
    await getCachedTranslation(
        cacheKey
    );

    if(cachedTranslation){

        console.log(
            "CACHE HIT:",
            cacheKey
        );

        const container =
        insertTranslation(
            paragraph,
            cachedTranslation
        );

        attachReportButton(
            container,
            {
                id:
                createReportId(index),

                url:
                location.pathname,

                english:
                paragraph.innerText,

                vietnamese:
                cachedTranslation,

                paragraphIndex:
                index,

                timestamp:
                Date.now()
            }
        );

        return true;
    }

    let finalTranslation =
    await translateSentences(
        sentences
    );

    if (stopTranslation) {
        return false;
    }

    finalTranslation =
    normalizeQuotes(
        finalTranslation
    );

    finalTranslation =
    postProcessTranslation(
        finalTranslation
    );

    if(
        finalTranslation &&
        finalTranslation.trim()
    ){

        await saveCachedTranslation(
            cacheKey,
            finalTranslation
        );

    }

    if (stopTranslation) {
        return false;
    }

    const container =
    insertTranslation(
        paragraph,
        finalTranslation
    );

    attachReportButton(
        container,
        {
            id:
            createReportId(index),

            url:
            location.pathname,

            english:
            paragraph.innerText,

            vietnamese:
            finalTranslation,

            paragraphIndex:
            index,

            timestamp:
            Date.now()
        }
    );

    return true;
}

async function processSingleParagraph(
    paragraph,
    index,
    totalParagraphs
){

    if(stopTranslation){

        alert("Đã dừng dịch");

        return false;

    }

    if(
        paragraph.nextElementSibling &&
        paragraph.nextElementSibling.classList.contains(
            "translated-text"
        )
    ){

        resumeIndex =
        index + 1;

        await saveResumeIndex(
            resumeIndex
        );

        return true;

    }

    const{
        englishText,
        cacheKey,
        sentences
    }=
    getParagraphData(
        paragraph,
        index
    );

    console.log(
        "Sentence count:",
        sentences.length
    );

    try{

        console.log(
            "Translating:",
            englishText.substring(0,50)
        );

        const completed =
        await translateParagraph(
            paragraph,
            index,
            cacheKey,
            sentences
        );

        if(!completed){

            return false;

        }

        await saveResumeIndex(
            index + 1
        );

        updateProgress(
            index + 1,
            totalParagraphs
        );

        return true;

    }
    catch(error){

        console.error(
            "TRANSLATE ERROR:",
            error
        );

        return true;

    }

}

async function translateAllParagraphs(
    paragraphs
){

    resumeIndex =
    await getResumeIndex();

    for(
        let index = resumeIndex;
        index < paragraphs.length;
        index++
    ){

        const completed =
        await processSingleParagraph(
            paragraphs[index],
            index,
            paragraphs.length
        );

        if(!completed){

            return;

        }

    }

    alert(
        "Dịch hoàn tất!"
    );

    chrome.storage.local.remove(
        "lastIndex"
    );

}

// ====================
// TTS Helpers
// ====================

function readEnglish(){

    let text = "";

    document
    .querySelectorAll(
        ".userstuff p:not(.translated-text)"
    )
    .forEach(p=>{

        text +=
        p.innerText + "\n";

    });

    if(!text.trim()){

        alert(
            "Không tìm thấy nội dung truyện"
        );

        return;

    }

    speechSynthesis.cancel();

    let speech =
    new SpeechSynthesisUtterance(
        text
    );

    speech.lang =
    "en-US";

    const voices =
    speechSynthesis.getVoices();

    let zira =
    voices.find(
        v =>
        v.name.includes("Zira")
    );

    if(zira){

        speech.voice =
        zira;

    }

    speech.rate =
    readingRate;

    speech.pitch = 1;

    speech.volume = 1;

    speechSynthesis.speak(
        speech
    );

}

function readVietnamese(){

    console.log("readVietnamese called");
    
    let text = "";

    document
    .querySelectorAll(
        ".translated-text"
    )
    .forEach(p=>{

        text +=
        p.innerText + "\n";

    });

    if(!text.trim()){

        alert(
            "Chưa có bản dịch để đọc"
        );

        return;
    }

    speechSynthesis.cancel();

    let speech =
    new SpeechSynthesisUtterance(
        text
    );

    speech.lang =
    "vi-VN";

    const voices =
    speechSynthesis.getVoices();

    let viVoice =
    voices.find(
        v =>
            v.name.includes("An")
    );

    if(viVoice){

        speech.voice =
        viVoice;

        console.log(
            "Using voice:",
            viVoice.name
        );
    }

    speech.rate =
    readingRate;

    speech.pitch = 1;

    speech.volume = 1;

    speechSynthesis.speak(
        speech
    );
}

async function viewReports(){

    const result =
    await chrome.storage.local.get(
        "translationReports"
    );

    console.log(
        result.translationReports
    );

}

// ====================
// Initialization
// ====================

chrome.storage.local.get(
    ["speed"],
    (data)=>{

        if(data.speed){

            readingRate =
            data.speed;

        }

    }
);

// ====================
// Message Listener
// ====================

chrome.runtime.onMessage.addListener(
(message,sender,response)=>{
    
    console.log("Received message:", message);

    if(message.action===ACTIONS.PAUSE){

        if(speechSynthesis.speaking){
            speechSynthesis.pause();

        }

        return;
    }        
     
    if(message.action===ACTIONS.STOP_TRANSLATION){

        console.log(
            "STOP MESSAGE RECEIVED"
        );

        stopTranslation = true;

        return;
    }   

    if(message.action===ACTIONS.RESUME){

        if(speechSynthesis.paused){

            speechSynthesis.resume();

        }

        return;

    }

    if(message.action===ACTIONS.STOP){

        speechSynthesis.cancel();

        return;

    }

    if(message.action===ACTIONS.SET_SPEED){

        readingRate =
        message.speed;

        chrome.storage.local.set({
            speed: readingRate
        });

        return;

    }
    
    if(message.action===ACTIONS.CLEAR_TRANSLATION){

    document
    .querySelectorAll(".translated-text")
    .forEach(el=>el.remove());

    return;
}

    if(message.action===ACTIONS.TRANSLATE){

    console.log(
        "Translate button pressed"
    );

    stopTranslation = false;

    const paragraphs =
    Array.from(
        document.querySelectorAll(
            ".userstuff p:not(.translated-text)"
        )
    );

    if(paragraphs.length === 0){

        alert(
            "Không tìm thấy nội dung truyện"
        );

        return;

    }

    translateAllParagraphs(
        paragraphs
    ).catch(console.error);

}

    if(message.action===ACTIONS.READ){
        readEnglish();
        return;
    }

if(message.action===ACTIONS.READ_VI){
    
    readVietnamese();
        
    return;
}
}
);