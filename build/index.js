var mainConsole = document.getElementById("cInner");
var mainWindow = document.getElementById("main");
var trace = document.getElementById("trace");
var primaryInput = document.getElementById("commandLine");
var windowLoadTimer = 4000;
var loadTimer = windowLoadTimer - 200;
var inputPrepend = "<C:/applications/yosef_grant_portfolio> ";
var focusInput = function () {
    console.log("focus input!!!");
    primaryInput.focus();
};
var inputLib = [
    {
        command: "about",
        output: "Running ABOUT.html",
    },
];
var togglePrimaryInput = function (delay) {
    if (delay) {
        setTimeout(function () {
            primaryInput.classList.toggle("hide");
        }, delay);
    }
    else {
        primaryInput.classList.toggle("hide");
    }
    if (!primaryInput.classList.contains("hide")) {
        focusInput();
    }
    return;
};
var updateTrace = function (val) {
    var x = document.createElement("p");
    x.textContent = val;
    trace.append(x);
};
var handleInvalidInput = function (value) {
    console.log("\"".concat(value, "\" is not a recognised command!\nType \"HELP\" to see a list of available commands"));
    updateTrace("".concat(inputPrepend, "\"").concat(value, "\" is not a recognised command!\nType \"HELP\" to see a list of available commands"));
};
var runLoader = function (value) {
    // 1. display empty loading bar
    var loadBarWrapper = document.createElement("div");
    var loadBarElem = document.createElement("div");
    // * spinner contained inside loadBar
    var loadBarSpinner = document.createElement("span");
    loadBarSpinner.textContent = "/";
    var loadStatus = document.createElement("span");
    loadStatus.classList.add("loading-status");
    loadStatus.textContent = "LOADING";
    loadStatus.append(loadBarSpinner);
    loadBarElem.classList.add("loading-bar");
    loadBarWrapper.classList.add("loading-wrapper");
    loadBarWrapper.append(loadBarElem, loadStatus);
    trace.append(loadBarWrapper);
    // 2. animate random portions of the load using % gradients on the elem
    var percentage = 0;
    var loadMsgOne = false;
    var loadMsgTwo = false;
    var loadMsgThree = false;
    var loadAnimation = setInterval(function () {
        var randomPercentage = Math.floor(Math.random() * (15 - 1 + 1) + 1);
        console.log("random %: ", randomPercentage);
        if (percentage >= 100) {
            console.log("STOPPING ANIMATION");
            clearInterval(loadAnimation);
            trace.removeChild(loadBarWrapper);
            updateTrace("".concat(value.toUpperCase(), ".html - Completed loading!"));
            setTimeout(function () {
                updateTrace("Running...");
                setTimeout(function () {
                    windowInit(value);
                }, 750);
            }, 250);
        }
        else if (percentage + randomPercentage > 100) {
            percentage += 100 - percentage;
        }
        else {
            percentage += randomPercentage;
            (percentage <= 20 && !loadMsgOne) && (updateTrace("Parsing markup..."), loadMsgOne = true);
            ((percentage >= 50) && !loadMsgTwo) && (updateTrace("Applying styles..."), loadMsgTwo = true);
            ((percentage >= 75) && !loadMsgThree) && (updateTrace("Loading scripts..."), loadMsgThree = true);
        }
        loadBarElem.style.background = "linear-gradient(\n    90deg,\n    rgba(255, 255, 255, 1) ".concat(percentage, "%,\n    rgba(0, 0, 0, 1) ").concat(percentage, "%\n  )");
    }, loadTimer / 15);
};
var fetchWindowContent = function (category) {
    var templates = document.querySelector("#templates");
    var targetTemplate = templates.querySelector(".template-".concat(category));
    return targetTemplate.innerHTML;
};
var windowInit = function (category) {
    var taskbar = mainWindow.querySelector(".taskbar");
    var windowTitle = taskbar.querySelector("#tbTitle"); // ! getElementById causes type error
    var closeBtn = taskbar.querySelector("button#windowClose");
    windowTitle.textContent = "".concat(category, ".html");
    var main = mainWindow.querySelector("#mainContent");
    main.innerHTML = fetchWindowContent(category);
    main.classList.toggle(category);
    mainWindow.classList.add("open");
    var handleExit = function () {
        closeBtn.removeEventListener("click", handleExit);
        updateTrace("Terminating ".concat(category.toUpperCase(), ".html. Please wait..."));
        setTimeout(function () {
            mainWindow.classList.remove("open");
            mainWindow.classList.add("close");
            windowTitle.textContent = "";
        }, 250);
        setTimeout(function () {
            mainWindow.classList.remove("close");
            updateTrace("".concat(category.toUpperCase(), ".html shut down successfully!"));
        }, 500);
        setTimeout(function () {
            togglePrimaryInput();
        }, 1000);
    };
    closeBtn.addEventListener("click", handleExit);
    return;
};
var showWindow = function (value) {
    console.log("currently showing for ", value);
    togglePrimaryInput();
    updateTrace("Preparing to run ".concat(value.toUpperCase(), ".html"));
    runLoader(value);
};
var clearTrace = function () {
    var traceMsgList = trace.querySelectorAll("p");
    traceMsgList.forEach(function (msg) {
        trace.removeChild(msg);
    });
};
var handleExecute = function (e) {
    var key = e.key;
    if (key === "Enter") {
        var val = primaryInput.value.replace(inputPrepend, "");
        var cmdFunc = void 0;
        switch (val) {
            case "about":
            case "contact":
            case "help":
            case "past_experience":
                cmdFunc = showWindow(val);
                break;
            case "clear":
                cmdFunc = clearTrace();
                break;
            default:
                cmdFunc = handleInvalidInput(val);
                break;
        }
        primaryInput.value = inputPrepend;
    }
    return;
};
// * respond to input with output
// * invalid input should get error response
var handleInput = function (e) {
    e.preventDefault();
    var target = e.target;
    if (target) {
        var nVal = target.value;
        if (nVal.includes(inputPrepend)) {
            target.value = nVal;
        }
        else {
            target.value = inputPrepend;
        }
    }
    return;
};
// * primary function
var run = function () {
    primaryInput.value = inputPrepend;
    primaryInput.addEventListener("keypress", function (e) { return handleExecute(e); });
    primaryInput.addEventListener("input", function (e) { return handleInput(e); });
    mainConsole.addEventListener("click", focusInput);
};
run();
//# sourceMappingURL=index.js.map