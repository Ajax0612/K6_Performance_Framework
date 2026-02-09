export const options = {
    scenarios: {
        apiTest: {
            executor: 'constant-vus',
            vus: 10,
            duration: '1m',
            exec: 'apiScenario',
        },
        browserTest: {
            executor: 'shared-iterations',
            vus: 5,
            iterations: 20,
            exec: 'browserScenario',
            options: {
                browser: {
                    type: 'chromium',
                },
            },
        },
    },
    thresholds: {
        http_req_duration: ['p(95)<500'],
        checks: ['rate>0.95'],
    },
};
