console.log("AO3 Translator content.js loaded");
let stopTranslation = false;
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

        const BATCH_SIZE = 3;

for(
    let i = 0;
    i < paragraphs.length;
    i += BATCH_SIZE
){

    if(stopTranslation){

        alert("Đã dừng dịch");

        break;
    }

    let batch =
    Array.from(paragraphs)
    .slice(i,i+BATCH_SIZE);

    let texts = [];

    batch.forEach(p=>{

        if(
            p.nextElementSibling &&
            p.nextElementSibling.classList.contains(
                "translated-text"
            )
        ){
            return;
        }

        let englishText =
        p.innerText.trim();

        if(
            englishText &&
            englishText.length >= 3
        ){
            texts.push(englishText);
        }

    });

    if(texts.length===0){

        continue;

    }

    try{

        let combinedText =
        texts.join("\n[[[AO3_SEPARATOR]]]\n");

        console.log(
            "Preparing fetch...",
            combinedText.length
        );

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
                    text:combinedText
                })
            }
        );

        console.log(
    "Fetch response status:",
    response.status
);

if(!response.ok){

    throw new Error(
        `HTTP ${response.status}`
    );

}

const rawText =
await response.text();

console.log(
    "Raw response:",
    rawText
);

let data =
JSON.parse(rawText);

console.log(
    "Parsed JSON:",
    data
);

console.log(
    "Contains SEP:",
    data.translation.includes("[[[AO3_SEPARATOR]]]")
);

let translatedParts =
data.translation.split(
    "[[[AO3_SEPARATOR]]]"
);

console.log(
    "Parts:",
    translatedParts.length
);

console.log(
    "Batch:",
    batch.length
);

        translatedParts.forEach(
            (translated,index)=>{

                let p =
                batch[index];

                if(!p){

                    return;

                }

                let vi =
                document.createElement("p");

                vi.className =
                "translated-text";

                vi.innerText =
                translated.trim();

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

            }
        );

    }
    catch(error){

        console.error("TRANSLATE ERROR:",error);
    }

}

        alert(
            "Dịch hoàn tất!"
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

});