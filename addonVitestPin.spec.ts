import { readFileSync } from "node:fs";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { describe, expect, it } from "vitest";

const ADDON = "@storybook/addon-vitest";
const MINIMUM = "10.6.2";

function compareVersions(left: string, right: string): number {
  const leftParts = left.split(".").map((part) => Number.parseInt(part, 10));
  const rightParts = right.split(".").map((part) => Number.parseInt(part, 10));
  const length = Math.max(leftParts.length, rightParts.length);
  for (let index = 0; index < length; index += 1) {
    const difference = (leftParts[index] ?? 0) - (rightParts[index] ?? 0);
    if (difference !== 0) {
      return difference;
    }
  }
  return 0;
}

function lockedAddonVersion(): string {
  const lock = JSON.parse(readFileSync("package-lock.json", "utf8")) as {
    packages: Record<string, { version?: string }>;
  };
  const version = lock.packages[`node_modules/${ADDON}`]?.version;
  if (!version) {
    throw new Error(`missing lock entry for ${ADDON}`);
  }
  return version;
}

describe(ADDON, () => {
  it("rejects a locked version below 10.6.2", () => {
    expect(compareVersions("10.4.2", MINIMUM)).toBeLessThan(0);
    expect(compareVersions("10.6.1", MINIMUM)).toBeLessThan(0);
    expect(compareVersions(lockedAddonVersion(), MINIMUM)).toBeGreaterThanOrEqual(0);
  });

  it("keeps the vitest plugin registered for Storybook", () => {
    expect(typeof storybookTest).toBe("function");
    const main = readFileSync(".storybook/main.ts", "utf8");
    expect(main).toContain(`'${ADDON}'`);
    const manifest = JSON.parse(readFileSync("package.json", "utf8")) as {
      devDependencies: Record<string, string>;
    };
    const declared = manifest.devDependencies[ADDON]?.replace(/^\^/, "");
    expect(declared).toBeTruthy();
    expect(compareVersions(declared ?? "0.0.0", MINIMUM)).toBeGreaterThanOrEqual(0);
  });
});
