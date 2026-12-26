/**
 * Amplify Gen 2 client wiring.
 * When the backend is deployed, Amplify Hosting generates
 * amplify_outputs.json during the build (ampx pipeline-deploy).
 * Set NEXT_PUBLIC_AMPLIFY_CONFIGURED=1 and paste the generated outputs
 * into NEXT_PUBLIC_AMPLIFY_OUTPUTS (JSON) — or import the generated file
 * here once it exists. Until then the app runs in clearly labelled demo
 * mode with local storage, like a preview build.
 */
export const amplifyConfigured = process.env.NEXT_PUBLIC_AMPLIFY_CONFIGURED === "1";

export async function configureAmplify() {
  if (!amplifyConfigured) return false;
  try {
    const raw = process.env.NEXT_PUBLIC_AMPLIFY_OUTPUTS;
    if (!raw) return false;
    const { Amplify } = await import("aws-amplify");
    Amplify.configure(JSON.parse(raw));
    return true;
  } catch { return false; }
}
