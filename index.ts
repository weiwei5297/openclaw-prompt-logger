import type { OpenClawPluginDefinition } from "../../src/plugins/types.js";
import { beforePromptBuild, agentEnd, llmOutput } from "./prompt-logger.js";

export default {
  id: "prompt-logger",
  name: "Prompt Logger",
  version: "1.0.0",
  description: "Log prompts and LLM outputs for debugging",
  register: (api) => {
    api.on("before_prompt_build", beforePromptBuild);
    api.on("agent_end", agentEnd);
    api.on("llm_output", llmOutput);
  },
} satisfies OpenClawPluginDefinition;
