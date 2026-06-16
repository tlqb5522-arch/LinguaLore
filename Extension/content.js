console.log("AO3 Translator content.js loaded");
let stopTranslation = false;
let resumeIndex = 0;
let readingRate = 1.0;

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

        const saved =
        await chrome.storage.local.get(
            "lastIndex"
        );

        resumeIndex =
        saved.lastIndex || 0;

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

            let englishText =
            p.innerText.trim();
            
            const cacheKey =
            location.pathname +
            "_para_" +
            index;

            console.log(
                "RAW:",
                JSON.stringify(englishText)
            );

            if(
                !englishText ||
                englishText.length < 3
            ){
                continue;
            }
            
            let sentences =
            englishText.match(
                /[^.!?]+[.!?]+|[^.!?]+$/g
            ) || [englishText];
            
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

                const cached =
                await chrome.storage.local.get(
                    cacheKey
                );

                if(cached[cacheKey]){

                    console.log(
                        "CACHE HIT:",
                        index
                    );

                    let vi =
                    document.createElement("p");

                    vi.className =
                    "translated-text";

                    vi.innerText =
                    cached[cacheKey];

                    vi.style.color =
                    "#00ff99";

                    vi.style.fontStyle =
                    "italic";

                    vi.style.marginTop =
                    "5px";

                    vi.style.marginBottom =
                    "20px";

                    p.insertAdjacentElement(
                        "afterend",
                        vi
                    );
                    
                    resumeIndex =
                    index + 1;

                    await chrome.storage.local.set({
                        lastIndex:
                        resumeIndex
                    });

                    chrome.runtime.sendMessage(
                        {
                            action:"progress",
                            current:index + 1,
                            total:paragraphs.length
                        },
                        ()=>{}
                    );
                    
                    continue;
                }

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

                let finalTranslation =
                translatedSentences.join(" ");
                
                finalTranslation =
                finalTranslation
                .replace(/"\s+"/g,'" ')
                .replace(/"\./g,'".')
                .replace(/\.\s+"/g,'. "');
                    
                let vi =
                document.createElement("p");
                    
                vi.className =
                "translated-text";
                    
                vi.innerText =
                finalTranslation;

                if(
                    finalTranslation &&
                    finalTranslation.trim()
                ){

                    await chrome.storage.local.set({
                        [cacheKey]:
                        finalTranslation
                    });
                
                }

                vi.style.color =
                "#00ff99";

                vi.style.fontStyle =
                "italic";

                vi.style.marginTop =
                "5px";

                vi.style.marginBottom =
                "20px";

                p.insertAdjacentElement(
                    "afterend",
                    vi
                );

                resumeIndex =
                index + 1;

                await chrome.storage.local.set({
                    lastIndex:
                    resumeIndex
                });

                chrome.runtime.sendMessage(
                    {
                        action:"progress",
                        current:index + 1,
                        total:paragraphs.length
                    },
                    ()=>{
                        
                        if(chrome.runtime.lastError){
                            
                            return;
                        
                        }
                    
                    }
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

        let stories =
        document.querySelectorAll(
            ".userstuff"
        );

        if(stories.length===0){

            alert(
                "Không tìm thấy nội dung truyện"
            );

            return;

        }

        let longest = "";

        stories.forEach(section=>{

            if(
                section.innerText.length >
                longest.length
            ){

                longest =
                section.innerText;

            }

        });

        let text =
        longest;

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

    if(message.action==="readVi"){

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

    return;
}

});