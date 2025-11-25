import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// // https://vitejs.dev/config/
// export default defineConfig(({ mode }) => {
//   const env = loadEnv(mode, process.cwd(), "");
//   return {
//     define: {
//       "process.env.SOME_KEY": JSON.stringify(env.SOME_KEY),
//     },
//     server: {
//       // host: "::",
//       host: true,
//       port: 8080,
//       allowedHosts: true,
//     },
//     plugins: [react()],
//     optimizeDeps: {
//       exclude: ["lucide-react"],
//     },
//     resolve: {
//       alias: {
//         "@": path.resolve(__dirname, "./src"),
//       },
//     },
//   };
// });

export default defineConfig({
  plugins: [react()],
  base: "/",
  optimizeDeps: {
    exclude: ["lucide-react"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
