import unittest
from pathlib import Path


MAIN_JS = Path(__file__).with_name("main.js")


class InboxPlanningContractTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.source = MAIN_JS.read_text(encoding="utf-8")

    def test_new_tickets_leave_scheduled_and_due_dates_unset(self):
        create_block = self.source.split("scheduled_at: ${createdAtLocal}", 1)[0]
        self.assertIn("triage: Inbox", create_block)

        new_ticket_section = self.source[
            self.source.index("const content = `---"):
            self.source.index("const file = await this.app.vault.create")
        ]
        self.assertIn("scheduled_at:", new_ticket_section)
        self.assertIn("due_at:", new_ticket_section)
        self.assertIn("scheduled_at:\ndue_at:", new_ticket_section)

    def test_planning_sections_require_non_inbox_triage(self):
        for section, field in (
            ("scheduled", "scheduledAt"),
            ("due", "dueAt"),
        ):
            start = self.source.index(f"const {section} =")
            end = self.source.index("\n    const ", start + 1)
            section_source = self.source[start:end]
            self.assertIn(f"parseDate(item.{field})", section_source)
            self.assertIn("isPlanningEligible(item)", section_source)

        overdue_section = self.source[
            self.source.index("const overdue ="):
            self.source.index("const alarms =", self.source.index("const overdue ="))
        ]
        self.assertIn("isPlanningEligible(item)", overdue_section)

    def test_done_triage_items_are_not_overdue(self):
        overdue_section = self.source[
            self.source.index("const overdue ="):
            self.source.index("const alarms =", self.source.index("const overdue ="))
        ]
        self.assertIn("isPlanningEligible(item)", overdue_section)

        due_section = self.source[
            self.source.index("const due ="):
            self.source.index("    const overdue =", self.source.index("const due ="))
        ]
        self.assertIn("isPlanningEligible(item)", due_section)

    def test_only_now_and_later_items_are_plannable(self):
        self.assertIn('function isPlanningEligible', self.source)
        self.assertIn('item.triage === "NOW"', self.source)
        self.assertIn('item.triage === "LATER"', self.source)

        for section in ("scheduled", "due"):
            start = self.source.index(f"const {section} =")
            end = self.source.index("\n    const ", start + 1)
            section_source = self.source[start:end]
            self.assertIn("isPlanningEligible(item)", section_source)

    def test_dashboard_date_dropdowns_are_enabled_for_every_triage_status(self):
        controls_section = self.source[
            self.source.index("const scheduledLabel ="):
            self.source.index('if (item.taskStatus === "Voltooid"', self.source.index("const scheduledLabel ="))
        ]
        self.assertNotIn("scheduledSelect.disabled", controls_section)
        self.assertNotIn("dueSelect.disabled", controls_section)


if __name__ == "__main__":
    unittest.main()
