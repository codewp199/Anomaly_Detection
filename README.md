# AI-Powered Operational Anomaly Detection Platform (Flexible CSV Version)

This version removes hardcoded dataset test cases and works with **any CSV file** that has:

- at least **2 numeric columns**
- optional text columns for IDs and grouping

## What changed

- No fixed required column list
- Automatic schema detection
- Dynamic anomaly scoring based on available numeric features
- Better error handling in the frontend
- Group charts adapt to the detected categorical column
- Top anomaly tables adapt to the uploaded dataset

## How the flexible version works

The backend automatically detects:

- **numeric columns** → used for anomaly detection
- **ID column** → used as the primary record label
- **group column** → used for the anomaly trend chart

If no ID column exists, the app creates `record_1`, `record_2`, etc.  
If no group column exists, the app uses a fallback group: `All Records`.

## Run locally

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Example datasets that now work

- operational metrics
- transaction data
- support tickets with numeric KPIs
- marketing campaign performance
- product usage analytics
- finance or fraud-style tabular records

## Notes

This app still expects **CSV uploads**, but it no longer expects a specific schema.
