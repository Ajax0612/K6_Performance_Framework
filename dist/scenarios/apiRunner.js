// Import each test file
import apiGetDelinquentChargeDetailsTest from './api/apiGetDelinquentChargeDetailsTest.js';
import apiGetDelinquentLineItemDetailTest from './api/apiGetDelinquentLineItemDetailTest.js';
import apiGetDepositGlTranEntriesTest from './api/apiGetDepositGlTranEntriesTest.js';
import apiGetInvoicesByBatchTest from './api/apiGetInvoicesByBatchTest.js';
import apiGetMortgageCodeDelinquentLineItemDetailTest from './api/apiGetMortgageCodeDelinquentLineItemDetailTest.js';
import apiGetOutstandingChargesByTypeDetailsTest from './api/apiGetOutstandingChargesByTypeDetailsTest.js';
import apiGetPrebillSummaryTest from './api/apiGetPrebillSummaryTest.js';
import apiGetStormWaterRecordsTest from './api/apiGetStormWaterRecordsTest.js';
import apiGetTransactionRegisterTest from './api/apiGetTransactionRegisterTest.js';
import apiSearchRecordsTest from './api/apiSearchRecordsTest.js';
// Define k6 scenarios for all imported tests
export const options = {
    scenarios: {
        getDelinquentChargeDetails: {
            executor: 'shared-iterations',
            exec: 'apiGetDelinquentChargeDetailsTest',
            vus: 1,
            iterations: 1,
        },
        getDelinquentLineItemDetail: {
            executor: 'shared-iterations',
            exec: 'apiGetDelinquentLineItemDetailTest',
            vus: 1,
            iterations: 1,
            startTime: '5s',
        },
        getDepositGlTranEntries: {
            executor: 'shared-iterations',
            exec: 'apiGetDepositGlTranEntriesTest',
            vus: 1,
            iterations: 1,
            startTime: '10s',
        },
        getInvoicesByBatch: {
            executor: 'shared-iterations',
            exec: 'apiGetInvoicesByBatchTest',
            vus: 1,
            iterations: 1,
            startTime: '15s',
        },
        getMortgageCodeDelinquentLineItemDetail: {
            executor: 'shared-iterations',
            exec: 'apiGetMortgageCodeDelinquentLineItemDetailTest',
            vus: 1,
            iterations: 1,
            startTime: '20s',
        },
        getOutstandingChargesByTypeDetails: {
            executor: 'shared-iterations',
            exec: 'apiGetOutstandingChargesByTypeDetailsTest',
            vus: 1,
            iterations: 1,
            startTime: '25s',
        },
        getPrebillSummary: {
            executor: 'shared-iterations',
            exec: 'apiGetPrebillSummaryTest',
            vus: 1,
            iterations: 1,
            startTime: '30s',
        },
        getStormWaterRecords: {
            executor: 'shared-iterations',
            exec: 'apiGetStormWaterRecordsTest',
            vus: 1,
            iterations: 1,
            startTime: '35s',
        },
        getTransactionRegister: {
            executor: 'shared-iterations',
            exec: 'apiGetTransactionRegisterTest',
            vus: 1,
            iterations: 1,
            startTime: '40s',
        },
        searchRecords: {
            executor: 'shared-iterations',
            exec: 'apiSearchRecordsTest',
            vus: 1,
            iterations: 1,
            startTime: '45s',
        },
    },
};
// Export all test functions for k6
export { apiGetDelinquentChargeDetailsTest, apiGetDelinquentLineItemDetailTest, apiGetDepositGlTranEntriesTest, apiGetInvoicesByBatchTest, apiGetMortgageCodeDelinquentLineItemDetailTest, apiGetOutstandingChargesByTypeDetailsTest, apiGetPrebillSummaryTest, apiGetStormWaterRecordsTest, apiGetTransactionRegisterTest, apiSearchRecordsTest, };
