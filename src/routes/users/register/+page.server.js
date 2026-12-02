import { API_URL } from '#lib/server/api.js';
import { fail, redirect } from '@sveltejs/kit';

async function registerFunction({ fetch, request }) {
    const data = await request.formData();
    // http://localhost:3000/api/user -> body username/password
    const response = await fetch(API_URL + '/api/user', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
            username: data.get('username'),
            password: data.get('password')
        })
    });

    if (!response.ok) {
        return fail(400, { message: 'Could not create that account' });
    }

    redirect(303, '/users/login');
}

export const actions = {
    default: registerFunction
}
