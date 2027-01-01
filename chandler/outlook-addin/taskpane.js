/* global Office */

Office.onReady(() => {
  const status = document.getElementById("status");
  const summary = document.getElementById("mail-summary");
  const ticketSelect = document.getElementById("ticket");
  const titleInput = document.getElementById("new-title");
  const summaryInput = document.getElementById("summary");

  Office.context.mailbox.item.subject.getAsync((subjectResult) => {
    if (subjectResult.status !== Office.AsyncResultStatus.Succeeded) return;
    titleInput.value = subjectResult.value || "";
    summary.textContent = `Onderwerp: ${subjectResult.value || "(geen onderwerp)"}`;
  });

  Office.context.mailbox.item.sender.getAsync((senderResult) => {
    if (senderResult.status !== Office.AsyncResultStatus.Succeeded) return;
    const sender = senderResult.value;
    summary.textContent += `\nVan: ${sender.displayName || ""} <${sender.emailAddress || ""}>`;
  });

  loadTickets();

  document.getElementById("link-button").addEventListener("click", async () => {
    status.textContent = "Koppelen...";
    try {
      const item = Office.context.mailbox.item;
      const subject = await asyncOutlookValue(item.subject);
      const sender = await asyncOutlookValue(item.sender);
      const itemId = item.itemId || "";
      const conversationId = item.conversationId || "";
      const webLink = item.webLink || "";

      const response = await fetch("/api/link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ticketPath: ticketSelect.value || null,
          title: titleInput.value.trim(),
          subject,
          sender: sender ? `${sender.displayName || ""} <${sender.emailAddress || ""}>`.trim() : "",
          itemId,
          conversationId,
          webLink,
          summary: summaryInput.value,
        }),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Koppelen mislukt");
      status.textContent = `Gekoppeld: ${result.path}`;
      await loadTickets();
    } catch (error) {
      status.textContent = `Fout: ${error.message}`;
    }
  });

  async function loadTickets() {
    try {
      const response = await fetch("/api/tickets");
      if (!response.ok) throw new Error("Tickets konden niet worden gelezen");
      const tickets = await response.json();
      for (const option of [...ticketSelect.querySelectorAll("option:not(:first-child)")]) {
        option.remove();
      }
      for (const ticket of tickets) {
        const option = document.createElement("option");
        option.value = ticket.path;
        option.textContent = ticket.title;
        ticketSelect.appendChild(option);
      }
    } catch (error) {
      status.textContent = `Fout: ${error.message}`;
    }
  }

  function asyncOutlookValue(property) {
    return new Promise((resolve) => {
      if (property && typeof property.getAsync === "function") {
        property.getAsync((result) => {
          resolve(result.status === Office.AsyncResultStatus.Succeeded ? result.value : "");
        });
      } else {
        resolve(property || "");
      }
    });
  }
});
