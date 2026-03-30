// Edit Hero Section
const heroForm = document.getElementById("heroForm");
if (heroForm) {
  heroForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const heroDesc = document.getElementById("heroDesc").value;

    if (heroDesc) {
      const descElements = document.querySelectorAll("#home p");
      if (descElements.length > 0) {
        // Update the main description paragraph (usually the longer one)
        for (let i = 0; i < descElements.length; i++) {
          if (descElements[i].innerHTML.length > 50) {
            descElements[i].textContent = heroDesc;
            break;
          }
        }
      }
    }

    // Clear form
    heroForm.reset();
    alert("Hero section updated successfully!");
  });
}

// Edit About
const aboutForm = document.getElementById("aboutForm");
if (aboutForm) {
  aboutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newAbout = document.getElementById("newAbout").value;

    if (newAbout) {
      const aboutSection = document.querySelector("#about p");
      if (aboutSection) aboutSection.textContent = newAbout;
    }

    aboutForm.reset();
    alert("About section updated successfully!");
  });
}

// Add Skill
const skillForm = document.getElementById("skillForm");
if (skillForm) {
  skillForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const sTitle = document.getElementById("sTitle").value;
    const sDesc = document.getElementById("sDesc").value;

    if (sTitle && sDesc) {
      const skillsGrid = document.querySelector("#skills .grid");
      if (skillsGrid) {
        const newCard = document.createElement("div");
        newCard.className = "card";
        newCard.innerHTML = `
          <h3>${sTitle}</h3>
          <p>${sDesc}</p>
        `;
        skillsGrid.appendChild(newCard);
      }
    }

    skillForm.reset();
    alert("Skill added successfully!");
  });
}

// Add Featured Project
const projectForm = document.getElementById("projectForm");
if (projectForm) {
  projectForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const pTitle = document.getElementById("pTitle").value;
    const pDesc = document.getElementById("pDesc").value;
    const pImg = document.getElementById("pImg").value;

    if (pTitle && pDesc) {
      const projectsGrid = document.querySelector("#projects .grid");
      if (projectsGrid) {
        const newProject = document.createElement("div");
        newProject.className =
          "bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300";
        newProject.innerHTML = `
          <div class="h-48 bg-gradient-to-br from-purple-200 to-purple-100 flex items-center justify-center">
            <img
              src="${pImg || ""}"
              alt="${pTitle}"
              class="w-32 h-auto object-contain"
              onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 150%22><rect fill=%22%23f3e8ff%22 width=%22200%22 height=%22150%22/><text x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-size=%2214%22 fill=%22%23581c87%22>${pTitle}</text></svg>'"
            />
          </div>
          <div class="p-6">
            <h3 class="text-black dark:text-white font-bold mb-2">${pTitle}</h3>
            <p class="text-black/70 dark:text-white/70 text-sm mb-4">${pDesc}</p>
            <a href="#" class="text-blue-600 font-medium hover:text-blue-700">Learn More →</a>
          </div>
        `;
        projectsGrid.appendChild(newProject);
      }
    }

    projectForm.reset();
    alert("Project added successfully!");
  });
}

// Search Skills
const skillsSearch = document.getElementById("skillsSearch");
if (skillsSearch) {
  skillsSearch.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const skillCards = document.querySelectorAll("#skillsGrid .card");
    let hasVisibleCards = false;
    skillCards.forEach((card) => {
      const h3 = card.querySelector("h3").textContent.toLowerCase();
      const p = card.querySelector("p").textContent.toLowerCase();
      const isMatch = h3.includes(searchTerm) || p.includes(searchTerm);
      card.style.display = isMatch ? "" : "none";
      if (isMatch) hasVisibleCards = true;
    });
    // Show/hide empty state
    const noSkillsFound = document.getElementById("noSkillsFound");
    if (noSkillsFound) {
      noSkillsFound.classList.toggle("hidden", hasVisibleCards);
    }
  });
}

// Search Projects
const projectsSearch = document.getElementById("projectsSearch");
if (projectsSearch) {
  projectsSearch.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const projectCards = document.querySelectorAll("#projectsGrid > div");
    let hasVisibleCards = false;
    projectCards.forEach((card) => {
      const h3 = card.querySelector("h3");
      const p = card.querySelector("p");
      if (h3 && p) {
        const projectName = h3.textContent.toLowerCase();
        const projectDesc = p.textContent.toLowerCase();
        const isMatch =
          projectName.includes(searchTerm) || projectDesc.includes(searchTerm);
        card.style.display = isMatch ? "" : "none";
        if (isMatch) hasVisibleCards = true;
      }
    });
    // Show/hide empty state
    const noProjectsFound = document.getElementById("noProjectsFound");
    if (noProjectsFound) {
      noProjectsFound.classList.toggle("hidden", hasVisibleCards);
    }
  });
}

// Apply Theme
const themeForm = document.getElementById("themeForm");
if (themeForm) {
  themeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const primaryColor = document.getElementById("primaryColor").value;

    // Apply primary color to all primary color elements
    if (primaryColor) {
      document.documentElement.style.setProperty(
        "--primary-color",
        primaryColor,
      );

      // Update primary color buttons
      document.querySelectorAll(".btn--blue").forEach((el) => {
        el.style.backgroundColor = primaryColor;
      });

      // Update primary color text
      document.querySelectorAll(".text-blue-600").forEach((el) => {
        el.style.color = primaryColor;
      });

      // Update card headings and links
      document.querySelectorAll(".card h3, .eventCard h5").forEach((el) => {
        el.style.color = primaryColor;
      });
      document.querySelectorAll(".card a").forEach((el) => {
        el.style.color = primaryColor;
      });

      // Update primary color backgrounds
      document.querySelectorAll(".bg-blue-500, .bg-blue-600").forEach((el) => {
        el.style.backgroundColor = primaryColor;
      });

      // Update SVG stroke colors
      document.querySelectorAll('svg[stroke="#2563eb"]').forEach((el) => {
        el.setAttribute("stroke", primaryColor);
      });

      // Update span text (like Welcome to my portfolio)
      document.querySelectorAll("span.text-blue-600").forEach((el) => {
        el.style.color = primaryColor;
      });
    }

    themeForm.reset();
    alert("Theme applied successfully!");
  });
}

// Generic Edit Function
function handleEdit(button) {
  const card = button.closest("[data-editable]");
  if (!card) return;

  const h3 = card.querySelector("h3");
  const p = card.querySelector("p");

  if (!h3 || !p) return;

  const currentName = h3.textContent.trim();
  const currentDesc = p.textContent.trim();
  const itemType = card.dataset.itemType || "item";

  const newName = prompt(`Edit ${itemType} name:`, currentName);
  if (newName === null || newName.trim() === "") return;

  const newDesc = prompt(`Edit ${itemType} description:`, currentDesc);
  if (newDesc === null || newDesc.trim() === "") return;

  h3.textContent = newName;
  p.textContent = newDesc;

  // Show visual feedback
  card.style.opacity = "0.7";
  setTimeout(() => {
    card.style.opacity = "1";
  }, 200);
}

// Generic Delete Function
function handleDelete(button) {
  const card = button.closest("[data-editable]");
  if (!card) return;

  const itemType = card.dataset.itemType || "item";

  if (confirm(`Are you sure you want to delete this ${itemType}?`)) {
    card.style.opacity = "0";
    card.style.transform = "scale(0.95)";
    setTimeout(() => {
      card.remove();
    }, 300);
  }
}

// Legacy support - redirect old function names to new ones
const editSkill = handleEdit;
const deleteSkill = handleDelete;
const editProject = handleEdit;
const deleteProject = handleDelete;
