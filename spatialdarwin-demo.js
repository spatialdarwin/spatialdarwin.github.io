const caseStudies = [
  {
    id: "tissue",
    title: "Which object is taller?",
    question: "Which is taller, the tissue box or the white ceramic cup?",
    images: ["fig1-view-tissue.webp", "fig1-view-cup.webp"],
    seed: {
      answer: "A. White ceramic cup",
      explanation: "The seed measures the box at roughly 65–70 pixels in one view and the cup at 75–80 pixels in another. It treats those raw pixel heights as comparable without establishing a shared scale across the two photos, so it incorrectly picks the cup."
    },
    evolved: {
      answer: "C. Tissue box",
      explanation: "The evolved harness guides the policy to find a common ruler: the same cabinet-to-counter gap visible in both views. Transferring scale through that shared structure, rather than comparing unrelated pixel heights, reveals that the tissue box is taller.",
      guidance: "Raw pixels and the size of unrelated nearby furniture are not a cross-image ruler. Transfer scale only through a demonstrably identical object, repeated construction unit, shared plane with usable perspective, or reliable common reconstruction..."
    }
  },
  {
    id: "heading",
    title: "Which way is the camera facing?",
    question: "Suppose I am taking the first picture facing north, then in which direction is the camera facing when taking the second picture?",
    options: ["A. Southwest", "B. Northwest", "C. Northeast", "D. Southeast"],
    images: ["fig4-heading-0.webp", "fig4-heading-1.webp", "fig4-heading-2.webp", "fig4-heading-3.webp", "fig4-heading-4.webp"],
    seed: {
      answer: "B. Northwest",
      explanation: "The seed aligns the wrong workstation across views and concludes that the second camera faces northwest. It does not check whether its desk-to-camera direction must be inverted to obtain the camera's viewing direction. No tools are called."
    },
    evolved: {
      answer: "A. Southwest",
      explanation: "The evolved reasoning matches the windows and workstations to locate the empty desk at the southern end of the room. From that desk, the camera lies northeast; the question asks where the camera faces, so the direction is the inverse: southwest. No tools are called.",
      guidance: "For compass questions, construct a tiny local map before choosing an option. Establish the stated north/south axis from the exact named anchor and direction; derive east/west by a 90-degree rotation.\n\nExplicitly sanity-check the inverse vector and left/right conversion."
    }
  },
  {
    id: "motion",
    title: "Is the camera moving?",
    question: "Continuous first-person shooting, in which direction are you moving?",
    options: ["A. Left", "B. Forward", "C. Not moving", "D. Backward"],
    images: ["fig4-motion-0.webp", "fig4-motion-1.webp"],
    seed: {
      answer: "D. Backward",
      explanation: "The seed calls reconstruct, which estimates almost no rotation and only a tiny negative displacement along the viewing axis. Without an appropriate tolerance for such a small estimate, it over-interprets the result as backward camera motion."
    },
    evolved: {
      answer: "C. Not moving",
      explanation: "The evolved harness checks background motion instead of treating the moving cars as evidence of ego-motion. Its motion-flow tool finds 704 inliers and a background scale of 1.0000, supporting virtually no global camera movement even as the traffic changes position.",
      guidance: "For consecutive frames, track the same physical point from the earlier frame to the later frame. Separate global background motion, camera scale change, and foreground residual motion."
    }
  },
  {
    id: "sofa",
    title: "Where are the picture frames?",
    question: "Where are the picture frames in View 2 relative to someone seated on the sofa in View 1?",
    options: ["A. Back left", "B. Directly to the left", "C. Directly behind", "D. Back right"],
    images: ["case-sofa-1.webp", "case-sofa-2.webp"],
    seed: {
      answer: "D. Back right",
      explanation: "The seed accepts the wrong left/right relation from the reconstructed layout. It fails to orient that layout from the seated person's point of view, so it places the picture frames behind-right instead of behind-left."
    },
    evolved: {
      answer: "A. Back left",
      explanation: "The evolved reasoning first establishes which way someone on the sofa faces, then uses the doorway to locate the adjoining area. From the seated observer's frame, the picture frames in that area are behind and to the left.",
      guidance: "Derive forward from the seat geometry, then mentally occupy that pose before assigning left, right, front, or back."
    }
  },
  {
    id: "plate",
    title: "Did the plate move?",
    question: "Did the plate move between these consecutive first-person views?",
    options: ["A. Moved forward", "B. Moved to the right", "C. Not moved", "D. Moved to the left"],
    images: ["case-plate-1.webp", "case-plate-2.webp"],
    seed: {
      answer: "A. Moved forward",
      explanation: "The seed treats two independently lifted 3D plate positions as if they formed a tracked trajectory. Because the first-person viewpoint changes between images, those separate estimates do not establish that the plate itself moved forward."
    },
    evolved: {
      answer: "C. Not moved",
      explanation: "The evolved harness checks source-image crops against a nearby support-surface landmark: the plate remains centered on its placemat in both views. It rejects the unreliable motion fit rather than mistaking a change in viewpoint for plate motion.",
      guidance: "Compare the object with nearby support-surface landmarks after accounting for camera motion. Independent 3D estimates do not establish a trajectory."
    }
  },
  {
    id: "mural",
    title: "Where is the bridge mural?",
    question: "With inward travel through the entry door defined as front, on which side of the door is the bridge mural?",
    options: ["A. Right", "B. Back", "C. Front", "D. Left"],
    images: ["case-mural-1.webp", "case-mural-2.webp", "case-mural-3.webp", "case-mural-4.webp", "case-mural-5.webp"],
    seed: {
      answer: "A. Right",
      explanation: "The seed turns a sequence of camera rotations into a claim about the mural's location, placing it to the right of the entry door. Turning the camera changes what is visible, but does not by itself establish the mural's position relative to the door."
    },
    evolved: {
      answer: "C. Front",
      explanation: "The evolved reasoning fixes the entry door as the origin and inward travel as forward. Matching repeated furniture across the views and checking that they show the same scene places the bridge mural across the room, in front of the door.",
      guidance: "Use target-minus-reference displacement in the stated frame. A panorama turn alone does not locate an object relative to the door."
    }
  },
  {
    id: "sculpture",
    title: "Where is the white basin?",
    question: "Where is the white basin in View 2 relative to the sculpture, with its gaze defined as forward?",
    options: ["A. Left", "B. Directly in front", "C. Front left", "D. Front right"],
    images: ["case-sculpture-1.webp", "case-sculpture-2.webp", "case-sculpture-3.webp"],
    seed: {
      answer: "C. Front left",
      explanation: "The seed uses the camera's left/right directions for a question framed around the sculpture's gaze. The basin appears viewer-left, so it incorrectly assigns the sculpture's left to it."
    },
    evolved: {
      answer: "D. Front right",
      explanation: "The evolved reasoning establishes the sculpture's outward-facing gaze as forward, then checks the two directional components separately. In that subject-centered frame the basin is to the right and somewhat in front, even though it appears on the viewer's left.",
      guidance: "Bind the exact reference and target. Determine forward/back and left/right components separately in the subject's frame."
    }
  },
  {
    id: "building",
    title: "What shape is the building?",
    question: "What overhead shape best matches the entire building on the left of View 1?",
    options: ["A. Circle", "B. Rectangle", "C. Triangle", "D. Square"],
    images: ["case-building-1.webp", "case-building-2.webp"],
    seed: {
      answer: "B. Rectangle",
      explanation: "The seed extrapolates a rectangular footprint from the straight edges of one facade. Those visible edges alone do not describe the entire building, including the angled sides and the boundary that closes its outline."
    },
    evolved: {
      answer: "C. Triangle",
      explanation: "The evolved reasoning traces the whole exterior across both views: the sides converge and meet a closing boundary. It favors those source-image boundaries over a cluttered reconstruction, yielding a triangular overhead footprint.",
      guidance: "Trace the complete requested outline, including angled walls and hidden returns. Clear source boundaries outrank a cluttered reconstruction."
    }
  },
  {
    id: "backpack",
    title: "Where is the sink?",
    question: "Where is the sink relative to the backpack, whose side farthest from the door is defined as front?",
    options: ["A. Directly to the right", "B. Directly in front", "C. Front left", "D. Front right"],
    images: ["case-backpack-1.webp", "case-backpack-2.webp"],
    seed: {
      answer: "B. Directly in front",
      explanation: "The seed notices a lateral offset but dismisses it as a change in camera angle. That drops the leftward component and leaves only 'in front,' despite the question's explicit definition of the backpack's forward direction."
    },
    evolved: {
      answer: "C. Front left",
      explanation: "The evolved reasoning uses the backpack's side farthest from the door as its forward ray, then keeps the left/right displacement separate from the forward/back displacement. The sink is both in front of and left of the backpack in that stipulated frame.",
      guidance: "Write the reference origin, forward ray, and left/right rays explicitly. Do not substitute image-left for object-left."
    }
  },
  {
    id: "doorway",
    title: "Which way is the camera moving?",
    question: "In which direction is the camera moving between these consecutive views?",
    options: ["A. Left", "B. Back", "C. Right", "D. Forward"],
    images: ["case-doorway-1.webp", "case-doorway-2.webp"],
    seed: {
      answer: "A. Left",
      explanation: "The seed interprets a newly revealed side region and reconstructed poses as leftward camera travel. It does not check whether the doorway's two edges and the newly visible recess instead indicate a change in distance."
    },
    evolved: {
      answer: "B. Back",
      explanation: "The evolved reasoning checks both doorway edges: the opening contracts and a near recess becomes visible, consistent with backing away. A weak, ambiguous optical-flow scale does not override those corroborating scene landmarks.",
      guidance: "Newly revealed side surfaces can indicate backing away, not lateral travel. Check both aperture edges and corroborating landmarks."
    }
  },
  {
    id: "outlet",
    title: "What is ahead-right?",
    question: "At the last view, which object is ahead-right of the observer?",
    options: ["A. Power outlet", "B. Door", "C. Carpet", "D. Chair"],
    images: ["case-outlet-1.webp", "case-outlet-2.webp"],
    seed: {
      answer: "D. Chair",
      explanation: "The seed picks the conspicuous chair in the final crop. By restricting attention to that last image, it loses the earlier landmark evidence needed to determine where the other objects lie relative to the final viewpoint."
    },
    evolved: {
      answer: "A. Power outlet",
      explanation: "The evolved reasoning matches the floor and baseboard across views and carries the outlet's wall into the observer's final frame. The outlet is just outside the last crop, but the tracked wall places it ahead and to the right.",
      guidance: "Use the requested time and viewpoint. Track fixed landmarks across views instead of restricting evidence to the last crop."
    }
  }
];

const library = document.getElementById("case-library");
const dropzone = document.getElementById("case-dropzone");
const input = document.getElementById("case-input");
const output = document.getElementById("action-output");
const demo = document.getElementById("action-demo");
const runButton = document.getElementById("action-run");
const harnessInputs = Array.from(document.querySelectorAll('input[name="action-harness"]'));
let selectedCase = null;
let resultVisible = false;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function showPrompt(text) {
  output.removeAttribute("data-result");
  output.replaceChildren(element("p", "", text));
}

function renderResult() {
  const harness = harnessInputs.find((radio) => radio.checked).value;
  const result = selectedCase[harness];
  const top = element("div", "action-result-top");
  top.append(
    element("span", "action-result-label", `${harness === "seed" ? "Seed" : "Evolved"} harness · frozen policy`),
    element("span", `action-verdict action-verdict-${harness}`, harness === "seed" ? "Incorrect" : "Correct")
  );
  const answer = element("h3", "action-answer", result.answer);
  const explanation = element("div", "action-result-detail");
  explanation.append(element("strong", "", "What happened"), element("p", "", result.explanation));
  const contents = [top, answer, explanation];
  if (harness === "evolved") {
    const guidance = element("div", "action-guidance");
    guidance.append(element("strong", "", "Evolved guidance"), element("p", "", result.guidance));
    contents.push(guidance);
  }
  output.dataset.result = harness;
  output.replaceChildren(...contents);
  resultVisible = true;
}

function loadCase(example) {
  selectedCase = example;
  resultVisible = false;
  document.querySelectorAll(".action-card").forEach((card) => {
    card.classList.toggle("is-selected", card.dataset.caseId === example.id);
  });
  const title = element("h3", "action-question", example.question);
  title.tabIndex = -1;
  const images = element("div", "action-images");
  example.images.forEach((filename, index) => {
    const figure = element("figure", "action-image");
    const link = element("a");
    link.href = `assets/${filename}`;
    link.target = "_blank";
    link.rel = "noopener";
    link.setAttribute("aria-label", `Open ${example.title}, view ${index + 1} at full size`);
    const image = element("img");
    image.src = link.href;
    image.alt = `${example.title}: input view ${index + 1} of ${example.images.length}`;
    image.loading = "lazy";
    link.append(image);
    figure.append(link, element("figcaption", "", `View ${index + 1}`));
    images.append(figure);
  });
  const contents = [title, images];
  if (example.options) {
    const options = element("div", "action-options");
    example.options.forEach((option) => options.append(element("span", "", option)));
    contents.push(options);
  }
  input.replaceChildren(...contents);
  dropzone.classList.add("has-case");
  runButton.disabled = false;
  showPrompt("Select a harness and show its recorded answer. Switch harnesses afterward to compare.");
  title.focus({ preventScroll: true });
  if (window.matchMedia("(max-width: 850px)").matches) {
    dropzone.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      block: "start"
    });
  }
}

caseStudies.forEach((example) => {
  const card = element("article", "action-card");
  card.draggable = true;
  card.dataset.caseId = example.id;
  const thumbnail = element("img", "action-card-image");
  thumbnail.src = `assets/${example.images[0]}`;
  thumbnail.alt = "";
  thumbnail.loading = "lazy";
  thumbnail.draggable = false;
  const content = element("div", "action-card-content");
  content.append(
    element("span", "action-card-number", `${example.images.length} input views`),
    element("h3", "", example.title),
    element("p", "", example.question)
  );
  const button = element("button", "action-load", "Load example →");
  button.type = "button";
  button.setAttribute("aria-label", `Load example: ${example.title}`);
  button.addEventListener("click", () => loadCase(example));
  content.append(button);
  card.append(thumbnail, content);
  card.addEventListener("dragstart", (event) => {
    event.dataTransfer.setData("text/plain", example.id);
    event.dataTransfer.effectAllowed = "copy";
    card.classList.add("is-dragging");
  });
  card.addEventListener("dragend", () => card.classList.remove("is-dragging"));
  library.append(card);
});

dropzone.addEventListener("dragover", (event) => {
  event.preventDefault();
  event.dataTransfer.dropEffect = "copy";
  dropzone.classList.add("is-over");
});
dropzone.addEventListener("dragleave", (event) => {
  if (!dropzone.contains(event.relatedTarget)) dropzone.classList.remove("is-over");
});
dropzone.addEventListener("drop", (event) => {
  event.preventDefault();
  dropzone.classList.remove("is-over");
  const example = caseStudies.find((item) => item.id === event.dataTransfer.getData("text/plain"));
  if (example) loadCase(example);
});

harnessInputs.forEach((radio) => radio.addEventListener("change", () => {
  if (!radio.checked) return;
  demo.dataset.harness = radio.value;
  demo.querySelector(".action-flow-harness").textContent = radio.value === "seed" ? "Seed harness" : "Evolved harness";
  if (resultVisible) renderResult();
}));
runButton.addEventListener("click", () => {
  if (selectedCase) renderResult();
});
