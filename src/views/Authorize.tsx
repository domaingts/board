import { AuthorizeForm, type Scope } from "@/components/authorize-form";

const demoScopes: Scope[] = [
    {
        id: "profile",
        label: "See your profile",
        description: "Name, avatar, and public profile info.",
    },
    {
        id: "email",
        label: "See your email address",
        description: "Used by the app to contact you.",
    },
    {
        id: "events",
        label: "Read your calendar events",
        description: "Read-only access to your upcoming events.",
    },
];

export const Authorize = () => {
    const onAllow = async () => {
        await fetch("/oauth/authorize/grant", { method: "POST" });
        console.log("authorized");
    };

    const onDeny = () => {
        console.log("denied");
    };

    return (
        <AuthorizeForm
            appName="Acme Calendar"
            appLogo="/logo.svg"
            userEmail="html@outlook.com"
            scopes={demoScopes}
            onAllow={onAllow}
            onDeny={onDeny}
        />
    );
};
