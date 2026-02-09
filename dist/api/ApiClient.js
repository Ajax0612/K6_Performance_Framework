import http from 'k6/http';
export class ApiClient {
    constructor(baseUrl, headers) {
        this.baseUrl = baseUrl;
        this.headers = headers;
    }
    get(endpont) {
        return http.get(`${this.baseUrl}${endpont}`, { headers: this.headers });
    }
    postForm(endpont, formdata) {
        return http.post(`${this.baseUrl}${endpont}`, formdata, { headers: this.headers });
    }
    postJson(endpoint, body) {
        return http.post(`${this.baseUrl}${endpoint}`, JSON.stringify(body), { headers: { ...this.headers, 'Content-Type': 'application/json' } });
    }
}
