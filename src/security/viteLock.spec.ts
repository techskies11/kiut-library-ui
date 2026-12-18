/// <reference types="node" />
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const MINIMUM = [7, 3, 8] as const;

type LockFile = {
  packages: Record<string, { version?: string }>;
};

type PackageJson = {
  devDependencies: Record<string, string>;
  scripts: Record<string, string>;
};

function parseVersion(version: string): number[] {
  const core = version.split("-")[0] ?? version;
  return core.split(".").map((part) => Number(part));
}

function isAtLeast(version: string, minimum: readonly number[]): boolean {
  const parts = parseVersion(version);
  for (let index = 0; index < minimum.length; index += 1) {
    const actual = parts[index] ?? 0;
    const required = minimum[index] ?? 0;
    if (actual > required) {
      return true;
    }
    if (actual < required) {
      return false;
    }
  }
  return true;
}

function caretFloor(range: string): string | undefined {
  const match = /^\^(\d+\.\d+\.\d+)/.exec(range);
  return match?.[1];
}

describe("vite dependency pin", () => {
  const packageJson = JSON.parse(
    readFileSync("package.json", "utf8"),
  ) as PackageJson;
  const lockFile = JSON.parse(
    readFileSync("package-lock.json", "utf8"),
  ) as LockFile;

  it("rejects a locked vite below 7.3.8", () => {
    const locked = Object.entries(lockFile.packages)
      .filter(
        ([name]) =>
          name === "node_modules/vite" || name.endsWith("/node_modules/vite"),
      )
      .map(([, entry]) => entry.version)
      .filter((version): version is string => Boolean(version));

    expect(locked.length).toBeGreaterThan(0);
    for (const version of locked) {
      expect(isAtLeast(version, MINIMUM)).toBe(true);
    }
  });

  it("keeps the library build on a vite range that cannot install below 7.3.8", () => {
    const range = packageJson.devDependencies.vite;
    const floor = caretFloor(range);
    expect(floor).toBeDefined();
    expect(isAtLeast(floor ?? "0.0.0", MINIMUM)).toBe(true);
    expect(packageJson.scripts.build).toContain("vite build");
    expect(packageJson.scripts["build:lib"]).toContain("vite build");
    expect(packageJson.scripts.dev).toBe("vite");
  });
});
