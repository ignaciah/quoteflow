# Amplify skill proof — what actually happened

Date: Dec 26, 2026 (build day, captured during the build, not after).

- Researched the official flow (AWS docs, "Deploy with AI coding agents"):
  install AWS CLI v2, sign in, then
  `aws agent-toolkit add-skill --skill-name aws-amplify`, restart the agent.
  The same skill can be installed with
  `npx skills add aws/agent-toolkit-for-aws/skills --skill aws-amplify`.
- The build environment has **no AWS CLI and no access to Ignacia's AWS
  account**, so the `aws agent-toolkit` command could not be run here.
- Instead the skill was installed locally during the build with the npx
  command above. Full log: `skill-install-attempt.txt`
  (result: "Installed 1 skill ✓ aws-amplify → .agents/skills/aws-amplify",
  skill version 3). Its Gen 2 references (scaffolding, data schema/auth,
  hosting) were read and followed for the `amplify/` backend definitions,
  authorization rules, and `amplify.yml`.
- Honest limit: this proves the skill was installed and used to guide the
  build. It does **not** prove a deploy from Ignacia's account — that proof
  comes from her Amplify Hosting deploy (SUBMISSION.md steps 2–4), which she
  should screenshot.
