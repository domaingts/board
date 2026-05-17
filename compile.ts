import tailwind from "bun-plugin-tailwind";

await Bun.build({
    entrypoints: ["src/index.ts"],
    compile: {
        outfile: "server",
        target: "bun-linux-x64",   // optional — only if cross-compiling
    },
    minify: true,
    sourcemap: "inline",
    plugins: [tailwind],
    define: {
        "process.env.NODE_ENV": JSON.stringify("production"),
    },
});
