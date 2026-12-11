import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

/**
 * Allure teardown to generate HTML report after tests complete.
 *
 * @returns {Promise<void>} Resolves after report generation or skips gracefully if Java/Allure CLI is unavailable.
 */
async function allureTearDown() {
  const runDir = readFileSync(".allure-memory", "utf8").trim();

  console.log("[Allure] Generating serve report. Please wait...");
  try {
    execSync(
      `npx allure generate ${runDir}/1_result --clean -o ${runDir}/2_report_serve`,
      { stdio: "pipe" },
    );
    console.log(`[Allure] Serve report -> ${runDir}/2_report_serve`);
  } catch {
    console.warn(
      `[Allure] Raw results saved at ${runDir}/1_result (skipped HTML generation: Java runtime or allure CLI not available).`,
    );
  }
}

export default allureTearDown;
