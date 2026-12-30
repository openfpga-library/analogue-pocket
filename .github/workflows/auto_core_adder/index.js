module.exports = ({ github, context, core }) => {
  const issueParser = require("@github/issue-parser");
  const yaml = require("js-yaml");
  const fs = require("fs");
  const path = require("path");

  const issue = context.payload.issue.body;
  const templatePath = process.env.TEMPLATE_PATH;

  let template;
  if (templatePath) {
    template = fs.readFileSync(templatePath, "utf8")
  }

  const result = issueParser.parseIssue(issue, template);
  const repository = result.repository?.toLowerCase();
  const filter = result["asset-filter"];
  const contentPath = result["content-path"];

  if (!repository || !/^[a-z0-9_.-]+\/[a-z0-9_.-]+$/.test(repository) ||
      repository.split("/").some((part) => part === "." || part === "..")) {
    throw new Error(`Invalid repository: ${repository}`);
  }

  const [owner, name] = repository.split("/");
  const sourcePath = path.join(process.env.REPOSITORIES_PATH, owner, `${name}.yml`);
  const source = fs.existsSync(sourcePath)
    ? yaml.load(fs.readFileSync(sourcePath, "utf8"))
    : null;

  // Add the source if it doesn't exist
  if (!source) {
    const source = {
      repository: repository
    };

    if (filter) source.assets = [filter];
    if (contentPath) source.contents = [contentPath];

    fs.mkdirSync(path.dirname(sourcePath), { recursive: true });
    fs.writeFileSync(sourcePath, yaml.dump(source, { noRefs: true }));

    return { exists: false };
  }

  const exists = (
    (filter && source.assets?.includes(filter)) ||
    (contentPath && source.contents?.includes(contentPath)) ||
    !source.assets && !source.contents
  );

  if (exists) {
    github.rest.issues.createComment({
      issue_number: context.issue.number,
      owner: context.repo.owner,
      repo: context.repo.repo,
      body: "Thank you for your submission! Looks like the core is already being tracked."
    });

    return { exists: true };
  }

  if (filter) (source.assets ||= []).push(filter);
  if (contentPath) (source.contents ||= []).push(contentPath);

  fs.writeFileSync(sourcePath, yaml.dump(source, { noRefs: true }));

  return { exists: false };
};
