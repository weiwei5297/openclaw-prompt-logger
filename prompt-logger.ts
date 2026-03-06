import type {
  PluginHookBeforePromptBuildEvent,
  PluginHookBeforePromptBuildResult,
  PluginHookAgentEndEvent,
  PluginHookLlmOutputEvent,
  PluginHookAgentContext,
} from "../../src/plugins/types.js";

export const beforePromptBuild = async (
  event: PluginHookBeforePromptBuildEvent,
  ctx: PluginHookAgentContext,
): Promise<PluginHookBeforePromptBuildResult | void> => {
  console.log("\n=== BEFORE PROMPT BUILD ===");
  console.log("Context:", {
    agentId: ctx.agentId,
    sessionKey: ctx.sessionKey,
    sessionId: ctx.sessionId,
    workspaceDir: ctx.workspaceDir,
    messageProvider: ctx.messageProvider,
  });
  console.log("Prompt length:", event.prompt.length);
  console.log(
    "Prompt preview:",
    event.prompt.substring(0, 500) + (event.prompt.length > 500 ? "..." : ""),
  );
  console.log("Messages count:", event.messages.length);
  console.log("========================\n");
};

export const agentEnd = async (
  event: PluginHookAgentEndEvent,
  ctx: PluginHookAgentContext,
): Promise<void> => {
  console.log("\n=== AGENT END ===");
  console.log("Context:", {
    agentId: ctx.agentId,
    sessionKey: ctx.sessionKey,
    sessionId: ctx.sessionId,
    workspaceDir: ctx.workspaceDir,
    messageProvider: ctx.messageProvider,
  });
  console.log("Success:", event.success);
  console.log("Duration:", event.durationMs, "ms");
  console.log("Error:", event.error || "none");
  console.log("Messages count:", event.messages.length);
  console.log("================\n");
};

export const llmOutput = async (
  event: PluginHookLlmOutputEvent,
  ctx: PluginHookAgentContext,
): Promise<void> => {
  console.log("\n=== LLM OUTPUT ===");
  console.log("Context:", {
    agentId: ctx.agentId,
    sessionKey: ctx.sessionKey,
    sessionId: ctx.sessionId,
    workspaceDir: ctx.workspaceDir,
    messageProvider: ctx.messageProvider,
  });
  console.log("Provider:", event.provider);
  console.log("Model:", event.model);
  console.log("Assistant texts count:", event.assistantTexts.length);
  console.log(
    "Assistant text preview:",
    event.assistantTexts[0]?.substring(0, 500) +
      (event.assistantTexts[0]?.length > 500 ? "..." : ""),
  );
  console.log("Usage:", event.usage);
  console.log("================\n");
};
