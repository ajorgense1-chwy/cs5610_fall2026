import { API_URL } from "#lib/server/api.js";
import { redirect } from "@sveltejs/kit";

 async function defaultLogoutFunction({
    fetch, cookies
}) {
    await fetch(API_URL + '/api/user/logout', { method: 'POST' });
    cookies.delete('token', { path: '/' });
    redirect(303, '/'); 
}

export const actions = {
    default: defaultLogoutFunction
}