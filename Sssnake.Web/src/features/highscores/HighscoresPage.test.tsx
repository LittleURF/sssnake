import { render, screen, within } from "@testing-library/react";
import type { ComponentPropsWithoutRef } from "react";
import { HighscoresPage } from "./HighscoresPage";
import * as getHighscoresModule from "./api/getHighscores";
import type { HighscoreEntry } from "./types";

vi.mock("framer-motion", () => ({
  motion: {
    li: ({ children, ...props }: ComponentPropsWithoutRef<"li">) => (
      <li {...props}>{children}</li>
    ),
  },
}));

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children }: { children: React.ReactNode }) => <a>{children}</a>,
}));

function mockHighscores(entries: HighscoreEntry[]) {
  vi.spyOn(getHighscoresModule, "useHighscores").mockReturnValue({
    data: entries,
    isLoading: false,
  } as ReturnType<typeof getHighscoresModule.useHighscores>);
}

describe("/highscores route", () => {
  afterEach(() => vi.restoreAllMocks());

  it("renders seeded highscores in descending score order", async () => {
    mockHighscores([
      { id: "1", score: 420, recordedAt: new Date("2026-05-02T00:00:00.000Z") },
      { id: "2", score: 120, recordedAt: new Date("2026-05-01T00:00:00.000Z") },
    ]);

    render(<HighscoresPage />);

    expect(
      await screen.findByRole("heading", { name: /highscores/i }),
    ).toBeTruthy();

    const items = await screen.findAllByRole("listitem");

    expect(within(items[0]).getByText("420")).toBeTruthy();
    expect(within(items[1]).getByText("120")).toBeTruthy();
  });
});