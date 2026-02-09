import http, { Response } from 'k6/http';

export class ApiClient {

    baseUrl: string;
    headers: Record<string, string>;


    constructor(baseUrl: string, headers: Record<string, string>) {

        this.baseUrl = baseUrl;
        this.headers = headers;

    }


    get(endpont: string): Response {
        return http.get(`${this.baseUrl}${endpont}`, 
                         { headers: this.headers });
    }

    postForm(endpont: string, formdata: Record<string, string>) {
        return http.post(
            `${this.baseUrl}${endpont}`,
            formdata,
            { headers: this.headers });
    }


    postJson(endpoint: string, body: object): Response {
        return http.post(
            `${this.baseUrl}${endpoint}`,
            JSON.stringify(body),
            { headers: { ...this.headers, 'Content-Type': 'application/json' } }
        );
    }

}