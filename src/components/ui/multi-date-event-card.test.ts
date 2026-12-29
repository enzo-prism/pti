import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { buildEventListing } from "@/data/events";
import { MultiDateEventCard } from "@/components/ui/multi-date-event-card";

describe("practice transition seminar registration", () => {
  it.each([
    ["2026-12-30", 3, "/events/practice-transition-seminar#register"],
    ["2027-03-13", 2, "/events/practice-transition-seminar#register"],
    ["2027-07-31", 1, "/events/practice-transition-seminar/october-15-2027-sacramento#register"],
    ["2027-10-16", 0, null],
  ] as const)("offers the remaining dates on %s", (date, count, href) => {
    const group = buildEventListing(new Date(`${date}T18:00:00Z`)).find(
      (event) => event.isEventGroup && event.type === "seminar"
    );
    if (!group?.eventDates) throw new Error("Missing grouped seminar");
    expect(group.eventDates.filter((event) => !event.isPast)).toHaveLength(count);

    const markup = renderToStaticMarkup(createElement(MultiDateEventCard, {
      ...group,
      eventDates: group.eventDates,
      getEventTypeColor: () => "",
    }));
    const links = [...markup.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>Register for a Seminar<\/a>/g)];
    expect(links.map((link) => link[1])).toEqual(href ? [href] : []);
  });
});

describe("grouped Panel of Experts card", () => {
  it.each(["2026-11-09T12:00:00-08:00", "2027-10-01T12:00:00-07:00"])(
    "keeps neutral copy and availability actions as of %s",
    (referenceDate) => {
      const group = buildEventListing(new Date(referenceDate)).find(
        (event) => event.isEventGroup && event.title === "Panel of Experts Dinner"
      );
      expect(group).toBeDefined();
      if (!group) throw new Error("Missing grouped Panel of Experts dinner");

      expect(group.description).toBe(
        "A Panel of Experts dinner. Contact Michael at Michael@dental-strategies.com for the time, program, and reservation details."
      );
      expect(group.description).not.toMatch(
        /Sacramento|Los Angeles|Orange County|Thousand Oaks|Pasadena|El Segundo|Bakersfield|January/i
      );
      expect(group.registrationLink).toBe(
        "mailto:Michael@dental-strategies.com?subject=Panel%20of%20Experts%20Dinner%202027"
      );

      const markup = renderToStaticMarkup(createElement(MultiDateEventCard, {
        title: group.title,
        description: group.description,
        type: group.type,
        registrationLink: group.registrationLink,
        eventDates: group.eventDates!,
        isPast: group.isPast,
        soldOut: group.soldOut,
        getEventTypeColor: () => "",
      }));
      const links = [...markup.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)]
        .map(([, href, content]) => ({ href, label: content.replace(/<[^>]*>/g, "").trim() }));
      expect(links).toContainEqual({
        href: group.registrationLink,
        label: "Confirm Availability",
      });
      expect(links.every((link) => link.href === group.registrationLink)).toBe(true);
      expect(markup).not.toContain("Call PTI");
      expect(markup).not.toMatch(/Email us to register|Alternative Email/);
    }
  );
});
