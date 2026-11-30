const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

if (/\bFirefox\//i.test(navigator.userAgent)) {
  document.documentElement.dataset.browser = "firefox";
  const installLabels = document.querySelectorAll("[data-install-label]");
  const alternateInstall = document.querySelector("[data-alternate-install]");
  const chromeInstall = installLabels[0]?.closest("a");
  const firefoxUrl = "https://addons.mozilla.org/en-US/firefox/addon/dancing-taco/";

  if (alternateInstall && chromeInstall) {
    alternateInstall.href = chromeInstall.href;
    alternateInstall.textContent = "Also available for Chrome";
  }

  for (const label of installLabels) {
    const link = label.closest("a");
    link.href = firefoxUrl;
    const icon = link.querySelector(".chrome-icon");
    if (icon) {
      icon.src = "/assets/firefox-icon.png";
      icon.classList.replace("chrome-icon", "firefox-icon");
    }
    label.textContent = "Add to Firefox";
  }
}

const announcement = document.querySelector(".site-announcement");
const firstSection = document.querySelector("main > section, main .section-head");
if (announcement && firstSection) {
  const updateAnnouncement = () => {
    const sectionEnd = firstSection.getBoundingClientRect().bottom;
    announcement.classList.toggle("is-dismissed", sectionEnd <= announcement.offsetHeight);
  };

  updateAnnouncement();
  window.addEventListener("scroll", updateAnnouncement, { passive: true });
  window.addEventListener("resize", updateAnnouncement);
}

const revealEls = Array.from(document.querySelectorAll(".reveal"));
const welcomePointer = document.querySelector(".welcome-pointer");
const welcomeHero = document.querySelector(".welcome-hero");
if (welcomePointer && welcomeHero && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(([entry]) => {
    welcomePointer.hidden = !entry.isIntersecting;
  });
  observer.observe(welcomeHero);
}
if (revealEls.length) {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const staggerEls = Array.from(document.querySelectorAll(".stagger"));
  for (const el of staggerEls) {
    const children = Array.from(el.children);
    children.forEach((child, index) => {
      child.style.setProperty("--stagger-i", String(index));
    });
  }

  if (prefersReduced) {
    for (const el of revealEls) el.classList.add("is-visible");
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 }
    );

    for (const el of revealEls) io.observe(el);
  }
}

const settingsSection = document.getElementById("settings");
const settingsToggle = document.querySelector("[data-settings-toggle]");
if (settingsSection && settingsToggle instanceof HTMLButtonElement) {
  const setEnabled = (enabled) => {
    settingsSection.dataset.enabled = enabled ? "true" : "false";
    settingsSection.classList.toggle("settings-off", !enabled);
    settingsToggle.classList.toggle("is-on", enabled);
    settingsToggle.setAttribute("aria-pressed", enabled ? "true" : "false");
  };

  const initialEnabled = settingsSection.dataset.enabled !== "false";
  setEnabled(initialEnabled);

  settingsToggle.addEventListener("click", () => {
    const enabled = settingsSection.dataset.enabled !== "true";
    setEnabled(enabled);
  });
}
