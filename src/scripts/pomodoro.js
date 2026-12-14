import { resetTimer } from "./timer";

const tabs = document.querySelectorAll(".timer-card__tab");

const page = document.querySelector(".page");

const modeImage = document.querySelector(".banner img");

const bannerTitleText = document.querySelector(".banner__title--text");
const bannerTitleHighlight = document.querySelector(
  ".banner__title--highlight"
);

let mode = 1;

const contexto = {
  1: {
    title: "Otimize sua produtividade, ",
    highlight: "foque no que importa",
  },
  2: {
    title: "Que tal dar uma respirada? ",
    highlight: "Faça uma pausa curta",
  },
  3: {
    title: "Hora de voltar à superfície. ",
    highlight: "Paça uma pausa longa",
  },
};

tabs.forEach((tab) => {
  tab.addEventListener("click", (event) => {
    console.log("clicou", event.target);

    mode = event.currentTarget.dataset.mode;
    console.log("modo", mode);
    page.dataset.mode = mode;

    tabs.forEach((tab) => {
      tab.disabled = false;
      tab.classList.remove("timer-card__tab--active");
      tab.setAttribute("aria-selected", "false");
    });

    const imageModeSrc = `/mode-${mode}.png`;

    const modeContext = contexto[mode];

    bannerTitleText.textContent = modeContext.title;
    bannerTitleHighlight.textContent = modeContext.highlight;

    modeImage.setAttribute("src", imageModeSrc);
    resetTimer(mode);

    event.currentTarget.disabled = true;
    event.currentTarget.classList.add("timer-card__tab--active");
    event.currentTarget.setAttribute("aria-selected", true);
  });
});
