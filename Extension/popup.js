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
    .getElementById("backBtn")
    .addEventListener(
        "click",
        backToMain
    );

document
.getElementById(
    "exportReportsBtn"
)
.addEventListener(
    "click",
    exportReports
);

document
.getElementById(
    "exportReportsBtn"
)
.addEventListener(
    "click",
    exportReports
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

async function viewReports(){

    document
    .getElementById("mainView")
    .classList.add("hidden");

    document
    .getElementById("reportView")
    .classList.add("active");

    const {
        translationReports = []
    } =
    await chrome.storage.local.get(
        "translationReports"
    );

    await updateReportCount();

    const reportList =
    document.getElementById(
        "reportList"
    );

reportList.innerHTML = "";

for (const report of translationReports) {

    const item =
        document.createElement("div");

    item.innerHTML = `
    <strong>Paragraph:</strong>
    ${report.paragraphIndex}

    <br><br>

    <strong>Issue:</strong>
    ${report.issue || "(no issue)"}

    <br><br>

    <strong>English:</strong>

    <br>

    ${report.english || "(missing english)"}

    <br><br>

    <strong>Vietnamese:</strong>

    <br>

    ${report.vietnamese || "(missing vietnamese)"}

    <hr>
`;

const deleteButton =
    document.createElement("button");

deleteButton.innerText = "Delete";

deleteButton.addEventListener(
    "click",
    async () => {

        const newReports =
            translationReports.filter(
                current =>
                    current.id !== report.id
            );

        await chrome.storage.local.set({
            translationReports: newReports
        });

        await updateReportCount();

        await viewReports();

    }
);

    item.appendChild(deleteButton);

    reportList.appendChild(item);

}

}

function backToMain() {

    document
        .getElementById("reportView")
        .classList.remove("active");

    document
        .getElementById("mainView")
        .classList.remove("hidden");

}

async function exportReports() {

    const {
        translationReports = []
    } =
    await chrome.storage.local.get(
        "translationReports"
    );

    const blob =
        new Blob(
            [
                JSON.stringify(
                    translationReports,
                    null,
                    2
                )
            ],
            {
                type:
                "application/json"
            }
        );

    const url =
        URL.createObjectURL(blob);

    const a =
        document.createElement("a");

    a.href =
        url;

    a.download =
        "translation_reports.json";

    a.click();

    URL.revokeObjectURL(url);

}

async function updateReportCount(){

    const {
        translationReports = []
    } =
    await chrome.storage.local.get(
        "translationReports"
    );

    document
    .getElementById(
        "reportCount"
    )
    .innerText =
    translationReports.length;

}

updateReportCount();