const obsidian = require("obsidian");

const {
  ItemView,
  Modal,
  Notice,
  Plugin,
  TFolder,
  normalizePath,
} = require("obsidian");

const VIEW_TYPE = "chandler-mvp-dashboard";
const CHANDLER_ICON = "chandler";

const TRIAGE_STATES = ["Inbox", "NOW", "LATER", "DONE"];
const TASK_STATES = ["Open", "In uitvoering", "Geblokkeerd", "Voltooid", "Geannuleerd"];

function sanitizeFileName(name) {
  return name
    .trim()
    .replace(/[\\/:*?"<>|]/g, "-")
    .replace(/\s+/g, " ")
    .replace(/[. ]+$/, "");
}

class NewChandlerItemModal extends Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
  }

  onOpen() {
    const { contentEl } = this;
    contentEl.createEl("h2", { text: "Nieuw Chandler-item" });

    const input = contentEl.createEl("input", {
      attr: {
        type: "text",
        placeholder: "Titel",
        "aria-label": "Titel",
      },
    });
    input.style.width = "100%";

    const actions = contentEl.createDiv();
    actions.style.marginTop = "12px";

    const createButton = actions.createEl("button", { text: "Maken" });
    createButton.addEventListener("click", () => this.create(input.value));

    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        this.create(input.value);
      }
    });

    input.focus();
  }

  onClose() {
    this.contentEl.empty();
  }

  async create(title) {
    const cleanTitle = sanitizeFileName(title);
    if (!cleanTitle) {
      new Notice("Geef een titel op.");
      return;
    }

    await this.plugin.createChandlerItem(cleanTitle);
    this.close();
  }
}

function asText(value) {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value;
  if (value instanceof Date) return value.toISOString();
  return String(value);
}

function normalizeChoice(value, choices) {
  const text = asText(value).trim().toLowerCase();
  return choices.find((choice) => choice.toLowerCase() === text) || null;
}

function isPlanningEligible(item) {
  return item.triage === "NOW" || item.triage === "LATER";
}

function parseDate(value) {
  if (!value) return null;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  const text = asText(value).trim();
  if (!text) return null;

  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (dateOnly) {
    const date = new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]));
    return Number.isNaN(date.getTime()) ? null : date;
  }

  const date = new Date(text);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDate(value) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(asText(value).trim())) {
    const date = parseDate(value);
    if (date) return date.toLocaleDateString([], { year: "numeric", month: "short", day: "numeric" });
  }
  const date = parseDate(value);
  if (!date) return "";
  return date.toLocaleString([], {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dateOptions(value) {
  const start = startOfDay(parseDate(value) || new Date());
  const options = [];
  for (let offset = 0; offset <= 7; offset += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + offset);
    options.push({
      value: toDateKey(date),
      label: date.toLocaleDateString([], { weekday: "short", year: "numeric", month: "short", day: "numeric" }),
    });
  }
  return options;
}

function populateDateSelect(select, value, allowUnset = true) {
  if (allowUnset) {
    select.createEl("option", { text: "Niet ingesteld", attr: { value: "" } });
  }
  for (const option of dateOptions(value)) {
    select.createEl("option", { text: option.label, attr: { value: option.value } });
  }

  const selected = asText(value).trim();
  if (/^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(selected)) {
    select.value = selected.slice(0, 10);
  } else if (!selected) {
    select.value = "";
  }
}

class ChandlerDashboardView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
  }

  getViewType() {
    return VIEW_TYPE;
  }

  getDisplayText() {
    return "Chandler MVP dashboard";
  }

  getIcon() {
    return "layout-dashboard";
  }

  async onOpen() {
    await this.render();
  }

  async onClose() {}

  async render() {
    const container = this.contentEl;
    container.empty();
    container.addClass("chandler-dashboard");

    const header = container.createDiv({ cls: "chandler-dashboard-header" });
    const heading = header.createDiv({ cls: "chandler-dashboard-heading" });
    heading.createEl("span", { text: "CHANDLER", cls: "chandler-dashboard-brand" });
    heading.createEl("h2", { text: "MVP Dashboard" });
    const refresh = header.createEl("button", { text: "Vernieuwen", cls: "chandler-dashboard-refresh" });
    refresh.addEventListener("click", () => this.render());

    const items = await this.plugin.getChandlerItems();
    const now = new Date();

    const inbox = items.filter((item) => item.triage === "Inbox");
    const nowItems = items.filter((item) => item.triage === "NOW");
    const laterItems = items.filter((item) => item.triage === "LATER");
    const doneItems = items.filter((item) => item.triage === "DONE");
    const scheduled = items
      .filter((item) => isPlanningEligible(item) && parseDate(item.scheduledAt))
      .sort((a, b) => parseDate(a.scheduledAt) - parseDate(b.scheduledAt));
    const due = items
      .filter((item) =>
        isPlanningEligible(item) &&
        parseDate(item.dueAt)
      )
      .sort((a, b) => parseDate(a.dueAt) - parseDate(b.dueAt));
    const overdue = due.filter((item) =>
      isPlanningEligible(item) &&
      parseDate(item.dueAt) < now &&
      item.taskStatus !== "Voltooid"
    );
    const alarms = items
      .filter((item) => parseDate(item.ticklerAt) && parseDate(item.ticklerAt) <= now)
      .sort((a, b) => parseDate(a.ticklerAt) - parseDate(b.ticklerAt));

    const summary = container.createDiv({ cls: "chandler-dashboard-summary" });
    [
      ["Inbox", inbox.length],
      ["NOW", nowItems.length],
      ["LATER", laterItems.length],
      ["Overdue", overdue.length],
    ].forEach(([label, count]) => {
      const card = summary.createDiv({ cls: "chandler-dashboard-summary-card" });
      card.createEl("strong", { text: String(count) });
      card.createEl("span", { text: label });
    });

    const topGrid = container.createDiv({ cls: "chandler-dashboard-top-grid" });
    const inboxWrap = topGrid.createDiv({ cls: "chandler-dashboard-inbox" });
    this.renderSection(inboxWrap, "Inbox", inbox, "chandler-dashboard-inbox-section");
    const overdueWrap = topGrid.createDiv({ cls: "chandler-dashboard-overdue" });
    this.renderSection(overdueWrap, "Overdue", overdue, "chandler-dashboard-overdue-section");

    const triageGrid = container.createDiv({ cls: "chandler-dashboard-triage-grid" });
    this.renderSection(triageGrid, "NOW", nowItems, "chandler-triage-now");
    this.renderSection(triageGrid, "LATER", laterItems, "chandler-triage-later");
    this.renderSection(triageGrid, "DONE", doneItems, "chandler-triage-done");

    const planningTitle = container.createDiv({ cls: "chandler-dashboard-planning-title" });
    planningTitle.createEl("h3", { text: "Planning & aandacht" });
    const planningGrid = container.createDiv({ cls: "chandler-dashboard-planning-grid" });
    this.renderSection(planningGrid, "Scheduled", scheduled, "chandler-planning-section");
    this.renderSection(planningGrid, "Due", due, "chandler-planning-section");
    this.renderSection(planningGrid, "Ticklers", alarms, "chandler-planning-section");
  }

  renderSection(container, name, items, className = "") {
    const section = container.createDiv({ cls: `chandler-dashboard-section ${className}` });
    section.createEl("h3", { text: `${name} (${items.length})` });

    if (items.length === 0) {
      section.createEl("p", { text: "Geen items.", cls: "chandler-dashboard-empty" });
      return;
    }

    for (const item of items) {
      const row = section.createDiv({ cls: "chandler-dashboard-row" });
      const titleCell = row.createDiv({ cls: "chandler-dashboard-title-cell" });
      const link = titleCell.createEl("a", {
        text: item.title,
        href: "#",
        cls: "chandler-dashboard-ticket-title",
      });
      link.addEventListener("click", (event) => {
        event.preventDefault();
        this.plugin.openFile(item.file);
      });

      const meta = [];
      if (item.ticklerAt) meta.push(`Tickler: ${formatDate(item.ticklerAt)}`);
      if (meta.length) titleCell.createEl("small", { text: meta.join(" • "), cls: "chandler-dashboard-meta" });

      const controls = row.createDiv({ cls: "chandler-dashboard-controls" });
      const triageLabel = controls.createEl("label", { text: "Triage", cls: "chandler-dashboard-field" });
      const triage = triageLabel.createEl("select");
      for (const choice of TRIAGE_STATES) {
        triage.createEl("option", { text: choice, attr: { value: choice } });
      }
      triage.value = item.triage;
      triage.addEventListener("change", async () => {
        await this.plugin.setFrontmatterValue(item.file, "triage", triage.value);
        await this.render();
      });

      const taskLabel = controls.createEl("label", { text: "Taak", cls: "chandler-dashboard-field" });
      const task = taskLabel.createEl("select");
      for (const choice of TASK_STATES) {
        task.createEl("option", { text: choice, attr: { value: choice } });
      }
      if (item.taskStatus) task.value = item.taskStatus;
      task.addEventListener("change", async () => {
        await this.plugin.setFrontmatterValue(item.file, "task_status", task.value);
        await this.render();
      });

      const scheduledLabel = controls.createEl("label", { text: "Scheduled", cls: "chandler-dashboard-field chandler-dashboard-date-field" });
      const scheduledSelect = scheduledLabel.createEl("select");
      populateDateSelect(scheduledSelect, item.scheduledAt);
      scheduledSelect.addEventListener("change", async () => {
        await this.plugin.setFrontmatterValue(item.file, "scheduled_at", scheduledSelect.value || null);
        await this.render();
      });

      const dueLabel = controls.createEl("label", { text: "Due", cls: "chandler-dashboard-field chandler-dashboard-date-field" });
      const dueSelect = dueLabel.createEl("select");
      populateDateSelect(dueSelect, item.dueAt);
      dueSelect.addEventListener("change", async () => {
        await this.plugin.setFrontmatterValue(item.file, "due_at", dueSelect.value || null);
        await this.render();
      });

      if (item.taskStatus === "Voltooid" && item.triage !== "DONE") {
        const suggest = controls.createEl("button", {
          text: "→ DONE",
          cls: "chandler-dashboard-done",
          attr: { title: "Voltooid — DONE bevestigen" },
        });
        suggest.addEventListener("click", async () => {
          if (window.confirm(`Triage-status van "${item.title}" veranderen naar DONE?`)) {
            await this.plugin.setFrontmatterValue(item.file, "triage", "DONE");
            await this.render();
          }
        });
      }
    }
  }
}

module.exports = class ChandlerMvpPlugin extends Plugin {
  async onload() {
    let newItemIcon = "circle-plus";
    try {
      if (typeof obsidian.addIcon === "function") {
        obsidian.addIcon(
          CHANDLER_ICON,
          '<path d="M18 92 13 47l19 15 14-39 18 10 21-18 16 25 13 52-20-5-11-34-22 26-24-7-19 20Z" fill="#f36c21"/><path d="M32 62l16 13 17-24 20 25 10-17 12 33-24-3-16 13-24-16Z" fill="#fff"/><path d="m13 47 19 15-9 30Z" fill="#ef5423"/><path d="m46 23 18 10-27 9Z" fill="#ff7a21"/><circle cx="102" cy="30" r="3" fill="#1f1f1f"/>'
        );
        newItemIcon = CHANDLER_ICON;
      }
    } catch (error) {
      console.error("Could not register Chandler icon", error);
    }

    this.registerView(VIEW_TYPE, (leaf) => new ChandlerDashboardView(leaf, this));

    this.addRibbonIcon("layout-dashboard", "Open Chandler MVP dashboard", () => {
      this.activateDashboard();
    });
    this.addRibbonIcon(newItemIcon, "Nieuw Chandler-ticket", () => {
      new NewChandlerItemModal(this.app, this).open();
    });

    const statusItem = this.addStatusBarItem();
    statusItem.setText("Chandler MVP loaded");
    new Notice("Chandler MVP plugin loaded");

    this.addCommand({
      id: "open-chandler-mvp-dashboard",
      name: "Open Chandler MVP dashboard",
      callback: () => this.activateDashboard(),
    });
    this.addCommand({
      id: "new-chandler-item",
      name: "Nieuw Chandler-ticket",
      callback: () => new NewChandlerItemModal(this.app, this).open(),
    });

    this.addCommand({
      id: "chandler-hello-world",
      name: "Say hello",
      callback: () => new Notice("Hello World from Chandler!"),
    });

    this.registerEvent(this.app.metadataCache.on("changed", () => this.refreshDashboard()));
    this.registerEvent(this.app.vault.on("create", () => this.refreshDashboard()));
    this.registerEvent(this.app.vault.on("delete", () => this.refreshDashboard()));
    this.registerEvent(this.app.vault.on("rename", () => this.refreshDashboard()));
    this.registerMarkdownPostProcessor((element, context) => {
      this.renderTicketControls(element, context.sourcePath);
    });
    this.ticketControlObserver = new MutationObserver(() => {
      this.enforceSingleTicketControls();
    });
    this.ticketControlObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });
    this.enforceSingleTicketControls();

    await this.processTicklers();
    this.ticklerInterval = window.setInterval(() => this.processTicklers(), 60 * 1000);
  }

  onunload() {
    if (this.ticklerInterval) window.clearInterval(this.ticklerInterval);
    if (this.ticketControlObserver) this.ticketControlObserver.disconnect();
  }

  enforceSingleTicketControls() {
    for (const preview of document.querySelectorAll(".markdown-preview-view")) {
      const controls = preview.querySelectorAll(".chandler-ticket-controls");
      for (const duplicate of Array.from(controls).slice(1)) {
        duplicate.remove();
      }
    }

    const orphanControls = Array.from(document.querySelectorAll(".chandler-ticket-controls"));
    const previewControls = orphanControls.filter((controls) =>
      controls.closest(".markdown-preview-view")
    );
    const controlsOutsidePreview = orphanControls.filter(
      (controls) => !controls.closest(".markdown-preview-view")
    );
    for (const duplicate of controlsOutsidePreview) {
      duplicate.remove();
    }
  }

  async activateDashboard() {
    const { workspace } = this.app;
    const popoutLeaves = workspace.getLeavesOfType(VIEW_TYPE).filter((leaf) => {
      return leaf.getRoot?.()?.containerEl?.ownerDocument?.defaultView !== window;
    });
    if (popoutLeaves.length > 0) {
      await workspace.revealLeaf(popoutLeaves[0]);
      return;
    }

    if (typeof workspace.openPopoutLeaf === "function") {
      try {
        const popoutLeaf = await workspace.openPopoutLeaf();
        await popoutLeaf.setViewState({ type: VIEW_TYPE, active: true });
        await workspace.revealLeaf(popoutLeaf);
        this.matchObsidianWindowSize(popoutLeaf);
        return;
      } catch (error) {
        console.error("Could not open Chandler dashboard in a popout window", error);
      }
    }

    const existingLeaf = workspace.getLeavesOfType(VIEW_TYPE)[0];
    if (existingLeaf) {
      await workspace.revealLeaf(existingLeaf);
      return;
    }

    const leaf = workspace.getRightLeaf(false);
    if (!leaf) return;
    await leaf.setViewState({ type: VIEW_TYPE, active: true });
    await workspace.revealLeaf(leaf);
  }

  matchObsidianWindowSize(popoutLeaf) {
    const popoutWindow = popoutLeaf.containerEl?.ownerDocument?.defaultView;
    if (!popoutWindow) return;

    try {
      popoutWindow.addEventListener("load", () => {
        try {
          popoutWindow.moveTo(window.screenX, window.screenY);
          popoutWindow.resizeTo(window.outerWidth, window.outerHeight);
        } catch (error) {
          console.warn("Could not size Chandler popout window", error);
        }
      }, { once: true });

      popoutWindow.requestAnimationFrame(() => {
        try {
          popoutWindow.moveTo(window.screenX, window.screenY);
          popoutWindow.resizeTo(window.outerWidth, window.outerHeight);
        } catch (error) {
          console.warn("Could not size Chandler popout window", error);
        }
      });
    } catch (error) {
      console.warn("Could not size Chandler popout window", error);
    }
  }

  refreshDashboard() {
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE)) {
      leaf.view.render();
    }
  }

  async openFile(file) {
    const leaf = this.app.workspace.getLeaf(false);
    await leaf.openFile(file);
  }

  async renderTicketControls(element, sourcePath) {
    if (!sourcePath) return;
    const file = this.app.vault.getAbstractFileByPath(sourcePath);
    if (!file || !this.isChandlerFile(file)) return;

    const frontmatter = this.getFrontmatter(file);
    const triage = normalizeChoice(frontmatter.triage, TRIAGE_STATES) || "Inbox";
    const taskStatus = normalizeChoice(frontmatter.task_status, TASK_STATES) || "Open";

    const controls = document.createElement("div");
    controls.className = "chandler-ticket-controls";
    controls.dataset.sourcePath = sourcePath;

    const triageLabel = document.createElement("strong");
    triageLabel.textContent = "Triage";
    controls.appendChild(triageLabel);

    for (const choice of TRIAGE_STATES) {
      const button = document.createElement("button");
      button.textContent = choice;
      button.className = choice === triage ? "chandler-ticket-selected" : "";
      button.addEventListener("click", async () => {
        await this.setFrontmatterValue(file, "triage", choice);
        new Notice(`Triage gewijzigd naar ${choice}`);
      });
      controls.appendChild(button);
    }

    const taskLabel = document.createElement("strong");
    taskLabel.textContent = "Taakstatus";
    controls.appendChild(taskLabel);

    const taskSelect = document.createElement("select");
    taskSelect.setAttribute("aria-label", "Taakstatus");
    for (const choice of TASK_STATES) {
      const option = document.createElement("option");
      option.value = choice;
      option.textContent = choice;
      taskSelect.appendChild(option);
    }
    taskSelect.value = taskStatus;
    taskSelect.addEventListener("change", async () => {
      await this.setFrontmatterValue(file, "task_status", taskSelect.value);
      if (taskSelect.value === "Voltooid") {
        new Notice("Voltooid geselecteerd. Bevestig eventueel DONE in het dashboard.");
      } else {
        new Notice(`Taakstatus gewijzigd naar ${taskSelect.value}`);
      }
    });
    controls.appendChild(taskSelect);

    const preview = element.closest(".markdown-preview-view");
    if (preview) {
      const section = preview.querySelector(".markdown-preview-sizer") || preview;
      const existingControls = Array.from(preview.querySelectorAll(".chandler-ticket-controls"));
      if (existingControls.length > 0) {
        for (const duplicate of existingControls.slice(1)) duplicate.remove();
        return;
      }
      section.prepend(controls);
      return;
    }

    const existing = element.querySelector(".chandler-ticket-controls");
    if (existing) {
      existing.replaceWith(controls);
    } else {
      element.prepend(controls);
    }
  }

  isChandlerFile(file) {
    const frontmatter = this.getFrontmatter(file);
    return frontmatter.chandler === true || frontmatter.chandler_item === true;
  }

  async createChandlerItem(title) {
    const folderPath = normalizePath("Chandler");
    const folder = this.app.vault.getAbstractFileByPath(folderPath);
    if (!folder) {
      await this.app.vault.createFolder(folderPath);
    }

    let fileName = sanitizeFileName(title);
    let filePath = normalizePath(`${folderPath}/${fileName}.md`);
    let suffix = 2;
    while (await this.app.vault.adapter.exists(filePath)) {
      filePath = normalizePath(`${folderPath}/${fileName} ${suffix}.md`);
      suffix += 1;
    }

    const createdAt = new Date();
    const createdAtISO = createdAt.toISOString();

    const content = `---
chandler: true
title: "${title.replaceAll('"', '\\"')}"
triage: Inbox
task_status: Open
scheduled_at:
due_at:
priority:
tickler_at:
starred: false
created_at: ${createdAtISO}
---

## Notes

`;

    const file = await this.app.vault.create(filePath, content);
    await this.openFile(file);
    new Notice(`Chandler-ticket aangemaakt: ${filePath}`);
  }

  async setFrontmatterValue(file, key, value) {
    await this.app.fileManager.processFrontMatter(file, (frontmatter) => {
      frontmatter[key] = value;
    });
  }

  getFrontmatter(file) {
    return this.app.metadataCache.getFileCache(file)?.frontmatter || {};
  }

  isChandlerItem(file) {
    const frontmatter = this.getFrontmatter(file);
    return frontmatter.chandler === true || frontmatter.chandler_item === true;
  }

  async getChandlerItems() {
    const items = [];
    for (const file of this.app.vault.getMarkdownFiles()) {
      if (!this.isChandlerItem(file)) continue;
      const frontmatter = this.getFrontmatter(file);
      const triage = normalizeChoice(frontmatter.triage, TRIAGE_STATES) || "Inbox";
      const taskStatus = normalizeChoice(frontmatter.task_status, TASK_STATES) || "Open";

      items.push({
        file,
        title: asText(frontmatter.title).trim() || file.basename,
        triage,
        taskStatus,
        scheduledAt: frontmatter.scheduled_at,
        dueAt: frontmatter.due_at,
        ticklerAt: frontmatter.tickler_at,
        starred: frontmatter.starred === true,
        priority: frontmatter.priority,
        folder: file.parent instanceof TFolder && file.parent.path !== "/" ? file.parent.path : "",
      });
    }
    return items;
  }

  async processTicklers() {
    const now = new Date();
    for (const file of this.app.vault.getMarkdownFiles()) {
      if (!this.isChandlerItem(file)) continue;
      const frontmatter = this.getFrontmatter(file);
      const tickler = parseDate(frontmatter.tickler_at);
      if (!tickler || tickler > now) continue;

      const triage = normalizeChoice(frontmatter.triage, TRIAGE_STATES);
      if (triage !== "NOW") {
        await this.setFrontmatterValue(file, "triage", "NOW");
      }
    }
  }
};
