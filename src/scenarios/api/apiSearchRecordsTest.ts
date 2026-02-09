import http from "k6/http";
import { sleep, check } from "k6";
import { environments } from "../../config/environments.js";
import { ApiClient } from "../../api/ApiClient.js";

const headers: Record<string, string> = {
  "__requestverificationtoken": environments.pioneer.__requestverificationtoken,
  "cookie": environments.pioneer.cookie,
  "accept" : "*/*"
};

const api = new ApiClient(environments.pioneer.BASE_URL, headers);

export const options = {
  vus: 1,
   iterations: 1,
};

export default function () {
  const res = api.get(`/GetSearchResults?searchData=&searchType=PIDN&application=&token=${environments.pioneer.token}`);
  check(res, {
    "status is 200": (r) => r.status === 200,
  });
  sleep(2);
}
