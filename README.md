# dep-report-check (registry-down)

One branch for TDL-46. Two dependency tools cannot run here, so each should show as failed, not as clean:

- npm audit: `.npmrc` points npm at a dead registry.
- pip-audit: `requirements.txt` lists a package that does not exist.
