# Test image for the Jenkinsfile.
# Keep the version equal to @playwright/test in package.json: the image brings the matching browsers.
FROM mcr.microsoft.com/playwright:v1.65.1-noble

# The framework self-tests run the approval step of the GitHub workflow, which reads JSON with jq.
RUN apt-get update && apt-get install -y --no-install-recommends jq && rm -rf /var/lib/apt/lists/*
