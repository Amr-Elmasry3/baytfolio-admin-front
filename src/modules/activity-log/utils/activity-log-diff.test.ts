import { describe, expect, it } from "vitest";

import { activityLogEntries } from "../data/activity-log.data";

import { buildDiffLines, formatStateValue } from "./activity-log-diff";

describe("activity log diff utils", () => {
  it("formats state values as JSON literals", () => {
    expect(formatStateValue("ACTIVE")).toBe('"ACTIVE"');
    expect(formatStateValue(150000)).toBe("150000");
    expect(formatStateValue(true)).toBe("true");
    expect(formatStateValue(["furniture", "decor"])).toBe(
      '["furniture", "decor"]',
    );
  });

  it("flags only the lines whose values changed", () => {
    const [firstLog] = activityLogEntries;

    if (!firstLog) {
      throw new Error("First activity log fixture is missing");
    }

    const newLines = buildDiffLines(firstLog.newState, firstLog.previousState);
    const changedKeys = newLines
      .filter((line) => line.changed)
      .map((line) => line.key);

    expect(changedKeys).toEqual([
      "max_budget_limit_sar",
      "can_modify_commission",
      "require_dual_signoff",
      "updated_at",
      "approved_by_ref",
    ]);
    expect(newLines[0]?.text).toBe("{");
    expect(newLines[newLines.length - 1]?.text).toBe("}");
  });

  it("renders each side with only its own keys", () => {
    const [firstLog] = activityLogEntries;

    if (!firstLog) {
      throw new Error("First activity log fixture is missing");
    }

    const previousLines = buildDiffLines(
      firstLog.previousState,
      firstLog.newState,
    );
    const newLines = buildDiffLines(firstLog.newState, firstLog.previousState);

    expect(previousLines.some((line) => line.key === "approved_by_ref")).toBe(
      false,
    );
    expect(
      newLines.find((line) => line.key === "approved_by_ref")?.changed,
    ).toBe(true);
  });
});
