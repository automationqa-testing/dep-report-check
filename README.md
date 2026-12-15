# dep-report-check (tool-errors)

Healthy registry, but four tools get a config file they cannot read, so they crash. For TDL-46: the task error must be short fixed text, with no tool name, file name or path.

- `knip.json`: knip
- `.ncurc.json`: npm-check-updates (ncu)
- `.dependency-cruiser.cjs`: dependency-cruiser
- `.secrets.baseline`: detect-secrets
