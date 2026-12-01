import { API_URL } from '#lib/server/api.js';
import { fail, redirect } from '@sveltejs/kit';

async function defaultActionsFunction({
    fetch, request, cookies
}) {
    const data = await request.formData();
    // http://localhost:3000/api/user/login
    // -> body username/passowrd
    const loginUrl = API_URL + '/api/user/login';
    const loginResponse = await fetch(loginUrl, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
            username: data.get('username'),
            password: data.get('password')
        })
    })

    if(!loginResponse.ok) {
        return fail(401, {message: "Invalid username or password"});
    }

    const loginResponseJson = await loginResponse.json();
    const token = loginResponseJson.token;
    cookies.set('token', token, {
      path: '/', httpOnly: true, secure: true, sameSite: 'lax', maxAge: 604800
    });
   
    
    // const sessionId = loginResponseJson.sessionId;
    // cookies.set('sessionId', sessionId, {
    //   path: '/', httpOnly: true, secure: true, sameSite: 'lax', maxAge: 604800
    // });
    redirect(303, '/games/tictactoe');
}

export const actions = {
    default: defaultActionsFunction
}