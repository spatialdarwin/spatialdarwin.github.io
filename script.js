const storyVideo = document.getElementById("story-video");
const storySteps = Array.from(document.querySelectorAll(".story-step"));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canAutoplay = !reduceMotion && !navigator.connection?.saveData;

const copyCitation = document.getElementById("copy-citation");
if (copyCitation) {
  copyCitation.hidden = false;
  copyCitation.addEventListener("click", async () => {
    const text = document.querySelector("#bibtex code").textContent.trim();
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      const field = document.createElement("textarea");
      field.value = text;
      field.style.cssText = "position:fixed;opacity:0";
      document.body.append(field);
      field.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      } finally {
        field.remove();
        copyCitation.focus({ preventScroll: true });
      }
    }
    document.getElementById("citation-status").textContent = copied
      ? "BibTeX copied."
      : "Copy unavailable. Select the citation text and copy it manually.";
  });
}

const frameworkPhases = document.querySelectorAll(".framework-phase");
if (!reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  frameworkPhases.forEach((phase) => {
    phase.classList.add("is-animating");
    observer.observe(phase);
  });
}

if (!reduceMotion && "IntersectionObserver" in window) {
  const plots = Array.from(document.querySelectorAll(".gain-plot"));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.25 });
  plots.forEach((plot) => {
    plot.classList.add("is-animating");
    observer.observe(plot);
  });
}

function updateStoryStep() {
  const active = storySteps.reduce((last, step, index) =>
    storyVideo.currentTime >= Number(step.dataset.time) ? index : last, 0);
  storySteps.forEach((step, index) => {
    if (index === active) step.setAttribute("aria-current", "true");
    else step.removeAttribute("aria-current");
  });
}

storySteps.forEach((step) => {
  step.addEventListener("click", () => {
    const start = Number(step.dataset.time);
    storyVideo.currentTime = start ? start + 0.35 : 0;
    storyVideo.play().catch(() => {});
    updateStoryStep();
  });
});
document.getElementById("story-replay").addEventListener("click", () => {
  storyVideo.currentTime = 0;
  storyVideo.play().catch(() => {});
  updateStoryStep();
});
storyVideo.addEventListener("timeupdate", updateStoryStep);
storyVideo.addEventListener("seeked", updateStoryStep);

if ("IntersectionObserver" in window) {
  let inView = false;
  let userPaused = false;
  storyVideo.addEventListener("pause", () => {
    if (inView) userPaused = true;
  });
  storyVideo.addEventListener("play", () => { userPaused = false; });
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (!inView) storyVideo.pause();
    else if (canAutoplay && !userPaused) storyVideo.play().catch(() => {});
  }, { threshold: 0.4 }).observe(storyVideo);
}
