import { describe, expect, it, vi } from "vitest";
import { beforePromptBuild, agentEnd, llmOutput } from "./prompt-logger.js";

describe("prompt-logger hooks", () => {
  it("beforePromptBuild hook logs prompt and context", async () => {
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    await beforePromptBuild(
      {
        prompt: "Hello, how are you?",
        messages: [
          { role: "user", content: "Hi" },
          { role: "assistant", content: "I'm doing well, thanks!" },
        ],
      },
      {
        agentId: "test-agent",
        sessionId: "test-session",
        sessionKey: "test-key",
        workspaceDir: "/tmp/test",
        messageProvider: "test",
      },
    );

    const allLogs = logSpy.mock.calls.map((args) => args.join(" "));
    const fullLog = allLogs.join(" ");

    expect(fullLog).toContain("=== BEFORE PROMPT BUILD ===");
    expect(fullLog).toContain("Hello, how are you?");

    logSpy.mockRestore();
  });

  it("agentEnd hook logs session end", async () => {
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    await agentEnd(
      {
        messages: [{ role: "user", content: "test" }],
        success: true,
        durationMs: 100,
      },
      {
        agentId: "test-agent",
        sessionId: "test-session",
      },
    );

    const allLogs = logSpy.mock.calls.map((args) => args.join(" "));
    const fullLog = allLogs.join(" ");

    expect(fullLog).toContain("=== AGENT END ===");
    expect(fullLog).toContain("Success: true");

    logSpy.mockRestore();
  });

  it("llmOutput hook logs LLM output", async () => {
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    await llmOutput(
      {
        runId: "run-1",
        sessionId: "session-1",
        provider: "openai",
        model: "gpt-4",
        assistantTexts: ["Hello, world!"],
        usage: {
          input: 10,
          output: 20,
          total: 30,
        },
      },
      {
        agentId: "test-agent",
        sessionId: "session-1",
      },
    );

    const allLogs = logSpy.mock.calls.map((args) => args.join(" "));
    const fullLog = allLogs.join(" ");

    expect(fullLog).toContain("=== LLM OUTPUT ===");
    expect(fullLog).toContain("Hello, world!");

    logSpy.mockRestore();
  });
});
