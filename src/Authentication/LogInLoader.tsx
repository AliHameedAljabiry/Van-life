
export function logInloader({ request }: { request: Request }) {
    const url = new URL(request.url);
    const message = url.searchParams.get("message");
    return { message };
}