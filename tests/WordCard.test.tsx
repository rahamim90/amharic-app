import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WordCard } from "@/components/learning/WordCard";

describe("WordCard", () => {
  it("renders the fidel script, both transliterations, and the Hebrew translation", () => {
    render(
      <WordCard
        fidel="ሰላም"
        translitLatin="selam"
        translitHebrew="סלאם"
        translationHe="שלום"
        contextTag="casual"
      />,
    );

    expect(screen.getByText("ሰላም")).toBeInTheDocument();
    expect(screen.getByText("selam")).toBeInTheDocument();
    expect(screen.getByText("· סלאם")).toBeInTheDocument();
    expect(screen.getByText("שלום")).toBeInTheDocument();
    expect(screen.getByText("יומיומי")).toBeInTheDocument();
  });

  it("hides transliteration when showTransliteration is false", () => {
    render(
      <WordCard
        fidel="ሰላም"
        translitLatin="selam"
        translitHebrew="סלאם"
        translationHe="שלום"
        showTransliteration={false}
      />,
    );

    expect(screen.queryByText("selam")).not.toBeInTheDocument();
  });

  it("disables the audio button when no approved audio exists yet", () => {
    render(
      <WordCard fidel="ሰላም" translitLatin="selam" translitHebrew="סלאם" translationHe="שלום" />,
    );

    expect(screen.getByRole("button", { name: /השמע הגייה/ })).toBeDisabled();
  });
});
