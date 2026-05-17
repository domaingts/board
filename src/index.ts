import { serve } from "bun";
import index from "./index.html";

const server = serve({
  port: 3001,
  routes: {
    // Serve index.html for all unmatched routes.
    "/*": index,

    "/api/hello": {
      async GET() {
        return Response.json({
          message: "Hello, world!",
          method: "GET",
        });
      },
      async PUT(req) {
        return Response.json({
          message: "Hello, world!",
          method: "PUT",
        });
      },
    },

    "/login": {
      async POST(req) {
        const { username, password } = await req.json();
        console.log(`request by ${username}`);
        const validUser = username && username === "test_user@outlook.com" ? password && password === "test_password" ? true : false : false;
        return Response.json({
          pass: validUser,
        })
      }
    },

    "/api/hello/:name": async req => {
      const name = req.params.name;
      return Response.json({
        message: `Hello, ${name}!`,
      });
    },
  },

  development: process.env.NODE_ENV !== "production" && {
    // Enable browser hot reloading in development
    hmr: true,

    // Echo console logs from the browser to the server
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
