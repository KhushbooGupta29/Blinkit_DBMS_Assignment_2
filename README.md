# Blinkit Marketing Performance Analysis
### DBMS Assignment 2 | Big Data Management & Analytics

**Submitted by:** Khushboo Gupta  
**Roll Number:** 075029  
**Institution:** FORE School of Management  
**Academic Year:** 2026–2027  
**Database:** MongoDB  
**Tools Used:** MongoDB Compass and MongoDB Atlas Charts

---

## 1. Introduction

Marketing plays an important role in attracting customers, increasing conversions and generating revenue for businesses. However, spending money on marketing campaigns does not necessarily guarantee good results. Businesses need to understand which campaigns are performing well, which advertising channels are generating better returns and which customer segments are responding more effectively.

This project focuses on analysing the marketing performance of Blinkit using MongoDB. The purpose is to examine campaign-level, channel-level and audience-level performance using the available marketing dataset.

MongoDB aggregation pipelines are used to organise, process and analyse the data. The results are then presented through tables, calculated metrics and an interactive dashboard created using MongoDB Atlas Charts.

The project aims to convert raw marketing data into meaningful insights that can help support better marketing decisions, campaign optimisation and budget allocation.

## 2. Project Objectives

The major objectives of this assignment are:

- To understand and examine the structure of the Blinkit marketing performance dataset.
- To import and manage the dataset using MongoDB Compass.
- To perform data validation and identify possible data-quality issues.
- To analyse the performance of different marketing campaigns and advertising channels.
- To compare the conversion and revenue performance of different target audience segments.
- To calculate important marketing performance indicators such as CTR, conversion rate and ROAS.
- To use MongoDB aggregation pipelines to extract meaningful business insights.
- To create a dashboard using MongoDB Atlas Charts for visual representation of the findings.
- To provide practical recommendations based on the analysis.

## 3. Dataset Description

The project uses the `blinkit_marketing_performance.csv` dataset, which is a component of the Blinkit Sales Dataset published by akxiit on Kaggle and mirrored on Hugging Face.

### Dataset Overview

| Attribute | Details |
|---|---|
| Dataset Name | Blinkit Marketing Performance |
| File Name | blinkit_marketing_performance.csv |
| Total Records | 5,400 |
| Total Fields | 11 |
| Date Range | 17 March 2023 – 5 November 2024 |
| Database Name | blinkit_marketing_db |
| Collection Name | marketing_performance |

### Important Dataset Fields

| Field | Description |
|---|---|
| campaign_id | Unique identifier of a marketing campaign |
| campaign_name | Name of the marketing campaign |
| date | Date of the marketing activity |
| target_audience | Customer segment targeted by the campaign |
| channel | Marketing channel used |
| impressions | Number of times the campaign was displayed |
| clicks | Number of clicks recorded |
| conversions | Number of conversions recorded |
| spend | Amount spent on marketing |
| revenue_generated | Revenue attributed in the dataset |
| roas | Return on Advertising Spend supplied in the source dataset |

The dataset contains four marketing channels: App, Email, SMS and Social Media. It also includes four audience categories: All, Inactive, New Users and Premium.

**Data note:** The source dataset does not explicitly specify the currency unit for spend and revenue. Therefore, all financial values in this project are reported in currency units.

## 4. Business Problems

The project addresses two business problems relevant to Blinkit's Marketing Department.

### Business Problem 1 – Campaign and Channel Performance

**Problem Statement:**

Which marketing campaigns and advertising channels deliver stronger performance in terms of clicks, conversions, revenue and Return on Advertising Spend (ROAS), and how can Blinkit use these insights to improve marketing budget allocation?

**Purpose:**

The objective is to identify which campaigns and channels are generating better marketing outcomes. By comparing impressions, clicks, conversions, spending and revenue, the analysis helps understand how effectively the marketing budget is being utilised.

**Parameters Analysed:**
- Impressions
- Clicks
- Conversions
- Click-Through Rate (CTR)
- Conversion Rate
- Marketing Spend
- Revenue Generated
- Return on Advertising Spend (ROAS)

### Business Problem 2 – Target Audience Segmentation

**Problem Statement:**

Which target audience segments generate stronger conversion and revenue outcomes, and how can Blinkit use this information to improve audience targeting and marketing campaign effectiveness?

**Purpose:**

Different customer segments may respond differently to marketing campaigns. The objective is to compare the performance of New Users, Inactive Users, Premium Users and the All audience category to identify segments that show stronger conversion and revenue outcomes.

**Parameters Analysed:**
- Target Audience
- Impressions
- Clicks
- Conversions
- Conversion Rate
- Marketing Spend
- Revenue Generated
- Return on Advertising Spend (ROAS)

## 5. Tools and Technologies Used

### MongoDB Compass
MongoDB Compass was used to connect to the MongoDB database, import the marketing dataset, inspect documents and execute aggregation pipelines.

### MongoDB Aggregation Framework
Aggregation pipelines were used to process and analyse the marketing data. Different stages were applied to group records, calculate metrics, filter results and sort performance indicators.

### MongoDB Atlas Charts
MongoDB Atlas Charts was used to create an interactive dashboard representing the marketing performance results through different visualisations.

### Microsoft Word
Microsoft Word was used to prepare the final project report, including the methodology, results, findings and recommendations.

## 6. Database Setup and Analysis Methodology

The project follows a structured process to analyse the marketing dataset.

**Step 1 – Dataset Preparation**

The marketing performance CSV file was selected and examined to understand its fields, record count, date range and data types.

**Step 2 – Database Creation**

A MongoDB database named `blinkit_marketing_db` was used, with a collection named `marketing_performance`.

**Step 3 – Data Import**

The CSV dataset was imported into MongoDB Compass for further processing and analysis.

**Step 4 – Data Validation**

The imported records were checked for missing values, duplicate records, negative numerical values, invalid click and conversion relationships, date validity and category consistency.

**Step 5 – Aggregation Pipeline Execution**

MongoDB aggregation pipelines were developed to analyse overall performance, channel-wise performance, campaign-wise performance and audience-wise performance.

**Step 6 – Metric Calculation**

Important marketing metrics were calculated using aggregated totals rather than simply averaging individual record percentages.

**Step 7 – Dashboard Creation**

The analysis results were used to create a visual dashboard in MongoDB Atlas Charts.

## 7. MongoDB Operations and Aggregation Stages

The following MongoDB aggregation stages and operators were used in the analysis:

| Operator | Purpose |
|---|---|
| `$match` | Filters records based on specified conditions |
| `$group` | Groups records by campaign, channel or audience |
| `$sum` | Calculates total impressions, clicks, conversions, spend and revenue |
| `$project` | Selects fields and creates calculated output fields |
| `$divide` | Calculates ratios such as CTR, conversion rate and ROAS |
| `$multiply` | Converts ratios into percentages |
| `$sort` | Arranges results in ascending or descending order |
| `$addFields` | Adds calculated fields to documents |
| `$subtract` | Calculates the difference between two values |
| `$abs` | Calculates the absolute difference |
| `$count` | Counts records matching a condition |

These operations helped transform raw marketing records into meaningful summaries for business analysis.

## 8. Key Marketing Metrics and Formulas

The following metrics were used to evaluate marketing performance:

**1. Click-Through Rate (CTR)**

CTR measures the percentage of impressions that resulted in clicks.

Formula:

CTR = (Total Clicks / Total Impressions) × 100

**2. Conversion Rate**

Conversion rate measures the percentage of clicks that resulted in conversions.

Formula:

Conversion Rate = (Total Conversions / Total Clicks) × 100

**3. Return on Advertising Spend (ROAS)**

ROAS measures the revenue generated for every unit of marketing expenditure.

Formula:

ROAS = Total Revenue Generated / Total Marketing Spend

A higher ROAS indicates more revenue generated relative to marketing expenditure. However, ROAS does not represent profit.

**Important Data Validation Finding:**

The supplied row-level ROAS field was inconsistent with the calculation of revenue generated divided by spend for most records. A total of 5,374 records differed by more than 0.01. Therefore, the project recalculates aggregate ROAS using total revenue divided by total spend for reliable comparisons.

## 9. Data Validation and Quality Checks

Data validation was performed before carrying out the main analysis.

The following checks were included:

- Record count verification.
- Missing value identification.
- Exact duplicate record identification.
- Negative numerical value checks.
- Validation that clicks do not exceed impressions.
- Validation that conversions do not exceed clicks.
- Zero or negative marketing spend checks.
- Date and category consistency checks.
- Comparison of supplied ROAS against recalculated ROAS.

The validation results showed 5,400 records, no missing values, no exact duplicate rows and no violations of the numerical conditions tested.

The ROAS inconsistency was identified and addressed by using recalculated aggregate ROAS for the main analysis.

## 10. Key Results and Findings

### 10.1 Overall Marketing Performance

| Metric | Result |
|---|---:|
| Total Records | 5,400 |
| Total Impressions | 29,487,610 |
| Total Clicks | 2,974,145 |
| Total Conversions | 298,038 |
| Total Marketing Spend | 16,319,838.24 |
| Total Revenue | 32,193,407.37 |
| Overall CTR | 10.09% |
| Overall Conversion Rate | 10.02% |
| Overall ROAS | 1.97x |

### 10.2 Channel-wise Performance

The channel-wise analysis compared App, Email, SMS and Social Media.

- Email recorded the highest aggregate ROAS at 2.05x.
- Email also recorded the highest CTR at 10.39%.
- App generated the highest number of conversions at 75,192.
- Social Media followed App with 74,940 conversions.
- SMS recorded an aggregate ROAS of 1.99x, while Social Media and App recorded 1.94x and 1.92x respectively.

**Finding:** Email appears to be a strong candidate for further budget testing because of its higher aggregate ROAS and CTR. However, conversion volume and profitability should also be considered.

### 10.3 Campaign-wise Performance

The campaign analysis compared nine marketing campaigns.

- Referral Program recorded the highest aggregate ROAS at 2.03x.
- Email Campaign recorded 1.99x.
- App Push Notification recorded 1.99x.
- Weekend Special recorded 1.98x.
- The difference between the highest and lowest campaign ROAS was relatively small.

**Finding:** Referral Program showed the strongest aggregate ROAS. However, the relatively small differences across campaigns suggest gradual optimisation and controlled testing instead of making major immediate budget changes.

### 10.4 Audience-wise Performance

The audience analysis compared All, Inactive, New Users and Premium segments.

- New Users recorded the highest conversion rate at 10.17%.
- New Users also recorded an aggregate ROAS of approximately 1.99x.
- Inactive Users recorded an aggregate ROAS of approximately 1.99x.
- Premium recorded the highest CTR but the lowest conversion rate at 9.76%.
- The All audience category recorded the lowest aggregate ROAS at 1.94x.

**Finding:** New Users and Inactive Users are promising segments for further campaign testing. The lower conversion rate among Premium users indicates a need to investigate offer relevance and the post-click customer journey.

## 11. Dashboard – MongoDB Atlas Charts

An interactive marketing performance dashboard was created using MongoDB Atlas Charts to present the findings in a visual format.

The dashboard includes the following visualisations:

1. **KPI Cards:** Total Revenue, Total Marketing Spend, Total Conversions, Total Impressions, Total Clicks and Overall ROAS.
2. **Marketing Spend by Channel:** Shows the distribution of marketing expenditure across different channels.
3. **Marketing Conversions by Channel:** Compares conversions generated by App, Email, SMS and Social Media.
4. **Campaign-wise ROAS Performance:** Identifies campaigns generating higher revenue relative to expenditure.
5. **Monthly Marketing Spend vs Revenue:** Compares monthly marketing expenditure with revenue generated.
6. **Conversions by Target Audience:** Compares conversion volume across different audience segments.
7. **Campaign-wise Revenue Performance:** Compares revenue generated by individual campaigns.
8. **Marketing Clicks vs Conversions by Channel:** Examines the relationship between clicks and conversions across channels.
9. **Marketing Reach by Channel:** Compares impressions recorded across marketing channels.

The dashboard provides a consolidated view of the analysis and makes it easier to identify performance differences across campaigns, channels and target audiences.

## 12. Recommendations

Based on the analysis, the following recommendations are proposed:

**1. Optimise Email Marketing**

Email recorded the highest channel-level aggregate ROAS and CTR. Blinkit can conduct controlled budget tests to understand whether additional investment improves conversions and profitability.

**2. Review the Referral Program**

Since Referral Program recorded the highest campaign-level ROAS, Blinkit can examine the referral incentives, offers and customer groups associated with its performance.

**3. Focus on New Users**

New Users recorded the highest conversion rate. Tailored campaigns and introductory offers can be tested to improve customer acquisition and conversion.

**4. Reactivate Inactive Users**

Inactive Users showed performance close to New Users. Targeted reactivation campaigns can be tested to encourage previous users to engage again.

**5. Improve Premium Audience Conversion**

Premium users recorded a relatively high CTR but a lower conversion rate. Blinkit should review offer relevance, landing experience and the post-click journey.

**6. Monitor Profitability Alongside ROAS**

ROAS measures revenue relative to advertising expenditure, not profit. Further decisions should consider profit margins, discounts, fulfilment costs and customer acquisition costs.

## 13. Limitations of the Analysis

The analysis has certain limitations that should be considered while interpreting the findings:

- The source dataset does not explicitly identify the currency unit.
- The dataset is observational and does not establish that a particular campaign or channel caused a specific result.
- Profit margins, discounts, refunds, fulfilment costs and customer acquisition costs are not available.
- The supplied row-level ROAS field is inconsistent with the revenue-to-spend calculation for most records.
- The audience categories are broad and do not include detailed demographic or behavioural information.
- The dataset represents historical marketing performance and should not be treated as Blinkit's current live performance.

## 14. Conclusion

This project provided an opportunity to understand how MongoDB can be used to analyse marketing data and solve practical business problems.

By using MongoDB Compass and aggregation pipelines, the project examined overall marketing performance, compared different advertising channels, evaluated individual campaigns and analysed target audience segments.

The findings indicate that Email was the strongest channel by aggregate ROAS, Referral Program was the strongest campaign and New Users recorded the highest audience-level conversion rate.

The MongoDB Atlas Charts dashboard further helped present the results in a clear and visual manner.

Overall, the project demonstrates how database management and analytics can support marketing decision-making through structured data processing, performance measurement and evidence-based recommendations.

---

## 15. Repository Structure

The GitHub repository is organised into the following folders:

```text
DBMS_Assignment_2/
│
├── 01_Screenshots/
│   ├── MongoDB Compass screenshots
│   ├── Aggregation pipeline screenshots
│   └── Dashboard screenshots
│
├── 02_Dataset_and_Queries/
│   ├── blinkit_marketing_performance.csv
│   └── MongoDB aggregation queries
│
├── 03_Results_and_Report/
│   ├── Analysis results
│   └── Final_Report.pdf
│
└── README.md
```

Each folder contains supporting material related to the database analysis, query execution, results and final report.

---

**Submitted by:** Khushboo Gupta  
**Roll Number:** 075029  
**FORE School of Management**  
**DBMS Assignment 2 | Academic Year 2026–2027**
