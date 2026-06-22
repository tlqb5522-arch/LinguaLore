console.log("AO3 Translator content.js loaded");
let stopTranslation = false;
let resumeIndex = 0;
let readingRate = 1.0;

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

async function translateSentences(sentences){

    let translatedSentences = [];

    for(const sentence of sentences){

        let response =

        await fetch(
            "http://127.0.0.1:5000/translate",
            {
                method:"POST",
                headers:{
                    "Content-Type":
                    "application/json"
                },
                body:JSON.stringify({
                    text: sentence
                })
            }
        );

        if(!response.ok){

            throw new Error(
                `HTTP ${response.status}`
            );

        }

        let data =

        await response.json();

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

function updateProgress(
    current,
    total
){

    chrome.runtime.sendMessage(
        {
            action:"progress",
            current,
            total
        },
        ()=>{}
    );

}

async function getCachedTranslation(
    cacheKey
){

    const cached =
    await chrome.storage.local.get(
        cacheKey
    );

    return cached[cacheKey];

}

async function saveCachedTranslation(
    cacheKey,
    translation
){

    await chrome.storage.local.set({
        [cacheKey]:
        translation
    });

}

async function getResumeIndex(){

    const saved =
    await chrome.storage.local.get(
        "lastIndex"
    );

    return saved.lastIndex || 0;

}

function createCacheKey(index){

    return (
        location.pathname +
        "_para_" +
        index
    );

}

async function saveResumeIndex(
    index
){

    await chrome.storage.local.set({
        lastIndex:index
    });

}

function getParagraphData(
    paragraph,
    index
){

    let englishText =
    paragraph.innerText.trim();

    const cacheKey =
    location.pathname +
    "_para_" +
    index;

    let sentences =
    englishText.match(
        /[^.!?]+[.!?]+|[^.!?]+$/g
    ) || [englishText];

    return {
        englishText,
        cacheKey,
        sentences
    };

}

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

async function translateParagraph(
    paragraph,
    index
) {

    const cacheKey =
        `${location.pathname}_${index}`;

    const cached =
        await getCachedTranslation(cacheKey);

    if (cached) {

        const translationDiv =
            createTranslationElement(cached);

        paragraph.insertAdjacentElement(
            "afterend",
            translationDiv
        );

        return {
            fromCache: true
        };
    }

    const translatedText =
        await translateSentences(
            paragraph.innerText
        );

    const translationDiv =
        createTranslationElement(
            translatedText
        );

    paragraph.insertAdjacentElement(
        "afterend",
        translationDiv
    );

    await saveCachedTranslation(
        cacheKey,
        translatedText
    );

    return {
        fromCache: false
    };
}

chrome.storage.local.get(
    ["speed"],
    (data)=>{

        if(data.speed){

            readingRate =
            data.speed;

        }

    }
);

chrome.runtime.onMessage.addListener(
(message,sender,response)=>{
    
    console.log("Received message:", message);

    if(message.action==="pause"){

        if(speechSynthesis.speaking){
            speechSynthesis.pause();

        }

        return;
    }        
     
    if(message.action==="stopTranslation"){

        console.log(
            "STOP MESSAGE RECEIVED"
        );

        stopTranslation = true;

        return;
    }   

    if(message.action==="resume"){

        if(speechSynthesis.paused){

            speechSynthesis.resume();

        }

        return;

    }

    if(message.action==="stop"){

        speechSynthesis.cancel();

        return;

    }

    if(message.action==="setSpeed"){

        readingRate =
        message.speed;

        chrome.storage.local.set({
            speed: readingRate
        });

        return;

    }
    
    if(message.action==="clearTranslation"){

    document
    .querySelectorAll(".translated-text")
    .forEach(el=>el.remove());

    return;
}

    if(message.action==="translate"){

    console.log("Translate button pressed");

    stopTranslation = false;

    let paragraphs =
    Array.from(
        document.querySelectorAll(".userstuff p")
    );

    if(paragraphs.length === 0){

        alert("Không tìm thấy nội dung truyện");

        return;

    }

    console.log(
        "Paragraph count:",
        paragraphs.length
    );

    (async()=>{

        resumeIndex =
        await getResumeIndex();

        for(
            let index = resumeIndex;
            index < paragraphs.length;
            index++
        ){
            
            const p =
            paragraphs[index];

            if(stopTranslation){

                alert("Đã dừng dịch");

                return;

            }

            if(
                p.nextElementSibling &&
                p.nextElementSibling.classList.contains(
                    "translated-text"
                )
            ){
                continue;
            }

            const {
                englishText,
                cacheKey,
                sentences
            } =
            getParagraphData(
                p,
                index
            );
            
            console.log(
                "Sentence count:",
                sentences.length
            );
            
            sentences.forEach(
                (s,i)=>{
                    
                    console.log(
                        `Sentence ${i}:`,
                        JSON.stringify(s)
                    );
                
                }
            );

            try{

                console.log(
                    "Translating:",
                    englishText.substring(0,50)
                );

                const cachedTranslation =
                await getCachedTranslation(
                    cacheKey
                );

                if(cachedTranslation){

                    console.log(
                        "CACHE HIT:",
                        index
                    );

                    let vi =
                    createTranslationElement(
                        cachedTranslation
                    );

                    p.insertAdjacentElement(
                        "afterend",
                        vi
                    );
                    
                    resumeIndex =
                    index + 1;

                    await saveResumeIndex(
                        resumeIndex
                    );

                    updateProgress(
                        index + 1,
                        paragraphs.length
                    );
                    
                    continue;
                }

                let finalTranslation =
                await translateSentences(
                    sentences
                );
                
                finalTranslation =
                finalTranslation
                .replace(/"\s+"/g,'" ')
                .replace(/"\./g,'".')
                .replace(/\.\s+"/g,'. "');
                    
                if(
                    finalTranslation &&
                    finalTranslation.trim()
                ){

                    await saveCachedTranslation(
                        cacheKey,
                        finalTranslation
                    );
                
                }

                let vi =
                createTranslationElement(
                    finalTranslation
                );

                p.insertAdjacentElement(
                    "afterend",
                    vi
                );

                resumeIndex =
                index + 1;

                await saveResumeIndex(
                    resumeIndex
                );

                updateProgress(
                    index + 1,
                    paragraphs.length
                );

            }
            catch(error){

                console.error(
                    "TRANSLATE ERROR:",
                    error
                );

            }

        }

        alert(
            "Dịch hoàn tất!"
        );

        chrome.storage.local.remove(
            "lastIndex"
        );

    })();

    return;
}


    if(message.action==="read"){
        readEnglish();
        return;
    }

if(message.action==="readVi"){
    
    readVietnamese();
        
    return;
}
}
);