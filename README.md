# k6 TypeScript Load Testing Framework

## Features

- API & browser-based load testing with TypeScript
- Data-driven, modular tests
- Utility helpers
- Ready for CI/CD via GitHub Actions

## Prerequisites

- [k6 with browser support](https://k6.io/docs/using-k6-browser/) (download prebuilt binary)

## Scripts

- Build: `npm run build`
- Run API test: `npm run test:api`
- Run browser test: `npm run test:browser`
- Run data-driven test: `npm run test:data`

## Folder Structure

- `src/scenarios/`: Test scenarios (API, browser, data-driven)k6 run --summary-export=report.json dist/scenarios/apiLoadTest.js
- `src/utils/`: Helpers/utilities

## GitHub Actions

See `.github/workflows/k6-tests.yml` for CI pipeline example.




# When creating from Scartch

 Create folder

# Install prerequisites:
  
 npm init -y
 npm install --save-dev typescript @types/k6


# Install k6 & xk6-browser (for browser support):


# Download k6-browser for Windows
 Go to the xk6-browser GitHub releases page: https://github.com/grafana/xk6-browser/releases
 Find the latest release at the top.
 Look for a file named:k6-browser-windows-amd64.zip
 Click to download it to your computer.

# for Linux
  curl -sSL https://github.com/grafana/xk6-browser/releases/latest/download/k6-browser-linux-amd64.tar.gz | tar -xz
# or on MacOS:
  curl -sSL https://github.com/grafana/xk6-browser/releases/latest/download/k6-browser-mac-amd64.tar.gz | tar -xz


# Create folder structure
  k6-ts-framework/
│
├── package.json
├── tsconfig.json
├── README.md
├── .github/
│   └── workflows/
│       └── k6-tests.yml
└── src/
    ├── scenarios/
    │   ├── apiLoadTest.ts
    │   ├── browserLoadTest.ts
    │   └── dataDrivenTest.ts
    └── utils/
        └── helpers.ts

# Before running test Transpile TypeScript
 npx tsc

# Run test 
 k6 run dist/scenarios/api/apiSearchRecordsTest.js
 k6 run dist/scenarios/api/apiGetDepositGlTranEntries.js
 k6 run dist/scenarios/api/apiGetTransactionRegister.js
 K6_BROWSER_HEADLESS=false k6 run dist\scenarios\api\apiSearchRecordsTest.js
 K6_BROWSER_HEADLESS=false k6 run dist/scenarios/browserLoadBillBatchTest.js


dist\scenarios\api\apiSearchRecordsTest.js
k6 run dist/scenarios/apiRunner.js

#
npx k6-reporter --type html --out results.html summary.json 