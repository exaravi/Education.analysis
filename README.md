# Education & Career Success Analytics — A Parent's Perspective

An interactive, serverless Business Intelligence dashboard built with pure **HTML5**, **CSS3**, **Vanilla JavaScript**, and **Chart.js** to help parents understand academic preparedness, practical employability skills, and career outcomes using real JSON data.

---

## 1. Project Overview

The dashboard organizes student education and career outcomes into **three synchronized analytical perspectives**:

1. **Academic Performance & Career Readiness** — *“Is my child academically prepared for professional opportunities?”*
2. **Skills Development & Employability** — *“Is my child developing the practical skills and experience required to secure a job?”*
3. **Career Outcomes & Future Growth** — *“What career opportunities, financial outcomes, and professional growth are students achieving?”*

All three perspectives share the same **three dynamic multi-select slicers** (`Field of Study`, `Gender`, and `Current Job Level`) and support **interactive chart cross-filtering** (click bars, donut slices, or matrix rows to filter the rest of the active perspective).

---

## 2. Technologies Used

- **HTML5** — Semantic, accessible dashboard layout and modal views
- **CSS3** — Enterprise dark theme (`#101522` canvas), crisp light KPI cards, CSS Grid responsive layout, zero framework dependencies
- **Vanilla JavaScript (ES6+)** — Dynamic schema inspection, centralized filtering, statistical aggregations, animations, and custom Chart.js plugins
- **Chart.js 4.4.4 (CDN)** — Interactive scatter, bar, clustered column, and donut visualizations
- **JSON** — Single source of truth (`data.json` / `Data.json`) loaded via `fetch()`

No backend, database, Node.js runtime, build tools, or frontend frameworks are required.

---

## 3. Project File Structure

```text
Website 3 - Analysis/
├── index.html   # Semantic dashboard layout & perspective panels
├── style.css    # Enterprise dark BI theme & responsive layout
├── script.js    # Data processing, KPI engine, slicers & Chart.js rendering
├── Data.json    # Dataset source file (not modified)
└── README.md    # Documentation and methodology
```

> **Note on filename casing:** Your workspace file is currently named `Data.json`. The app fetches `./data.json` first and automatically falls back to `./Data.json` on case-sensitive web servers so it works seamlessly on both Windows and Linux static hosts. If you deploy to Linux hosting and want strict lowercase matching, you may optionally rename a copy to `data.json`.

---

## 4. How to Run Locally

### Option A: Open Directly (No Server Needed)
All **400 records** from `Data.json` are embedded verbatim inside `index.html` using a standard `<script id="embedded-data" type="application/json">` tag. Simply **double-click `index.html`** to open it in any browser via `file://` with zero server setup.

### Option B: Local Static Server (Optional)
If you ever remove the `<script id="embedded-data">` block from `index.html`, the dashboard automatically falls back to `fetch('./data.json')` (or `./Data.json`) when served over HTTP:
```bash
cd "Website 3 - Analysis"
python -m http.server 8000
```
Open `http://localhost:8000` in your browser.

---

## 5. Static Hosting Deployment

Deploy the exact same folder without any build step:

- **GitHub Pages:** Push the files to a repository, enable **Settings → Pages → Deploy from branch (`main` / root)**.
- **Netlify:** Drag and drop the folder into Netlify Drop, or connect your Git repository with no build command and publish directory `/`.
- **Vercel / Cloudflare Pages:** Connect the repository as a static site (no framework preset, no build command).

---

## 6. Dataset Column Mapping

Live inspection of the supplied `Data.json` found **400 unique records**, **19 columns**, **0 missing cells**, and **0 exact duplicate rows**.

| JSON Field | Type | Range / Unique Values | Used In |
| --- | --- | --- | --- |
| `Student_ID` | String | `S001` – `S400` (400 unique) | Total Students KPI, scatter tooltips |
| `Age` | Numeric | `21` – `25` | Dataset inspection modal |
| `Gender` | Categorical | `Male` (200), `Female` (200) | Common Slicer 2 |
| `High_School_GPA` | Numeric | `3.2` – `3.9` | P1 KPIs, Scatter & Clustered Column |
| `SAT_Score` | Numeric | `1160` – `1580` | P1 KPI & Scatter |
| `University_GPA` | Numeric | `2.8` – `4.0` | P1 KPIs, Bar, Scatter, Dynamic GPA Bins |
| `Field_of_Study` | Categorical | 11 fields (`Business`, `Engineering`, `Psychology`, `Computer Science`, `Law`, `Marketing`, `Medicine`, `Arts`, `Finance`, `Education`, `Nursing`) | Common Slicer 1, Cross-filtering & Grouped charts |
| `Internships_Completed` | Numeric | `0` – `4` | P2 KPI, Scatter, Clustered Column, Matrix |
| `Projects_Completed` | Numeric | `2` – `9` | P2 KPI, Clustered Column, Matrix |
| `Certifications` | Numeric | `0` – `5` | P2 KPI, Horizontal Bar, Matrix |
| `Soft_Skills_Score` | Numeric | `5` – `10` | P2 KPI, Clustered Bar, Matrix |
| `Networking_Score` | Numeric | `4` – `9` | P2 KPI, Clustered Bar, Matrix |
| `Job_Offers` | Numeric | `0` – `5` | P1 GPA Bins, P2 Scatter/Column, P3 KPI & Column |
| `Starting_Salary` | Numeric | `31,000` – `152,000` | P3 KPI & Horizontal Bar |
| `Career_Satisfaction` | Numeric | `5` – `10` | P3 KPI & Scatter |
| `Years_to_Promotion` | Numeric | `1` – `5` | P3 KPI & Horizontal Bar |
| `Current_Job_Level` | Categorical | `Entry` (80), `Mid` (261), `Senior` (59) | Common Slicer 3, P3 KPI, Donut & Promotion Bar |
| `Work_Life_Balance` | Numeric | `5` – `9` | P3 Scatter |
| `Entrepreneurship` | Categorical | `No` (400 — constant) | Dataset inspection modal |

> **Source reference:** [Kaggle — Education & Career Success](https://www.kaggle.com/datasets/adilshamim8/education-and-career-success)

---

## 7. KPI Calculation Methodology & Analytical Notes

All KPIs update dynamically when slicers or chart cross-filters change:

### Perspective 1: Academic Performance
- **Total Students:** Count of unique non-empty `Student_ID` values (falls back to valid row count if no ID column exists).
- **Average High School GPA:** Arithmetic mean of finite `High_School_GPA` values.
- **Average University GPA:** Arithmetic mean of finite `University_GPA` values.
- **Average SAT Score:** Arithmetic mean of finite `SAT_Score` values.
- **Average GPA Improvement:** Mean of `(University_GPA − High_School_GPA)` computed across records containing both valid values. (Displayed with explicit sign; negative values indicate average GPA decline from school to university.)

### Perspective 2: Skills & Employability
- **Avg Internships Completed**, **Avg Projects Completed**, **Average Certifications**, **Average Soft Skills Score**, **Average Networking Score:** Arithmetic means over non-missing numeric records (legitimate `0` values are included; nulls/empty strings are excluded).
- **Employability Skills Matrix:** Each column is independently min-max normalized for fair conditional coloring so scores on different scales (e.g., 0–4 internships vs. 5–10 soft skills) remain visually comparable.

### Perspective 3: Career Outcomes
- **Average Starting Salary:** Mean of `Starting_Salary`. Because the JSON does not specify currency units, values are formatted with thousands separators without assuming `$`, `₹`, or any currency symbol.
- **Average Job Offers:** Mean of `Job_Offers`.
- **Avg Career Satisfaction:** Mean of `Career_Satisfaction`.
- **Avg Years to Promotion:** Mean of `Years_to_Promotion`.
- **Senior-Level Students %:** Percentage of valid `Current_Job_Level` records matching `senior` (case-insensitive).

### Data Integrity Safeguards
- **No mock data fallback:** If `data.json` / `Data.json` cannot be fetched, an actionable error message is displayed.
- **No random jitter:** Scatter plots with overlapping discrete coordinates keep exact coordinates and encode student density using proportional point radii with exact counts and sample IDs inside tooltips.
- **No fabricated comparisons:** No synthetic trend arrows, target deltas, or growth percentages are displayed.
