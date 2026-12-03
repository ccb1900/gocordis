import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseExecutionCenter, parseFileDetails } from "./dto";

const fixture = (name: string): unknown => JSON.parse(
  readFileSync(new URL(`../test-fixtures/${name}`, import.meta.url), "utf-8"));

describe("industrial wire contract shared with C#", () => {
  it("parses the canonical execution-center payload", () => {
    const center = parseExecutionCenter(fixture("execution-center.json"));
    expect(center.runs[0]).toMatchObject({
      id: "run-1", runId: "run-1", collectionId: "run-1", workflowId: "workflow-1",
    });
    expect(center.deliveries[0]).toMatchObject({
      id: "delivery-1", collectionFileId: "file-1", runId: "run-1",
      targetId: "target-1", targetKind: "record",
    });
  });

  it("parses the canonical file-details payload", () => {
    const files = parseFileDetails(fixture("file-details.json"));
    expect(files[0]).toMatchObject({
      id: "file-1", collectionId: "run-1", runId: "run-1",
      path: "20261128.csv", sourceResourceId: "source-1",
    });
    expect(files[0].deliveries[0]).toMatchObject({
      id: "delivery-1", collectionFileId: "file-1", runId: "run-1",
      targetId: "target-1", accepted: 1, rejected: 0, warnings: 0,
    });
    expect(files[0].checks[0]).toMatchObject({
      id: "check-file-1-target-1", targetId: "target-1", status: "OK",
      fileRows: 1, parsedRows: 1, databaseRows: 1,
      fileColumns: 2, storedColumns: 2,
    });
  });
});
