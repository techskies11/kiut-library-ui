import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const PACKAGE = "storybook";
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

function lockedStorybookVersions(): string[] {
  const lock = JSON.parse(readFileSync("package-lock.json", "utf8")) as {
    packages: Record<string, { version?: string }>;
  };
  const versions = Object.entries(lock.packages)
    .filter(
      ([name]) =>
        name === `node_modules/${PACKAGE}` ||
        name.endsWith(`/node_modules/${PACKAGE}`),
    )
    .map(([, entry]) => entry.version)
    .filter((version): version is string => Boolean(version));
  if (versions.length === 0) {
    throw new Error(`missing lock entry for ${PACKAGE}`);
  }
  return versions;
}

describe(PACKAGE, () => {
  it("rejects a locked version below 10.6.2", () => {
    expect(compareVersions("10.4.6", MINIMUM)).toBeLessThan(0);
    expect(compareVersions("10.6.1", MINIMUM)).toBeLessThan(0);
    for (const version of lockedStorybookVersions()) {
      expect(compareVersions(version, MINIMUM)).toBeGreaterThanOrEqual(0);
    }
  });

  it("keeps the Storybook dev and build scripts", () => {
    const manifest = JSON.parse(readFileSync("package.json", "utf8")) as {
      scripts: Record<string, string>;
      devDependencies: Record<string, string>;
    };
    expect(manifest.scripts.storybook).toBe("storybook dev -p 6006");
    expect(manifest.scripts["build-storybook"]).toBe("storybook build");
    const main = readFileSync(".storybook/main.ts", "utf8");
    expect(main).toContain("name: '@storybook/vue3-vite'");
    const version = execFileSync(
      process.execPath,
      ["node_modules/storybook/dist/bin/dispatcher.js", "--version"],
      { encoding: "utf8" },
    ).trim();
    expect(compareVersions(version, MINIMUM)).toBeGreaterThanOrEqual(0);
    const declared = manifest.devDependencies[PACKAGE]?.replace(/^\^/, "");
    expect(declared).toBeTruthy();
    expect(compareVersions(declared ?? "0.0.0", MINIMUM)).toBeGreaterThanOrEqual(0);
  });
});
