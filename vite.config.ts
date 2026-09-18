import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const metalPriceApiKey = env.METALPRICE_API_KEY;

  return {
    server: {
      host: "::",
      port: 8080,
      proxy: metalPriceApiKey
        ? {
            "/api/gold-rate": {
              target: "https://api.metalpriceapi.com",
              changeOrigin: true,
              rewrite: () => "/v1/latest?base=USD&currencies=XAU,XAG,XPD,XPT,BRL",
              configure: (proxy) => {
                proxy.on("proxyReq", (proxyRequest) => {
                  proxyRequest.setHeader("X-API-KEY", metalPriceApiKey);
                });
              },
            },
          }
        : undefined,
    },
    plugins: [
      react(),
      mode === 'development' && componentTagger(),
    ].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
