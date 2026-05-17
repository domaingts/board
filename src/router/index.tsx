import { Login } from "@/views/Login";
import { Authorize } from "@/views/Authorize";
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Login,
    },
    {
        path: "/authorize",
        Component: Authorize,
    },
])
