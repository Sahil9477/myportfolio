import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  appType: "mpa",
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
    strictPort: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        work: resolve(__dirname, "work.html"),
        projects: resolve(__dirname, "projects.html"),
        writing: resolve(__dirname, "writing.html"),
        about: resolve(__dirname, "about.html"),
        hackhabit: resolve(__dirname, "projects/hackhabit.html"),
        cascadeiq: resolve(__dirname, "projects/cascadeiq.html"),
        cassandra: resolve(__dirname, "projects/cassandra-benchmark.html"),
        robopatch: resolve(__dirname, "projects/robopatch.html"),
        profiling: resolve(__dirname, "projects/user-profiling.html"),
      },
    },
  },
});
