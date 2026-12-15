# dep-report-check

Small repo to check TDL-46. The dependencies are old on purpose.

- `main`: healthy project, libyear and npm audit report findings.
- `registry-down`: same code, `.npmrc` points npm at a dead registry, so libyear and npm audit cannot run. They should show as failed, not as clean.

- `registry-down` also has a `requirements.txt` with a package that does not exist, so pip-audit cannot run and produces no report. It should show as failed, not as clean.
