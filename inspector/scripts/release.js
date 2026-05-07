#!/usr/bin/env node

const {execSync} = require("child_process");
const {readFileSync, writeFileSync} = require("fs");
const {join} = require("path");
const {prompt} = require("inquirer");

const print = (...parts) => process.stdout.write(parts.join(" ") + "\n");
const printError = (...parts) => process.stderr.write(parts.join(" ") + "\n");

const ROOT_DIR = join(__dirname, "..");
const PACKAGE_JSON = join(ROOT_DIR, "package.json");
const CHANGELOG_MD = join(ROOT_DIR, "CHANGELOG.md");

async function main() {
  // Get current version
  const pkg = JSON.parse(readFileSync(PACKAGE_JSON, "utf8"));
  const currentVersion = pkg.version;

  // Prompt for release type
  const {releaseType} = await prompt({
    type: "list",
    name: "releaseType",
    message: "Select release type:",
    choices: ["patch", "minor", "major"],
  });

  // Prompt for changelog entry
  const {changes} = await prompt({
    type: "editor",
    name: "changes",
    message: "Enter changelog entries (one per line):",
  });

  // Bump version
  execSync(`npm version ${releaseType} --no-git-tag-version`);

  // Get new version
  const newPkg = JSON.parse(readFileSync(PACKAGE_JSON, "utf8"));
  const newVersion = newPkg.version;

  // Update changelog
  const changelog = readFileSync(CHANGELOG_MD, "utf8");
  const date = new Date().toISOString().split("T")[0];
  const newEntry = `
## [${newVersion}] - ${date}

${changes
  .split("\n")
  .map(line => line.trim())
  .filter(Boolean)
  .map(line => `- ${line}`)
  .join("\n")}
`;

  writeFileSync(
    CHANGELOG_MD,
    changelog.replace("# Changelog", `# Changelog\n${newEntry}`),
  );

  // Stage changes
  execSync("git add package.json package-lock.json CHANGELOG.md");

  // Commit
  execSync(`git commit -m "chore: release v${newVersion}"`);

  // Create tag
  execSync(`git tag v${newVersion}`);

  print(`
🎉 Release v${newVersion} prepared!

Next steps:
1. Review the changes:
   git show HEAD

2. Push the release:
   git push origin main --tags

3. Publish to npm:
   npm publish

4. Create a GitHub release:
   https://github.com/yourusername/inspector/releases/new?tag=v${newVersion}
`);
}

main().catch(error => {
  printError("Release failed:", error);
  process.exit(1);
});
