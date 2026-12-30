const DEFAULT_SITE_URL = "https://www.sadmanyasar.site";
const DEAD_SITE_HOST = "sadman-yasar-sayem-blogs.vercel.app";

function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (!configured) {
    return DEFAULT_SITE_URL;
  }

  try {
    if (new URL(configured).host === DEAD_SITE_HOST) {
      return DEFAULT_SITE_URL;
    }
  } catch {
    return DEFAULT_SITE_URL;
  }

  return configured;
}

export const siteConfig = {
  name: "Sadman Yasar Sayem",
  title: "Sadman Yasar Sayem | Full-Stack, Three.js, AI, and Kubernetes",
  description:
    "Engineering blog by Sadman Yasar Sayem covering full-stack web development, 3D on the web with Three.js, AI agents, AI video with ComfyUI, and Kubernetes and DevOps.",
  siteUrl: resolveSiteUrl(),
  twitterHandle: "@sadmanyasar_",
  email: "sadmanyasar8@gmail.com",
  gtmId: "G-P43MJLFWMN",
  userwayAccount: "6iC0LiBYmw",
};

export const config = siteConfig;
export default siteConfig;
