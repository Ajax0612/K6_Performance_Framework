import { sleep, check } from "k6";
import { environments } from "../../config/environments.js";
import { ApiClient } from "../../api/ApiClient.js";
const headers = {
    "__requestverificationtoken": environments.pioneer.__requestverificationtoken,
    "cookie": environments.pioneer.cookie,
    "accept": "*/*"
};
const api = new ApiClient(environments.pioneer.BASE_URL, headers);
export const options = {
    vus: 1,
    iterations: 1,
};
export default function () {
    const today = new Date();
    const todayDate = today.toISOString().split('T')[0];
    const res = api.get(`/GetDelinquentChargeDetails?today=${todayDate}&token=${environments.pioneer.token}`);
    console.log("Response status:", res.status);
    console.log("Response body:", res.body);
    check(res, {
        "status is 200": (r) => r.status === 200,
    });
    sleep(2);
}
