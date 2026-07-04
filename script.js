const programs = {
  catalyst: {
    kicker: "Catalyst Student Development",
    title: "Life skills, leadership and personality development.",
    copy:
      "A comprehensive program focused on building confidence, communication, leadership, critical thinking and personality development through structured, activity-based learning.",
    items: [
      "Confidence building sessions",
      "Communication practice",
      "Leadership and teamwork challenges",
      "Reflection-led habit formation",
    ],
  },
  labz: {
    kicker: "R0 Labz",
    title: "Robotics, coding and electronics through hands-on projects.",
    copy:
      "An innovative STEM program that introduces students to robotics, coding and electronics through practical projects that prepare them for a technology-driven future.",
    items: [
      "Coding and programming",
      "Robotics and electronics",
      "Practical maker projects",
      "Technology confidence for young learners",
    ],
  },
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const cursor = document.querySelector(".cursor-dot");
if (cursor) {
  window.addEventListener("pointermove", (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });

  document.querySelectorAll("a, button, .tilt-card, .image-stage").forEach((element) => {
    element.addEventListener("pointerenter", () => cursor.classList.add("grow"));
    element.addEventListener("pointerleave", () => cursor.classList.remove("grow"));
  });
}

document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -7;
    const rotateY = ((x / rect.width) - 0.5) * 7;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

document.querySelectorAll(".magnetic").forEach((item) => {
  item.addEventListener("pointermove", (event) => {
    const rect = item.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.18;
    item.style.transform = `translate(${x}px, ${y}px)`;
  });

  item.addEventListener("pointerleave", () => {
    item.style.transform = "";
  });
});

const tabs = document.querySelectorAll(".program-tab");
const panel = document.querySelector("#program-panel");
const kicker = document.querySelector("#program-kicker");
const title = document.querySelector("#program-title");
const copy = document.querySelector("#program-copy");
const list = document.querySelector("#program-list");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const program = programs[tab.dataset.program];
    if (!program || tab.classList.contains("active")) return;

    tabs.forEach((item) => {
      item.classList.toggle("active", item === tab);
      item.setAttribute("aria-selected", item === tab ? "true" : "false");
    });

    panel.classList.add("switching");
    window.setTimeout(() => {
      kicker.textContent = program.kicker;
      title.textContent = program.title;
      copy.textContent = program.copy;
      list.innerHTML = program.items.map((item) => `<li>${item}</li>`).join("");
      panel.classList.remove("switching");
    }, 170);
  });
});
