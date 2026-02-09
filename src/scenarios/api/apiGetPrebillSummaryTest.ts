import { check, sleep } from "k6";
import { ApiClient } from "../../api/ApiClient.js";
import { environments } from "../../config/environments.js";





const headers: Record<string, string> = {

  "__requestverificationtoken": environments.pioneer.__requestverificationtoken,
  "cookie": environments.pioneer.cookie,
  "accept": "*/*",
   'Content-Type': 'application/x-www-form-urlencoded'

}

const formData: Record<string, string> = {
  "token": environments.pioneer.token,
  "prebill[DateDue]": "2025-01-01",
  "prebill[PIDN]": "",
  "prebill[Application]": "Property",
  "prebill[DiscountAmountPayThruDate]": "2025-01-01",
  "prebill[FaceAmountPayThruDate]": "2025-01-01",
  "prebill[PastDueAmountPayThruDate1]": "2025-01-01",
  "prebill[PastDueRate1]": "0",
  "prebill[PastDueAmountPayThruDate2]": "2025-01-01",
  "prebill[PastDueRate2]": "0",
  "prebill[Message]": "",
  "prebill[InvoiceTemplateID]": "1",
};


const api = new ApiClient(environments.pioneer.BASE_URL, headers);


export const options = {
  vus: 1,
  iterations: 1,
}


export default function () {
  const res = api.postForm("/GetPrebillSummary", formData);
  console.log("Response status:", res.status);
  console.log("Response body:", res.body);


  check(res, {
    "status is 200": (r) => r.status === 200,
  });
  sleep(2);

}




