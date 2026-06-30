function sendAction(action, extra = {}) {

    chrome.tabs.query(
        {
            active: true,
            currentWindow: true
        },
        (tabs) => {

            chrome.tabs.sendMessage(
                tabs[0].id,
                {
                    action,
                    ...extra
                }
            );

        }
    );

}

const speedSelect =
document.getElementById("speedSelect");

chrome.runtime.onMessage.addListener(
(message)=>{

    if(message.action==="progress"){

        document
        .getElementById("progress")
        .innerText =
        `Đã dịch ${message.current}/${message.total}`;

    }

});

chrome.storage.local.get(
    ["speed"],
    (data)=>{

        if(data.speed){

            speedSelect.value =
            data.speed;

        }

    }
);

speedSelect.addEventListener(
    "change",
    (e)=>{

        let speed =
        parseFloat(e.target.value);

        chrome.storage.local.set({
            speed: speed
        });

        sendAction(
            "setSpeed",
            {
                speed: speed
            }
        );

    }
);

document
.getElementById("readVi")
.addEventListener(
    "click",
    ()=>{
        chrome.tabs.query(
            {
                active:true,
                currentWindow:true
            },
            tabs=>{
                chrome.tabs.sendMessage(
                    tabs[0].id,
                    {
                        action:"readVi"
                    }
                );
            }
        );
    }
);

document.getElementById("readBtn")
.addEventListener("click",()=>{

    sendAction("read");

});

document.getElementById("pauseBtn")
.addEventListener("click",()=>{

    sendAction("pause");

});

document.getElementById("resumeBtn")
.addEventListener("click",()=>{

    sendAction("resume");

});

document.getElementById("stopBtn")
.addEventListener("click",()=>{

    sendAction("stop");

});

document.getElementById("translateBtn")
.addEventListener("click",()=>{

    sendAction("translate");

});

document.getElementById("clearBtn")
.addEventListener("click",()=>{

    sendAction("clearTranslation");

});        

document.getElementById("stopTranslateBtn")
.addEventListener("click",()=>{

    console.log("STOP BUTTON CLICKED");

    sendAction("stopTranslation");

});

 document
.getElementById(
    "resetProgressBtn"
)
.addEventListener(
    "click",
    async()=>{

        console.log("RESET CLICKED");

        await chrome.storage.local.remove(
            "lastIndex"
        );

        alert(
            "Đã reset tiến trình dịch"
        );

    }
);

document
.getElementById(
    "viewReports"
)
.addEventListener(
    "click",
    viewReports
);

document
.getElementById(
    "clearCacheBtn"
)
.addEventListener(
    "click",
    async()=>{

        console.log("CACHE CLICKED");

        const allData =
        await chrome.storage.local.get(
            null
        );

        const keysToDelete =
        Object.keys(allData)
        .filter(
            key =>
            key !== "lastIndex"
        );

        await chrome.storage.local.remove(
            keysToDelete
        );

        alert(
            "Đã xóa cache bản dịch"
        );

    }
);