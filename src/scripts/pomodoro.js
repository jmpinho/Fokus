const tabs = document.querySelectorAll(".timer-card__tab");

const page = document.querySelector(".page");

const modeImage = document.querySelector(".banner__image img");

let mode = 1;

tabs.forEach((tab) => {
  tab.addEventListener("click", (event) => {
    console.log("clicou", event.target);

    mode = event.target.dataset.mode;
    console.log("modo", mode);
    page.dataset.mode = mode;

    tabs.forEach((tabs) => {
      tabs.disable = false;
      tabs.classList.remove("timer-card__tab--active");
      tabs.setAttribute("aria-selected", "false");
    });

    const imageModeSrc = `/mode-${mode}.png`;

    modeImage.setAttribute("src", imageModeSrc);

    event.currentTarget.disable = true;
    event.currentTarget.classList.add("timer-card__tab--active");
    event.currentTarget.setAttribute("aria-selected", "true");
  });
});
