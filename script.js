const today = "2026-05-15";

const supportState = {
  type: "monthly",
  amount: 19,
  lion: "晨光狮群",
  name: "",
  duration: 1,
  date: today,
};

const benefits = {
  monthly: ["专属认养证书与证书下载地址", "每月狮群图文动态与投喂记录", "WhatsApp 社群进展提醒"],
  feeding: ["专属投喂证书与下载地址", "本次投喂图文记录", "WhatsApp 后续动态提醒"],
};

const users = {
  adoption: [
    ["Olivia", "2026-05-15", "$99", "$396", "晨光狮群", "WhatsApp", "LPA-20260515-1048"],
    ["Mason", "2026-05-13", "$49", "$147", "河湾狮群", "Instagram", "LPA-20260513-0921"],
    ["Ava", "2026-05-12", "$199", "$398", "金合欢幼狮群", "YouTube", "LPA-20260512-0876"],
    ["Noah", "2026-05-09", "$49", "$196", "晨光狮群", "TikTok", "LPA-20260509-0612"],
  ],
  feeding: [
    ["Ethan", "2026-05-15", "$49", "$49", "河湾狮群", "Facebook", "LPF-20260515-2124"],
    ["Sophia", "2026-05-14", "$19", "$57", "晨光狮群", "WhatsApp", "LPF-20260514-1982"],
    ["Liam", "2026-05-11", "$99", "$99", "金合欢幼狮群", "Instagram", "LPF-20260511-1517"],
    ["Mia", "2026-05-07", "$199", "$398", "河湾狮群", "TikTok", "LPF-20260507-1209"],
  ],
};

let activeUserTable = "adoption";

const lions = [
  { name: "晨光狮群", intro: "稳定成年狮群，重点支持巡护、饮水点维护和夜间监测。" },
  { name: "河湾狮群", intro: "靠近季节性河道活动，近期需要兽医健康检查预算。" },
  { name: "金合欢幼狮群", intro: "幼狮成长阶段，持续跟进营养与疫苗记录。" },
];

function getById(id) {
  return document.getElementById(id);
}

function formatCurrency(value) {
  return `$${Number(value).toLocaleString("en-US")}`;
}

function certificateId(type = supportState.type) {
  const prefix = type === "monthly" ? "LPA" : "LPF";
  const compactDate = supportState.date.replaceAll("-", "");
  const seed = String(Math.floor(1000 + supportState.amount * 37 + supportState.lion.length * 11)).slice(0, 4);
  return `${prefix}-${compactDate}-${seed}`;
}

function setSupportType(type) {
  supportState.type = type;
  document.querySelectorAll(".mode-button").forEach((button) => {
    const active = button.dataset.type === type;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });

  getById("benefitList").replaceChildren(
    ...benefits[type].map((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      return li;
    }),
  );

  const durationField = document.querySelector(".duration-field");
  durationField.style.display = type === "monthly" ? "grid" : "none";
  updateCertificate();
}

function setAmount(amount) {
  supportState.amount = Number(amount);
  document.querySelectorAll(".amount-button").forEach((button) => {
    button.classList.toggle("is-active", Number(button.dataset.amount) === supportState.amount);
  });
  updateCertificate();
}

function updateCertificate(overrides = {}) {
  Object.assign(supportState, overrides);
  const titleEl = getById("certificateTitle");
  if (!titleEl) return;

  const isMonthly = supportState.type === "monthly";
  const name = supportState.name || "待生成";
  const action = isMonthly ? "认养" : "投喂";
  const title = isMonthly ? "认养证书" : "投喂证书";
  const durationText = isMonthly ? `，认养时长 ${supportState.duration} 个月` : "";

  titleEl.textContent = title;
  getById("certificateName").textContent = name;
  getById("certificateBody").textContent =
    name === "待生成"
      ? "选择狮群、金额与认养时长后，将生成可下载证书。"
      : `感谢 ${name} 以 ${formatCurrency(supportState.amount)} 支持${supportState.lion}${durationText}。`;
  getById("certificateTarget").textContent = `对象：${supportState.lion}`;
  getById("certificateDate").textContent = `日期：${supportState.date}`;
  getById("certificateId").textContent = `ID: ${certificateId()}`;
}

function drawCertificateToCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = 1400;
  canvas.height = 980;
  const ctx = canvas.getContext("2d");
  const isMonthly = supportState.type === "monthly";
  const title = isMonthly ? "认养证书" : "投喂证书";
  const action = isMonthly ? "认养" : "投喂";
  const name = supportState.name || "Supporter";
  const durationText = isMonthly ? `认养时长：${supportState.duration} 个月` : "支持类型：单次投喂";

  ctx.fillStyle = "#fbfaf6";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, "rgba(242,184,75,0.28)");
  gradient.addColorStop(1, "rgba(15,118,110,0.22)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#17201d";
  ctx.lineWidth = 12;
  ctx.strokeRect(64, 64, canvas.width - 128, canvas.height - 128);
  ctx.strokeStyle = "#0f766e";
  ctx.lineWidth = 3;
  ctx.strokeRect(94, 94, canvas.width - 188, canvas.height - 188);

  ctx.textAlign = "center";
  ctx.fillStyle = "#0b4f49";
  ctx.font = "bold 34px sans-serif";
  ctx.fillText("LION PRIDE ADOPTION", canvas.width / 2, 190);

  ctx.fillStyle = "#17201d";
  ctx.font = "bold 92px sans-serif";
  ctx.fillText(title, canvas.width / 2, 320);

  ctx.fillStyle = "#df6153";
  ctx.font = "bold 74px sans-serif";
  ctx.fillText(name, canvas.width / 2, 430);

  ctx.fillStyle = "#34413d";
  ctx.font = "34px sans-serif";
  wrapCanvasText(
    ctx,
    `感谢你以 ${formatCurrency(supportState.amount)} ${action}${supportState.lion}，支持狮群的食物、医疗、巡护与动态记录。`,
    canvas.width / 2,
    530,
    980,
    48,
  );

  ctx.font = "bold 30px sans-serif";
  ctx.fillText(durationText, canvas.width / 2, 690);
  ctx.fillText(`日期：${supportState.date}`, canvas.width / 2, 740);

  ctx.fillStyle = "#17201d";
  ctx.font = "24px monospace";
  ctx.fillText(`ID: ${certificateId()}`, canvas.width / 2, 840);
  return canvas;
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const chars = Array.from(text);
  let line = "";
  let currentY = y;

  chars.forEach((char, index) => {
    const testLine = line + char;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = char;
      currentY += lineHeight;
    } else {
      line = testLine;
    }

    if (index === chars.length - 1) {
      ctx.fillText(line, x, currentY);
    }
  });
}

function downloadCertificate() {
  const canvas = drawCertificateToCanvas();
  const link = document.createElement("a");
  link.download = `${certificateId()}-${supportState.name || "certificate"}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function renderUsers() {
  const search = getById("userSearch");
  const tbody = getById("userTable");
  if (!search || !tbody) return;

  const query = search.value.trim().toLowerCase();
  tbody.replaceChildren();

  users[activeUserTable]
    .filter((row) => row.some((cell) => cell.toLowerCase().includes(query)))
    .forEach((row) => {
      const tr = document.createElement("tr");
      row.slice(0, 6).forEach((cell, index) => {
        const td = document.createElement("td");
        td.textContent = index === 0 ? `${cell} · ${row[6]}` : cell;
        tr.append(td);
      });
      tbody.append(tr);
    });
}

function renderLionList() {
  const list = getById("lionList");
  if (!list) return;
  list.replaceChildren();
  lions.forEach((lion, index) => {
    const li = document.createElement("li");
    const text = document.createElement("span");
    const edit = document.createElement("button");
    const remove = document.createElement("button");

    text.textContent = `${lion.name}：${lion.intro}`;
    edit.className = "small-action";
    edit.type = "button";
    edit.textContent = "修改";
    edit.addEventListener("click", () => {
      getById("lionName").value = lion.name;
      getById("lionIntro").value = lion.intro;
      lions.splice(index, 1);
      renderLionList();
      syncLionOptions();
    });

    remove.className = "small-action danger";
    remove.type = "button";
    remove.textContent = "删除";
    remove.addEventListener("click", () => {
      lions.splice(index, 1);
      renderLionList();
      syncLionOptions();
    });

    li.append(text, edit, remove);
    list.append(li);
  });
}

function syncLionOptions() {
  const selects = [getById("lionSelect"), getById("storyTarget")].filter(Boolean);
  selects.forEach((select) => {
    const current = select.value;
    select.replaceChildren(
      ...lions.map((lion) => {
        const option = document.createElement("option");
        option.value = lion.name;
        option.textContent = lion.name;
        return option;
      }),
    );
    if (lions.some((lion) => lion.name === current)) {
      select.value = current;
    }
  });
}

function refreshStats() {
  if (!getById("metricRevenue")) return;

  const base = Math.max(1, Math.round((new Date(getById("dateTo").value) - new Date(getById("dateFrom").value)) / 86400000));
  const revenue = 2800 + base * 2671;
  const usersTotal = 240 + base * 73;
  const monthlyUsers = 90 + base * 18;
  const feedUsers = usersTotal - monthlyUsers;

  getById("metricRevenue").textContent = formatCurrency(revenue);
  getById("metricUsers").textContent = usersTotal.toLocaleString("en-US");
  getById("metricMonthlyUsers").textContent = monthlyUsers.toLocaleString("en-US");
  getById("metricMonthlyRevenue").textContent = formatCurrency(Math.round(revenue * 0.43));
  getById("metricFeedUsers").textContent = feedUsers.toLocaleString("en-US");
  getById("metricFeedRevenue").textContent = formatCurrency(Math.round(revenue * 0.57));
  drawCharts();
}

function setupCanvas(canvas) {
  const ratio = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.max(320, Math.floor(rect.width * ratio));
  canvas.height = Math.floor(280 * ratio);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, width: rect.width, height: 280 };
}

function drawLineChart(canvas, series, labels, colors) {
  const { ctx, width, height } = setupCanvas(canvas);
  const padding = 34;
  const max = Math.max(...series.flat()) * 1.18;
  const plotWidth = width - padding * 2;
  const plotHeight = height - padding * 2;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "#dce4df";
  ctx.lineWidth = 1;

  for (let i = 0; i < 4; i += 1) {
    const y = padding + (plotHeight / 3) * i;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
  }

  series.forEach((values, seriesIndex) => {
    ctx.beginPath();
    values.forEach((value, index) => {
      const x = padding + (plotWidth / (values.length - 1)) * index;
      const y = padding + plotHeight - (value / max) * plotHeight;
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = colors[seriesIndex];
    ctx.lineWidth = 3;
    ctx.stroke();

    values.forEach((value, index) => {
      const x = padding + (plotWidth / (values.length - 1)) * index;
      const y = padding + plotHeight - (value / max) * plotHeight;
      ctx.fillStyle = colors[seriesIndex];
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
    });
  });

  ctx.font = "12px sans-serif";
  ctx.fillStyle = "#63716d";
  labels.forEach((label, index) => {
    const x = padding + (plotWidth / (labels.length - 1)) * index;
    ctx.fillText(label, x - 10, height - 8);
  });
}

function drawCharts() {
  const revenueChart = getById("revenueChart");
  const sourceChart = getById("sourceChart");
  if (!revenueChart || !sourceChart) return;

  drawLineChart(
    revenueChart,
    [
      [1400, 2100, 1900, 2600, 3100, 2800, 3400],
      [48, 60, 54, 76, 88, 82, 95].map((v) => v * 30),
    ],
    ["05/09", "05/10", "05/11", "05/12", "05/13", "05/14", "05/15"],
    ["#0f766e", "#df6153"],
  );

  drawLineChart(
    sourceChart,
    [
      [320, 410, 380, 460, 520, 560, 640],
      [180, 260, 230, 300, 360, 350, 420],
      [90, 120, 140, 160, 190, 220, 260],
    ],
    ["05/09", "05/10", "05/11", "05/12", "05/13", "05/14", "05/15"],
    ["#2f80ed", "#f2b84b", "#0f766e"],
  );
}

function publishStory(event) {
  event.preventDefault();
  const timeline = getById("timeline");
  if (!timeline) return;

  const target = getById("storyTarget").value;
  const image = getById("storyImage").value.trim() || "https://images.unsplash.com/photo-1535941339077-2dd1c7963098?auto=format&fit=crop&w=900&q=80";
  const text = getById("storyText").value.trim() || "团队已更新本周图文动态，并同步至对应认养人。";
  const article = document.createElement("article");
  const time = document.createElement("time");
  const img = document.createElement("img");
  const copy = document.createElement("div");
  const h3 = document.createElement("h3");
  const p = document.createElement("p");

  article.className = "timeline-item";
  time.dateTime = today;
  time.textContent = today.replaceAll("-", ".");
  img.src = image;
  img.alt = `${target}动态图片`;
  h3.textContent = `${target}动态更新`;
  p.textContent = text;
  copy.append(h3, p);
  article.append(time, img, copy);
  timeline.prepend(article);
  event.currentTarget.reset();
}

function boot() {
  const checkoutForm = getById("checkoutForm");
  const lionSelect = getById("lionSelect");
  const durationSelect = getById("durationSelect");
  const downloadButton = getById("downloadCertificate");
  const userSearch = getById("userSearch");
  const refreshButton = getById("refreshStats");
  const lionForm = getById("lionForm");
  const adminCertificateForm = getById("adminCertificateForm");
  const storyForm = getById("storyForm");

  document.querySelectorAll(".mode-button").forEach((button) => {
    button.addEventListener("click", () => setSupportType(button.dataset.type));
  });

  document.querySelectorAll(".amount-button").forEach((button) => {
    button.addEventListener("click", () => setAmount(button.dataset.amount));
  });

  if (lionSelect) {
    lionSelect.addEventListener("change", (event) => {
      supportState.lion = event.target.value;
      updateCertificate();
    });
  }

  if (durationSelect) {
    durationSelect.addEventListener("change", (event) => {
      supportState.duration = Number(event.target.value);
      updateCertificate();
    });
  }

  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      updateCertificate({
        name: String(form.get("name")).trim() || "Supporter",
        lion: String(form.get("lion")),
        duration: Number(form.get("duration")) || 1,
      });
      const source = String(form.get("source"));
      getById("successBox").hidden = false;
      getById("whatsappLink").href = `https://wa.me/10000000000?text=${encodeURIComponent(`我已完成${supportState.lion}支持，来源：${source}，证书 ID：${certificateId()}`)}`;
    });
  }

  if (downloadButton) {
    downloadButton.addEventListener("click", downloadCertificate);
  }

  document.querySelectorAll(".table-tab").forEach((button) => {
    button.addEventListener("click", () => {
      activeUserTable = button.dataset.table;
      document.querySelectorAll(".table-tab").forEach((tab) => tab.classList.toggle("is-active", tab === button));
      renderUsers();
    });
  });

  if (userSearch) userSearch.addEventListener("input", renderUsers);
  if (refreshButton) refreshButton.addEventListener("click", refreshStats);

  if (lionForm) {
    lionForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = getById("lionName").value.trim();
      const intro = getById("lionIntro").value.trim();
      if (!name || !intro) return;
      lions.push({ name, intro });
      event.currentTarget.reset();
      renderLionList();
      syncLionOptions();
    });
  }

  if (adminCertificateForm) {
    adminCertificateForm.addEventListener("submit", (event) => {
      event.preventDefault();
      updateCertificate({
        type: getById("adminType").value,
        name: getById("adminName").value.trim() || "Supporter",
        lion: getById("adminTarget").value.trim() || "晨光狮群",
        date: getById("adminDate").value || today,
      });

      const target = document.querySelector("#adopt") || getById("certificateCard");
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  if (storyForm) storyForm.addEventListener("submit", publishStory);
  window.addEventListener("resize", drawCharts);

  if (checkoutForm) setSupportType("monthly");
  updateCertificate();
  renderUsers();
  renderLionList();
  syncLionOptions();
  refreshStats();
}

document.addEventListener("DOMContentLoaded", boot);
