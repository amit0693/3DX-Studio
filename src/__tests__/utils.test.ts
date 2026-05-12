import { describe, it, expect } from "vitest";
import { formatCurrency, formatFileSize, ORDER_STATUS_LABELS } from "@/lib/utils";

describe("formatCurrency", () => {
  it("formats USD correctly", () => {
    expect(formatCurrency(100)).toBe("$100.00");
    expect(formatCurrency(0)).toBe("$0.00");
  });
});

describe("formatFileSize", () => {
  it("formats bytes correctly", () => {
    expect(formatFileSize(0)).toBe("0 B");
    expect(formatFileSize(1024)).toBe("1 KB");
    expect(formatFileSize(1048576)).toBe("1 MB");
  });
});

describe("ORDER_STATUS_LABELS", () => {
  it("has all pipeline statuses", () => {
    const statuses = ["quote_requested", "reviewed", "quoted", "paid", "printing", "post_processing", "shipped", "delivered", "cancelled"];
    statuses.forEach(s => expect(ORDER_STATUS_LABELS[s]).toBeDefined());
  });
});
