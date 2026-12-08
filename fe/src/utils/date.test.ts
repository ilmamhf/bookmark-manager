import { describe, it, expect } from "vitest";
import { formatDate } from "./date";
import type { Bookmark } from "../features/bookmarks";

describe("formatDate", () => {
  it("format date to dd Mon yyyy, eg 01 Jan 2026", () => {
    // Arrange
    const bookmarks: Bookmark[] = [
      {
        id: 1,
        title: "Claude",
        url: "claude.ai",
        description:
          "An AI assistant built by Anthropic designed for deep writing analysis, complex coding, and document processing.",
        tags: ["Tools", "AI", "Productivity"],
        visitCount: 24,
        lastVisitedAt: "2026-10-12T08:34:21.000Z",
        updatedAt: "2026-10-10T14:22:45.000Z",
        createdAt: "2026-09-01T03:15:12.000Z",
        isArchived: false,
        isPinned: true,
      },
    ];

    // Act
    const result = formatDate(bookmarks[0].updatedAt);

    // Assert
    expect(result).toEqual("10 Okt 2026");
  });
});
