const screens = [...document.querySelectorAll("[data-screen]")];
const buttons = [...document.querySelectorAll("[data-screen-target]")];

function showScreen(name) {
  const selected = screens.find((screen) => screen.dataset.screen === name);

  if (!selected) {
    return;
  }

  for (const screen of screens) {
    screen.hidden = screen !== selected;
  }

  for (const button of buttons) {
    const isNavigation = button.classList.contains("nav-button");
    const isCurrent = button.dataset.screenTarget === name;

    if (isNavigation) {
      button.classList.toggle("is-current", isCurrent);

      if (isCurrent) {
        button.setAttribute("aria-current", "page");
      } else {
        button.removeAttribute("aria-current");
      }
    }
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

for (const button of buttons) {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    showScreen(button.dataset.screenTarget);
  });
}
