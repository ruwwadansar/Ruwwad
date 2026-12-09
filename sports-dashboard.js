
(() => {
  const d = window.RUWWAD_SPORTS || {
    groups: [],
    points: { first: 5, second: 3, third: 1 },
    events: []
  };

  const $ = id => document.getElementById(id);
  const medals = { 1: "🥇", 2: "🥈", 3: "🥉" };

  const esc = value =>
    String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  const groupPoints = { first: 10, second: 5, third: 3 };
  const done = d.events
  .filter(event => event.status === "finished")
  .reverse();

  // Individual events use 5:3:1.
  // Group events use 10:5:3 unless custom points are supplied.
  const getPoints = event =>
    event.points || (
      event.resultType === "group"
        ? groupPoints
        : d.points
    );

  // Calculate group standings from all completed events.
  const scores = Object.fromEntries(
    d.groups.map(group => [group.name, 0])
  );

  done.forEach(event => {
  const points = getPoints(event);

  (event.winners || []).forEach(winner => {
    // Group events store the group name in winner.name.
    // Individual events store it in winner.group.
    const group = event.resultType === "group"
      ? (winner.group || winner.name)
      : winner.group;

    const placeKey = ["", "first", "second", "third"][
      Number(winner.place)
    ];

    if (scores[group] !== undefined && placeKey) {
      scores[group] += Number(points[placeKey] || 0);
    }
  });
});

  const ranked = [...d.groups].sort(
    (a, b) => scores[b.name] - scores[a.name]
  );

  const total = Object.values(scores).reduce((sum, value) => sum + value, 0);

  const stat = (number, label) =>
    `<div class="sports-stat"><strong>${number}</strong><span>${label}</span></div>`;

  // Top statistics.
  $("pageStats").innerHTML =
    stat(d.events.length, "Total sports items") +
    stat(done.length, "Completed") +
    stat(d.totalStudents || "—", "Total students");

  // Render the winners of one event.
  
const podium = event => {
  if (!(event.winners || []).length) {
    return '<p class="sports-no-result">Results will be added after the event.</p>';
  }

  const isGroup = event.resultType === "group";

  return [1, 2, 3].map(place => {
    const winner = event.winners.find(
      item => Number(item.place) === place
    );

    if (!winner) return "";

    const groupName = isGroup
      ? (winner.group || winner.name)
      : winner.group;

    const groupClass = ({
      blue: "group-blue",
      red: "group-red",
      green: "group-green",
      white: "group-white"
    })[String(groupName || "").trim().toLowerCase()] || "";

    const winnerName = isGroup
      ? `${esc(groupName)} Group`
      : esc(winner.name);

    const subLabel = isGroup
      ? "Group"
      : `${esc(winner.group)} Group`;

    return `
      <div class="sports-winner ${["", "first", "second", "third"][place]} ${groupClass}">
        <span class="sports-medal">${medals[place]}</span>
        <div>
          <strong>${winnerName}</strong>
          <small>${subLabel}</small>
        </div>
      </div>
    `;
  }).join("");
};


  // Event card.
  const eventCard = event => {
    const isFinished = event.status === "finished";
    const points = getPoints(event);
    const pointText = `${points.first}:${points.second}:${points.third}`;

    return `
      <article class="sports-event-card"
        data-event="${esc(event.name).toLowerCase()}">

        <div class="sports-event-top">
          <h3>${esc(event.name)}</h3>
          <span class="sports-status ${isFinished ? "finished" : ""}">
            ${isFinished ? "FINISHED" : "UPCOMING"}
          </span>
        </div>

        <div class="sports-podium">
          ${isFinished
            ? podium(event)
            : '<p class="sports-no-result">Event results will be published here.</p>'
          }
        </div>

        ${isFinished
          ? `<p class="sports-result-points">POINTS: ${pointText}</p>`
          : ""
        }
      </article>
    `;
  };

  // Show upcoming events first, followed by latest completed results.
const individualEvents = [
  ...d.events.filter(event =>
    event.resultType !== "group" && event.status !== "finished"
  ),
  ...done.filter(event => event.resultType !== "group")
];

const groupEvents = [
  ...d.events.filter(event =>
    event.resultType === "group" && event.status !== "finished"
  ),
  ...done.filter(event => event.resultType === "group")
];

$("individualEventGrid").innerHTML =
  individualEvents.map(eventCard).join("");

$("groupEventGrid").innerHTML =
  groupEvents.map(eventCard).join("");

$("individualEmpty").style.display =
  individualEvents.length ? "none" : "block";

$("groupEmpty").style.display =
  groupEvents.length ? "none" : "block";

$("emptyNote").style.display =
  d.events.length ? "none" : "block";
  // Live Standing donut chart.
  let angle = 0;

  const stops = d.groups.map(group => {
    const size = total ? scores[group.name] / total * 360 : 90;
    const start = angle;
    angle += size;
    return `${group.color} ${start}deg ${angle}deg`;
  });

  $("groupDonut").style.background =
    `conic-gradient(${stops.join(",")})`;

  $("leadingGroup").textContent =
    total && ranked.length ? ranked[0].name.toUpperCase() : "—";

  $("leadingPoints").textContent =
    `${total && ranked.length ? scores[ranked[0].name] : 0} POINTS`;

  $("chartLegend").innerHTML = d.groups.map(group => `
    <span class="sports-legend-item">
      <i style="background:${group.color}"></i>
      ${esc(group.name)}
    </span>
  `).join("");

  $("groupList").innerHTML = ranked.map(group => `
    <div class="sports-group-row">
      <span class="sports-group-name">
        <i class="sports-group-dot" style="background:${group.color}"></i>
        ${esc(group.name)} Group
      </span>
      <strong>${scores[group.name]} pts</strong>
    </div>
  `).join("");

  $("liveStats").innerHTML = `
    <div class="sports-summary">
      <strong>${d.events.length}</strong>
      <span>TOTAL EVENTS</span>
    </div>
    <div class="sports-summary">
      <strong>${done.length}</strong>
      <span>COMPLETED</span>
    </div>
    <div class="sports-summary">
      <strong>${d.totalStudents || "—"}</strong>
      <span>TOTAL STUDENTS</span>
    </div>
  `;

  // Full History: separate individual and group results.
  const renderHistory = () => {
    const query = $("historySearch").value.toLowerCase().trim();
    const selectedGroup = $("groupFilter").value;

    const matches = done.filter(event => {
      const searchable = [
        event.name,
        ...(event.winners || []).map(winner =>
          `${winner.name || ""} ${winner.group || ""}`
        )
      ].join(" ").toLowerCase();

      const matchesSearch = searchable.includes(query);

      const matchesGroup =
  selectedGroup === "all" ||
  (event.winners || []).some(winner => {
    const group = event.resultType === "group"
      ? (winner.group || winner.name)
      : winner.group;

    return group === selectedGroup;
  });

      return matchesSearch && matchesGroup;
    });

    const individualHistory = matches.filter(
      event => event.resultType !== "group"
    );

    const groupHistory = matches.filter(
      event => event.resultType === "group"
    );

    $("individualHistoryGrid").innerHTML =
      individualHistory.map(event => `
        <article class="sports-history-card">
          <h3>${esc(event.name)}</h3>
          <div class="sports-podium">${podium(event)}</div>
        </article>
      `).join("");

    $("groupHistoryGrid").innerHTML =
      groupHistory.map(event => `
        <article class="sports-history-card">
          <h3>${esc(event.name)}</h3>
          <div class="sports-podium">${podium(event)}</div>
        </article>
      `).join("");

    $("individualHistorySection").style.display =
      individualHistory.length ? "" : "none";

    $("groupHistorySection").style.display =
      groupHistory.length ? "" : "none";

    $("historyEmpty").style.display =
      matches.length ? "none" : "block";
  };

  renderHistory();

  $("historySearch").addEventListener("input", renderHistory);
  $("groupFilter").addEventListener("change", renderHistory);

  // Search events in both sections.
  $("eventSearch").addEventListener("input", event => {
    const query = event.target.value.toLowerCase();

    document.querySelectorAll(".sports-event-card").forEach(card => {
      card.style.display = card.dataset.event.includes(query) ? "" : "none";
    });
  });

  // Modals.
  const open = id => {
    $(id).classList.add("open");
    $(id).setAttribute("aria-hidden", "false");
    document.body.classList.add("sports-modal-open");
  };

  const close = id => {
    $(id).classList.remove("open");
    $(id).setAttribute("aria-hidden", "true");

    if (!document.querySelector(".sports-modal.open")) {
      document.body.classList.remove("sports-modal-open");
    }
  };

  $("openLive").onclick = () => open("liveModal");

  $("openHistory").onclick = () => {
    renderHistory();
    open("historyModal");
  };

  $("historyFromLive").onclick = () => {
    close("liveModal");
    renderHistory();
    open("historyModal");
  };

  document.querySelectorAll("[data-close]").forEach(button => {
    button.onclick = () => close(button.dataset.close);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      document.querySelectorAll(".sports-modal.open").forEach(modal => {
        close(modal.id);
      });
    }
  });
})();
