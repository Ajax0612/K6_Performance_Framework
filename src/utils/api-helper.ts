import { check } from 'k6';
import http, { Response } from 'k6/http'



export function getRequest(url: string): Response {

    const response = http.get(url);
    check(response, { 'GET status is 200': (res) => res.status == 200 })

    return response;
}

export function postRequest(url: string, payload: object): Response {

    const response = http.post(url, JSON.stringify(payload), {
        headers: { 'Content-Type': 'application/json' }
    });
    check(response, {
        'GET status is 200 or 201': (res) => res.status === 200 || res.status === 201,
    });

    return response;

}

