import { LoginForm } from "@/components/login-form";

export const Login = () => {
    const submitAction = async (formData: FormData) => {
        const username = formData.get("username");
        const password = formData.get("password");

        console.log(`username: ${username} password: ${password}`)

        try {
            const resp = await fetch("/login", {
                method: "POST",
                body: JSON.stringify({ username, password }),
            })
            const { pass } = await resp.json();
            if (pass) {
                console.log("login sucessful");
            } else {
                console.log("login failed");
            }
        } catch (e) {
            console.log(`error: ${e}`);
        }
    }
    return (
        <>
            <LoginForm submitAction={submitAction} placeHolder="html@outlook.com" />
        </>
    )
}
