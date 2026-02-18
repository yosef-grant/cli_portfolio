type ValidInput = "about" | "help" | "contact" | "past_experience" | "clear";

interface InputModel {
  command: ValidInput;
  output: string;
}

const mainConsole = document.getElementById("cInner") as HTMLDivElement;
const mainWindow = document.getElementById("main") as HTMLDivElement;
const trace = document.getElementById("trace") as HTMLDivElement;
const primaryInput = document.getElementById("commandLine") as HTMLInputElement;

const windowLoadTimer = 4000;
const loadTimer = windowLoadTimer - 200;

const inputPrepend = `<C:/applications/yosef_grant_portfolio> `;

const focusInput = (): void => {
  console.log("focus input!!!");
  primaryInput.focus();
};

const inputLib: InputModel[] = [
  {
    command: "about",
    output: "Running ABOUT.exe",
  },
];

const togglePrimaryInput = (): void => {
  primaryInput.classList.toggle("hide");
};

const updateTrace = (val: string) => {
  const x = document.createElement("p");
  x.textContent = val;
  trace.append(x);
};
const handleInvalidInput = (value: string): void => {
  console.log(
    `"${value}" is not a recognised command!\nType "HELP" to see a list of available commands`,
  );
  updateTrace(
    `${inputPrepend}"${value}" is not a recognised command!\nType "HELP" to see a list of available commands`,
  );
};

const runLoader = (value: ValidInput) => {
  // 1. display empty loading bar

  const loadBarWrapper = document.createElement("div");
  const loadBarElem = document.createElement("div");
  const loadStatus = document.createElement("span");
  loadStatus.textContent = "LOADING";
  loadBarElem.classList.add("loading-bar");
  loadBarWrapper.classList.add("loading-wrapper");
  loadBarWrapper.append(loadBarElem, loadStatus);
  trace.append(loadBarWrapper);

  // 2. animate random portions of the load using % gradients on the elem
  let percentage = 0;

  let loadAnimation = setInterval(() => {
    const randomPercentage = Math.floor(Math.random() * (15 - 1 + 1) + 1);

  
    console.log("random %: ", randomPercentage);
    if (percentage >= 100) {
      console.log("STOPPING ANIMATION");
      clearInterval(loadAnimation);
      loadBarWrapper.removeChild(loadBarElem);
      loadStatus.textContent = `${value.toUpperCase()}.html - Completed loading!`;
      setTimeout(() => {
        updateTrace("Running...");
        setTimeout(() => {
          mainWindow.classList.add("open");
        }, 750);
      }, 250);
    } else {
      percentage + randomPercentage > 100
        ? (percentage += 100 - percentage)
        : (percentage += randomPercentage);
      loadBarElem.style.background = `linear-gradient(
    90deg,
    rgba(255, 255, 255, 1) ${percentage}%,
    rgba(0, 0, 0, 1) ${percentage}%
  )`;
    }
  }, loadTimer / 15);
};

const showWindow = (value: ValidInput) => {
  console.log("currently showing for ", value);
  togglePrimaryInput();
  updateTrace(`Preparing to run ${value.toUpperCase()}.html`);
  runLoader(value);
};

const clearTrace = () => {
  const traceMsgList = trace.querySelectorAll("p");
  traceMsgList.forEach((msg: HTMLParagraphElement) => {
    trace.removeChild(msg);
  });
};

const handleExecute = (e: KeyboardEvent) => {
  const key = e.key;
  if (key === "Enter") {
    const val: string | ValidInput = primaryInput.value.replace(
      inputPrepend,
      "",
    );

    let cmdFunc;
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

const handleInput = (e: Event): void => {
  e.preventDefault();
  const target = e.target as HTMLInputElement;

  if (target) {
    const nVal = target.value;
    if (nVal.includes(inputPrepend)) {
      target.value = nVal;
    } else {
      target.value = inputPrepend;
    }
  }
  return;
};

// * primary function
const run = (): void => {
  primaryInput.value = inputPrepend;
  primaryInput.addEventListener("keypress", (e) => handleExecute(e));
  primaryInput.addEventListener("input", (e) => handleInput(e));
  mainConsole.addEventListener("click", focusInput);
};
run();
