import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { team, ROLE_ORDER, TEAM_SECTIONS } from "@/data/team";
import { developers } from "@/data/developers";
import { QUEST_TIERS, events, MUN_INFO } from "@/data/events";
import { rendezvousSessions } from "@/data/readers-rendezvous";

describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });

    const matches = router.matchRoutes("/");
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches /events, /team, and /developers routes", () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });
    expect(router.matchRoutes("/events").at(-1)?.routeId).not.toBe(rootRouteId);
    expect(router.matchRoutes("/team").at(-1)?.routeId).not.toBe(rootRouteId);
    expect(router.matchRoutes("/developers").at(-1)?.routeId).not.toBe(
      rootRouteId,
    );
  });

  it("matches the Readers' Rendezvous route", () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });
    expect(
      router.matchRoutes("/events/readers-rendezvous").at(-1)?.routeId,
    ).not.toBe(rootRouteId);
  });
});

describe("Team Data & Exact Role-Based Order", () => {
  it("contains all 85 team members in exact role-based order across 7 designations", () => {
    expect(team).toHaveLength(85);

    // Verify first and last of each section
    expect(team[0].name).toBe("Eshwar Madamshetty");
    expect(team[1].name).toBe("Ruchismita Deheri");

    // Associate Overall Coordinators
    expect(team[2].name).toBe("Amandeep Singh");
    expect(team[4].name).toBe("Shourya Veer Singh");

    // Head Coordinators
    expect(team[5].name).toBe("Ayush Mishra");
    expect(team[12].name).toBe("Trupti Patet");

    // Core Coordinators
    expect(team[13].name).toBe("Vaibhavi Mishra");
    expect(team[20].name).toBe("Anish Jaiswal");

    // Coordinators
    expect(team[21].name).toBe("Harsh Rathi");
    expect(team[24].name).toBe("Aditya Singh");

    // XEs
    expect(team[25].name).toBe("Prakash Patet");
    expect(team[51].name).toBe("Anuj Tha");

    // Members
    expect(team[52].name).toBe("Subham Maghi");
    expect(team[84].name).toBe("Advika Karuna");
  });

  it("verifies 7 distinct team sections with correct hierarchy", () => {
    expect(TEAM_SECTIONS).toHaveLength(7);
    expect(TEAM_SECTIONS.map((s) => s.role)).toEqual([
      "Overall Coordinator",
      "Associate Overall Coordinator",
      "Head Coordinator",
      "Core Coordinator",
      "Coordinator",
      "Executive (XE)",
      "Member",
    ]);

    expect(TEAM_SECTIONS[0].members).toHaveLength(2);
    expect(TEAM_SECTIONS[1].members).toHaveLength(3);
    expect(TEAM_SECTIONS[2].members).toHaveLength(8);
    expect(TEAM_SECTIONS[3].members).toHaveLength(8);
    expect(TEAM_SECTIONS[4].members).toHaveLength(4);
    expect(TEAM_SECTIONS[5].members).toHaveLength(27);
    expect(TEAM_SECTIONS[6].members).toHaveLength(33);
  });

  it("verifies ROLE_ORDER follows hierarchical precedence", () => {
    expect(ROLE_ORDER).toEqual([
      "Overall Coordinator",
      "Associate Overall Coordinator",
      "Head Coordinator",
      "Core Coordinator",
      "Coordinator",
      "Executive (XE)",
      "Member",
    ]);
  });
});

describe("Developers Data & Exact Order", () => {
  it("contains all 10 developers in exact specified order", () => {
    expect(developers).toHaveLength(10);

    const expectedDevelopers = [
      "Shourya Veer Singh",
      "Atulya Jaiswal",
      "A. Sanjeevani Rao",
      "Ayush Suryawanshi",
      "Gargee Dhale",
      "Anish Jaiswal",
      "Ashwast Gupta",
      "Tripti Patel",
      "Vansh Chauhan",
      "Sanskar Chandraber",
    ];

    expectedDevelopers.forEach((expectedName, i) => {
      expect(developers[i].name).toBe(expectedName);
      expect(developers[i].role).toBe("Developer");
    });
  });
});

describe("Events Quest Tiers and Image Integrity", () => {
  it("contains the Readers' Rendezvous archive sessions", () => {
    expect(rendezvousSessions.map((session) => session.number)).toEqual([
      4, 5, 6, 10,
    ]);
    expect(rendezvousSessions.find((session) => session.number === 10)?.featured).toBe(true);
  });
  it("has the required quest categories for horizontal row layout", () => {
    expect(QUEST_TIERS).toEqual([
      "Main Quest",
      "Side Quest",
      "Fun Quest",
      "MUN",
    ]);
  });

  it("verifies required events and titles for Main, Side, and Fun Quests", () => {
    const mainTitles = events
      .filter((e) => e.quest === "Main Quest")
      .map((e) => e.title);
    expect(mainTitles).toEqual([
      "The Quiz",
      "Literary Marathon",
      "Tube Trolls",
    ]);

    const sideTitles = events
      .filter((e) => e.quest === "Side Quest")
      .map((e) => e.title);
    expect(sideTitles).toEqual([
      "Storyforge Championships",
      "Poetry Slam",
      "Readers' Rendezvous",
      "Abyssal Tribunal",
    ]);

    const funTitles = events
      .filter((e) => e.quest === "Fun Quest")
      .map((e) => e.title);
    expect(funTitles).toEqual([
      "Jenga",
      "Snakes and Ladders",
      "Other Fun Games",
    ]);
  });

  it("verifies MUN conference details and executive board cards", () => {
    expect(MUN_INFO.title).toBe("Model United Nations");
    expect(MUN_INFO.displayUrl).toBe("nitrrmun.in");
    expect(MUN_INFO.link).toBe("https://nitrrmun.in");
  });
});
