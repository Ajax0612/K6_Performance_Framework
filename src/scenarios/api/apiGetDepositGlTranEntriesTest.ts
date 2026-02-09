import { check, sleep } from "k6";
import { ApiClient } from "../../api/ApiClient.js";
import { environments } from "../../config/environments.js";





const headers: Record<string, string> = {

  "__requestverificationtoken": environments.pioneer.__requestverificationtoken,
  "cookie": environments.pioneer.cookie,
  "accept": "*/*"

}

const formData: Record<string, string> = {

  "token": environments.pioneer.token,


}

const api = new ApiClient(environments.pioneer.BASE_URL, headers);


export const options = {
  vus: 1,
  iterations: 1,
}



export default function () {
  const res = api.postForm("/GetDepositGlTranEntries", formData);
  console.log("Response status:", res.status);
  console.log("Response body:", res.body);
  check(res, {
    "status is 200": (r) => r.status === 200,
  });
  sleep(2);

}




