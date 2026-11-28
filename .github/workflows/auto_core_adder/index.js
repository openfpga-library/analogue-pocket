module.exports = ({ github, context, core }) => {
  const issueParser = require("@github/issue-parser");
  const yaml = require("js-yaml");
  const fs = require("fs");

  const issue = context.payload.issue.body;
  const templatePath = process.env.TEMPLATE_PATH;

  let template;
  if (templatePath) {
    template = fs.readFileSync(templatePath, "utf8")
  }

  const result = issueParser.parseIssue(issue, template);
  const repository = result.repository?.toLowerCase();
  const filter = result["asset-filter"];
  const path = result["content-path"];

  const sourcesPath = process.env.SOURCES_PATH;
  const sources = yaml.load(
    fs.readFileSync(sourcesPath, "utf8")
  );

  const source = sources.find(
    (source) => source.repository === repository
  );

  // Add the source if it doesn't exist
  if (!source) {
    const source = {
      repository: repository
    };

    if (filter) source.assets = [filter];
    if (path) source.contents = [path];

    sources.push(source);

    fs.writeFileSync(sourcesPath,
      yaml.dump(sources, { noRefs: true })
    );

    return { exists: false };
  }

  const exists = (
    (filter && source.assets?.includes(filter)) ||
    (path && source.contents?.includes(path)) ||
    !source.assets && !source.contents
  );

  if (exists) {
    github.rest.issues.createComment({
      issue_number: context.issue.number,
      owner: context.repo.owner,
      repo: context.repo.repo,
      body: `> [!NOTE]
> Thank you for your submission! Looks like the core is already being tracked.`
    });

    return { exists: true };
  }

  if (filter) (source.assets ||= []).push(filter);
  if (path) (source.contents ||= []).push(path);

  fs.writeFileSync(sourcesPath,
    yaml.dump(sources, { noRefs: true })
  );

  return { exists: false };
};
