import type { Config } from "@react-router/dev/config";
export default {
  basename: "/alunissagem/",
  ssr: false,
  routeDiscovery: { mode: "initial" },
  prerender: true,
} satisfies Config;
