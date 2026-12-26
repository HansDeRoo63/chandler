const {
  ItemView,
  Notice,
  Plugin,
  TFolder,
} = require("obsidian");

const VIEW_TYPE = "chandler-mvp-dashboard";

const TRIAGE_STATES = ["Inbox", "NOW", "LATER", "DONE"];
const TASK_STATES = ["Open", "In uitvoering", "Geblokkeerd", "Voltooid", "Geannuleerd"];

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

    const title = container.createEl("h2", { text: "Chandler MVP dashboard" });
    title.addClass("chandler-dashboard-title");

    const refresh = container.createEl("button", { text: "Vernieuwen" });
    refresh.addEventListener("click", () => this.render());

    const items = await this.plugin.getChandlerItems();
    const now = new Date();

    const inbox = items.filter((item) => item.triage === "Inbox");
    const nowItems = items.filter((item) => item.triage === "NOW");
    const laterItems = items.filter((item) => item.triage === "LATER");
    const doneItems = items.filter((item) => item.triage === "DONE");
    const scheduled = items
      .filter((item) => parseDate(item.scheduledAt))
      .sort((a, b) => parseDate(a.scheduledAt) - parseDate(b.scheduledAt));
    const due = items
      .filter((item) => parseDate(item.dueAt))
      .sort((a, b) => parseDate(a.dueAt) - parseDate(b.dueAt));
    const overdue = due.filter((item) => parseDate(item.dueAt) < now && item.taskStatus !== "Voltooid");
    const alarms = items
      .filter((item) => parseDate(item.ticklerAt) && parseDate(item.ticklerAt) <= now)
      .sort((a, b) => parseDate(a.ticklerAt) - parseDate(b.ticklerAt));

    this.renderSection(container, "Inbox", inbox);
    this.renderSection(container, "NOW", nowItems);
    this.renderSection(container, "LATER", laterItems);
    this.renderSection(container, "DONE", doneItems);
    this.renderSection(container, "Scheduled", scheduled);
    this.renderSection(container, "Due", due);
    this.renderSection(container, "Overdue", overdue);
    this.renderSection(container, "Verschuldigde ticklers", alarms);
  }

  renderSection(container, name, items) {
    const section = container.createDiv();
    section.createEl("h3", { text: `${name} (${items.length})` });

    if (items.length === 0) {
      section.createEl("p", { text: "Geen items." });
      return;
    }

    for (const item of items) {
      const row = section.createDiv({ cls: "chandler-dashboard-row" });
      const link = row.createEl("a", {
        text: item.title,
        href: "#",
      });
      link.addEventListener("click", (event) => {
        event.preventDefault();
        this.plugin.openFile(item.file);
      });

      const meta = [];
      if (item.folder) meta.push(`Map: ${item.folder}`);
      if (item.taskStatus) meta.push(`Taak: ${item.taskStatus}`);
      if (item.scheduledAt) meta.push(`Scheduled: ${formatDate(item.scheduledAt)}`);
      if (item.dueAt) meta.push(`Due: ${formatDate(item.dueAt)}`);
      if (item.ticklerAt) meta.push(`Tickler: ${formatDate(item.ticklerAt)}`);
      if (meta.length) row.createEl("small", { text: meta.join(" • ") });

      const triageLabel = row.createEl("label", { text: "Triage " });
      const triage = triageLabel.createEl("select");
      for (const choice of TRIAGE_STATES) {
        triage.createEl("option", { text: choice, attr: { value: choice } });
      }
      triage.value = item.triage;
      triage.addEventListener("change", async () => {
        await this.plugin.setFrontmatterValue(item.file, "triage", triage.value);
        await this.render();
      });

      const taskLabel = row.createEl("label", { text: "Taak " });
      const task = taskLabel.createEl("select");
      for (const choice of TASK_STATES) {
        task.createEl("option", { text: choice, attr: { value: choice } });
      }
      if (item.taskStatus) task.value = item.taskStatus;
      task.addEventListener("change", async () => {
        await this.plugin.setFrontmatterValue(item.file, "task_status", task.value);
        await this.render();
      });

      if (item.taskStatus === "Voltooid" && item.triage !== "DONE") {
        const suggest = row.createEl("button", { text: "Voltooid — DONE bevestigen" });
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
    this.registerView(VIEW_TYPE, (leaf) => new ChandlerDashboardView(leaf, this));

    this.addRibbonIcon("layout-dashboard", "Open Chandler MVP dashboard", () => {
      this.activateDashboard();
    });

    this.addCommand({
      id: "open-chandler-mvp-dashboard",
      name: "Open Chandler MVP dashboard",
      callback: () => this.activateDashboard(),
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

    await this.processTicklers();
    this.ticklerInterval = window.setInterval(() => this.processTicklers(), 60 * 1000);
  }

  onunload() {
    if (this.ticklerInterval) window.clearInterval(this.ticklerInterval);
  }

  async activateDashboard() {
    const { workspace } = this.app;
    let leaf = workspace.getLeavesOfType(VIEW_TYPE)[0];
    if (!leaf) {
      leaf = workspace.getRightLeaf(false);
      if (!leaf) return;
      await leaf.setViewState({ type: VIEW_TYPE, active: true });
    }
    await workspace.revealLeaf(leaf);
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
