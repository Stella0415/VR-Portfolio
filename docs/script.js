const topicList = document.querySelector("#topic-list");
const projectList = document.querySelector("#project-list");
const filtersRoot = document.querySelector("#filters");

const renderTopics = () => {
  topicList.innerHTML = "";
  portfolioData.methods.forEach((item) => {
    const tag = document.createElement("span");
    tag.className = "topic";
    tag.textContent = item;
    topicList.append(tag);
  });
};

const renderDemoShowcase = (demos = []) => {
  if (!demos.length) {
    return "";
  }

  return `
    <section class="demo-showcase">
      <div class="demo-showcase-head">
        <p class="card-kicker">Project Media</p>
        <h4 class="demo-showcase-title">Selected interactions, scenes, and outputs</h4>
      </div>
      <div class="demo-grid">
        ${demos
          .map(
            (demo) => `
              <article class="demo-card">
                <div class="demo-media">
                  ${demo.type === "image"
                    ? `<img src="${demo.src}" alt="${demo.title}" loading="lazy" />`
                    : `<video autoplay muted loop playsinline preload="metadata" poster="${demo.poster || ""}">
                        <source src="${demo.src}" type="video/mp4" />
                      </video>`}
                </div>
                <div class="demo-copy">
                  <p class="demo-index">${demo.index}</p>
                  <h5 class="demo-title">${demo.title}</h5>
                  <p class="demo-text">${demo.text}</p>
                </div>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
};

const renderProjects = (filterKey = "all") => {
  const visibleProjects =
    filterKey === "all"
      ? portfolioData.projects
      : portfolioData.projects.filter((project) => project.category === filterKey);

  projectList.innerHTML = visibleProjects
    .map(
      (project) => `
        <article class="project-card" id="${project.slug}">
          <div class="project-meta">
            <div>
              <p class="project-label">${project.label}</p>
              <h3 class="project-title">${project.title}</h3>
            </div>
            <p class="project-summary">${project.summary}</p>
            <div class="project-facts">
              <div class="fact">
                <strong>Role</strong>
                <span>${project.role}</span>
              </div>
              <div class="fact">
                <strong>Context</strong>
                <span>${project.period}</span>
              </div>
            </div>
            <div class="tag-row">
              ${project.tools.map((tool) => `<span class="tag">${tool}</span>`).join("")}
            </div>
          </div>
          <div class="project-body">
            <p class="project-description">${project.description}</p>
            <ul class="bullet-list">
              ${project.highlights.map((item) => `<li>${item}</li>`).join("")}
            </ul>
            ${renderDemoShowcase(project.demos)}
          </div>
        </article>
      `,
    )
    .join("");
};

const renderFilters = () => {
  filtersRoot.innerHTML = "";
  portfolioData.filters.forEach((filter, index) => {
    const button = document.createElement("button");
    button.className = `filter-button${index === 0 ? " is-active" : ""}`;
    button.type = "button";
    button.textContent = filter.label;
    button.dataset.filter = filter.key;
    button.addEventListener("click", () => {
      document
        .querySelectorAll(".filter-button")
        .forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      renderProjects(filter.key);
    });
    filtersRoot.append(button);
  });
};

renderTopics();
renderFilters();
renderProjects();
