var main = document.getElementById("cInner");
var primaryInput = document.getElementById("commandLine");
var inputPrepend = "<SYSTEM/yg_portfolio> ";
var focusInput = function () {
    console.log("focus input!!!");
    primaryInput.focus();
};
var inputLib = [
    {
        command: "about",
        output: "Running ABOUT.exe",
    },
];
var handleInvalidInput = function (value) {
    console.log("".concat(value, " is not a recognised command!"));
};
var show = function (value) {
    console.log("currently showing for ", value);
};
var handleExecute = function (e) {
    var key = e.key;
    if (key === "Enter") {
        var val = primaryInput.value;
        var cmdFunc = void 0;
        switch (val) {
            case "about":
            case "contact":
            case "help":
            case "past_experience":
                cmdFunc = show(val);
                break;
            default:
                cmdFunc = handleInvalidInput(val);
                break;
        }
    }
    else {
        console.log("no ENTER key - 0 execution");
    }
    return;
};
// * respond to input with output
// * invalid input should get error response
var handleInput = function (e) {
    e.preventDefault();
    var target = e.target;
    console.log("here is target: ", target);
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
    main.addEventListener("click", focusInput);
};
run();
//# sourceMappingURL=index.js.map