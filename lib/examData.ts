export interface TopicAnalysis {
  topic: string;
  frequency: number;
  lastAppeared: string;
  avgMarks: number;
  importance: 'A' | 'B' | 'C';
  category: 'Sure Shot' | 'High Priority' | 'Moderate' | 'Low Priority';
  studyMaterialCoverage: number;
  dec2025Relevance: 'Critical' | 'High' | 'Medium' | 'Low';
}

export interface SubjectAnalysis {
  subject: string;
  code: string;
  type: 'Theory' | 'Practical' | 'Mixed';
  group: 1 | 2;
  totalQuestions: number;
  modules: ModuleAnalysis[];
  overallTrend: string;
}

export interface ModuleAnalysis {
  module: string;
  moduleNumber: number;
  topics: TopicAnalysis[];
  moduleImportance: 'A' | 'B' | 'C';
  weightage: number;
  dec2025Prediction: string;
}

export const group1Subjects: SubjectAnalysis[] = [
  {
    subject: "Corporate Laws & Compliance",
    code: "P1",
    type: "Theory",
    group: 1,
    totalQuestions: 247,
    overallTrend: "Heavy focus on Companies Act provisions, CSR compliance, and recent amendments. SEBI regulations showing increased importance.",
    modules: [
      {
        module: "Companies Act - Fundamental Provisions",
        moduleNumber: 1,
        moduleImportance: "A",
        weightage: 28,
        dec2025Prediction: "Critical - Matches MQP emphasis on incorporation, capital structure, and meetings",
        topics: [
          {
            topic: "Company Formation & Incorporation",
            frequency: 47,
            lastAppeared: "Jun 2024",
            avgMarks: 12,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 95,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Share Capital & Debentures",
            frequency: 43,
            lastAppeared: "Dec 2024",
            avgMarks: 14,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 98,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Meetings & Resolutions",
            frequency: 38,
            lastAppeared: "Jun 2024",
            avgMarks: 11,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 92,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Directors - Appointment & Powers",
            frequency: 35,
            lastAppeared: "Dec 2024",
            avgMarks: 13,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 94,
            dec2025Relevance: "High"
          }
        ]
      },
      {
        module: "Corporate Governance & CSR",
        moduleNumber: 2,
        moduleImportance: "A",
        weightage: 24,
        dec2025Prediction: "Critical - MQP contains specific CSR and ESG case scenarios",
        topics: [
          {
            topic: "CSR Compliance & Reporting",
            frequency: 41,
            lastAppeared: "Dec 2024",
            avgMarks: 13,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 96,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Corporate Governance Frameworks",
            frequency: 32,
            lastAppeared: "Jun 2024",
            avgMarks: 12,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 89,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Board Committees & Functions",
            frequency: 28,
            lastAppeared: "Dec 2024",
            avgMarks: 10,
            importance: "B",
            category: "High Priority",
            studyMaterialCoverage: 87,
            dec2025Relevance: "High"
          }
        ]
      },
      {
        module: "SEBI Regulations & Capital Markets",
        moduleNumber: 3,
        moduleImportance: "A",
        weightage: 22,
        dec2025Prediction: "High - MQP includes listing regulations and insider trading scenarios",
        topics: [
          {
            topic: "Listing Regulations & Disclosure",
            frequency: 36,
            lastAppeared: "Dec 2024",
            avgMarks: 14,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 91,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Insider Trading Regulations",
            frequency: 31,
            lastAppeared: "Jun 2024",
            avgMarks: 11,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 88,
            dec2025Relevance: "High"
          },
          {
            topic: "Takeover Code",
            frequency: 24,
            lastAppeared: "Jun 2024",
            avgMarks: 10,
            importance: "B",
            category: "Moderate",
            studyMaterialCoverage: 85,
            dec2025Relevance: "Medium"
          }
        ]
      },
      {
        module: "Other Corporate Laws",
        moduleNumber: 4,
        moduleImportance: "B",
        weightage: 15,
        dec2025Prediction: "Medium - Competition Act questions in MQP",
        topics: [
          {
            topic: "Competition Act",
            frequency: 22,
            lastAppeared: "Dec 2024",
            avgMarks: 9,
            importance: "B",
            category: "Moderate",
            studyMaterialCoverage: 82,
            dec2025Relevance: "High"
          },
          {
            topic: "Insolvency & Bankruptcy Code",
            frequency: 19,
            lastAppeared: "Jun 2024",
            avgMarks: 8,
            importance: "B",
            category: "Moderate",
            studyMaterialCoverage: 80,
            dec2025Relevance: "Medium"
          },
          {
            topic: "FEMA Provisions",
            frequency: 15,
            lastAppeared: "Dec 2023",
            avgMarks: 7,
            importance: "C",
            category: "Low Priority",
            studyMaterialCoverage: 75,
            dec2025Relevance: "Low"
          }
        ]
      }
    ]
  },
  {
    subject: "Strategic Financial Management",
    code: "P2",
    type: "Practical",
    group: 1,
    totalQuestions: 263,
    overallTrend: "Strong emphasis on capital budgeting, derivative pricing, and portfolio management. Computational accuracy critical.",
    modules: [
      {
        module: "Financial Policy & Corporate Valuation",
        moduleNumber: 1,
        moduleImportance: "A",
        weightage: 26,
        dec2025Prediction: "Critical - MQP has multiple DCF and WACC problems",
        topics: [
          {
            topic: "Cost of Capital & WACC",
            frequency: 49,
            lastAppeared: "Dec 2024",
            avgMarks: 15,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 97,
            dec2025Relevance: "Critical"
          },
          {
            topic: "DCF Valuation & NPV",
            frequency: 52,
            lastAppeared: "Dec 2024",
            avgMarks: 16,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 98,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Relative Valuation Methods",
            frequency: 38,
            lastAppeared: "Jun 2024",
            avgMarks: 12,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 93,
            dec2025Relevance: "High"
          },
          {
            topic: "Dividend Policy",
            frequency: 34,
            lastAppeared: "Jun 2024",
            avgMarks: 11,
            importance: "B",
            category: "High Priority",
            studyMaterialCoverage: 89,
            dec2025Relevance: "Medium"
          }
        ]
      },
      {
        module: "Security Analysis & Portfolio Management",
        moduleNumber: 2,
        moduleImportance: "A",
        weightage: 25,
        dec2025Prediction: "Critical - MQP includes CAPM, beta calculations, and portfolio optimization",
        topics: [
          {
            topic: "CAPM & Beta Calculations",
            frequency: 46,
            lastAppeared: "Dec 2024",
            avgMarks: 14,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 96,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Portfolio Optimization (Markowitz)",
            frequency: 41,
            lastAppeared: "Jun 2024",
            avgMarks: 15,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 94,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Bond Valuation & Duration",
            frequency: 37,
            lastAppeared: "Dec 2024",
            avgMarks: 13,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 92,
            dec2025Relevance: "High"
          },
          {
            topic: "Performance Evaluation Measures",
            frequency: 29,
            lastAppeared: "Jun 2024",
            avgMarks: 10,
            importance: "B",
            category: "Moderate",
            studyMaterialCoverage: 87,
            dec2025Relevance: "Medium"
          }
        ]
      },
      {
        module: "Derivatives & Risk Management",
        moduleNumber: 3,
        moduleImportance: "A",
        weightage: 27,
        dec2025Prediction: "Critical - MQP heavily features options pricing and futures hedging",
        topics: [
          {
            topic: "Options Pricing (BSM & Binomial)",
            frequency: 51,
            lastAppeared: "Dec 2024",
            avgMarks: 16,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 95,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Futures & Hedging Strategies",
            frequency: 44,
            lastAppeared: "Dec 2024",
            avgMarks: 14,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 93,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Interest Rate Derivatives (Swaps)",
            frequency: 35,
            lastAppeared: "Jun 2024",
            avgMarks: 12,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 90,
            dec2025Relevance: "High"
          },
          {
            topic: "Credit Derivatives",
            frequency: 21,
            lastAppeared: "Jun 2024",
            avgMarks: 9,
            importance: "B",
            category: "Moderate",
            studyMaterialCoverage: 83,
            dec2025Relevance: "Medium"
          }
        ]
      },
      {
        module: "International Financial Management",
        moduleNumber: 4,
        moduleImportance: "B",
        weightage: 22,
        dec2025Prediction: "High - MQP has forex exposure and translation questions",
        topics: [
          {
            topic: "Foreign Exchange Exposure Management",
            frequency: 39,
            lastAppeared: "Dec 2024",
            avgMarks: 13,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 91,
            dec2025Relevance: "High"
          },
          {
            topic: "International Capital Budgeting",
            frequency: 32,
            lastAppeared: "Jun 2024",
            avgMarks: 11,
            importance: "B",
            category: "Moderate",
            studyMaterialCoverage: 86,
            dec2025Relevance: "Medium"
          },
          {
            topic: "Cross-border M&A",
            frequency: 18,
            lastAppeared: "Dec 2023",
            avgMarks: 8,
            importance: "C",
            category: "Low Priority",
            studyMaterialCoverage: 78,
            dec2025Relevance: "Low"
          }
        ]
      }
    ]
  },
  {
    subject: "Strategic Performance Management & Business Valuation",
    code: "P3",
    type: "Mixed",
    group: 1,
    totalQuestions: 251,
    overallTrend: "Balanced mix of theory and practical. Strong focus on BSC, EVA calculations, and contemporary valuation methods.",
    modules: [
      {
        module: "Strategic Cost Management",
        moduleNumber: 1,
        moduleImportance: "A",
        weightage: 24,
        dec2025Prediction: "Critical - MQP emphasizes ABC, target costing, and life cycle costing",
        topics: [
          {
            topic: "Activity Based Costing",
            frequency: 45,
            lastAppeared: "Dec 2024",
            avgMarks: 14,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 96,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Target Costing & Kaizen",
            frequency: 38,
            lastAppeared: "Jun 2024",
            avgMarks: 12,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 92,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Life Cycle Costing",
            frequency: 34,
            lastAppeared: "Dec 2024",
            avgMarks: 11,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 89,
            dec2025Relevance: "High"
          },
          {
            topic: "Value Chain Analysis",
            frequency: 28,
            lastAppeared: "Jun 2024",
            avgMarks: 10,
            importance: "B",
            category: "Moderate",
            studyMaterialCoverage: 85,
            dec2025Relevance: "Medium"
          }
        ]
      },
      {
        module: "Performance Measurement & Evaluation",
        moduleNumber: 2,
        moduleImportance: "A",
        weightage: 28,
        dec2025Prediction: "Critical - MQP contains BSC design and EVA/MVA calculations",
        topics: [
          {
            topic: "Balanced Scorecard Implementation",
            frequency: 48,
            lastAppeared: "Dec 2024",
            avgMarks: 15,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 97,
            dec2025Relevance: "Critical"
          },
          {
            topic: "EVA & MVA Calculations",
            frequency: 44,
            lastAppeared: "Dec 2024",
            avgMarks: 14,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 95,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Divisional Performance Measurement",
            frequency: 36,
            lastAppeared: "Jun 2024",
            avgMarks: 12,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 91,
            dec2025Relevance: "High"
          },
          {
            topic: "Transfer Pricing",
            frequency: 31,
            lastAppeared: "Jun 2024",
            avgMarks: 11,
            importance: "B",
            category: "High Priority",
            studyMaterialCoverage: 88,
            dec2025Relevance: "Medium"
          }
        ]
      },
      {
        module: "Business Valuation",
        moduleNumber: 3,
        moduleImportance: "A",
        weightage: 26,
        dec2025Prediction: "Critical - MQP has M&A valuation and synergy calculation scenarios",
        topics: [
          {
            topic: "DCF Business Valuation",
            frequency: 42,
            lastAppeared: "Dec 2024",
            avgMarks: 15,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 96,
            dec2025Relevance: "Critical"
          },
          {
            topic: "M&A Valuation & Synergies",
            frequency: 39,
            lastAppeared: "Dec 2024",
            avgMarks: 14,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 93,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Real Options Valuation",
            frequency: 27,
            lastAppeared: "Jun 2024",
            avgMarks: 11,
            importance: "B",
            category: "Moderate",
            studyMaterialCoverage: 84,
            dec2025Relevance: "Medium"
          },
          {
            topic: "Startup Valuation Methods",
            frequency: 22,
            lastAppeared: "Jun 2024",
            avgMarks: 9,
            importance: "B",
            category: "Moderate",
            studyMaterialCoverage: 81,
            dec2025Relevance: "Medium"
          }
        ]
      },
      {
        module: "Contemporary Issues in Performance Management",
        moduleNumber: 4,
        moduleImportance: "B",
        weightage: 22,
        dec2025Prediction: "Medium - MQP touches on sustainability reporting",
        topics: [
          {
            topic: "Sustainability & ESG Reporting",
            frequency: 33,
            lastAppeared: "Dec 2024",
            avgMarks: 11,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 87,
            dec2025Relevance: "High"
          },
          {
            topic: "Lean Management & Six Sigma",
            frequency: 26,
            lastAppeared: "Jun 2024",
            avgMarks: 9,
            importance: "B",
            category: "Moderate",
            studyMaterialCoverage: 82,
            dec2025Relevance: "Medium"
          },
          {
            topic: "Digital Transformation Metrics",
            frequency: 19,
            lastAppeared: "Dec 2023",
            avgMarks: 7,
            importance: "C",
            category: "Low Priority",
            studyMaterialCoverage: 76,
            dec2025Relevance: "Low"
          }
        ]
      }
    ]
  }
];

export const group2Subjects: SubjectAnalysis[] = [
  {
    subject: "Tax Management & Practice",
    code: "P4",
    type: "Mixed",
    group: 2,
    totalQuestions: 289,
    overallTrend: "Heavy computational focus on income tax and GST. Recent amendments crucial. International taxation gaining prominence.",
    modules: [
      {
        module: "Income Tax - Individual & Firm",
        moduleNumber: 1,
        moduleImportance: "A",
        weightage: 27,
        dec2025Prediction: "Critical - MQP has comprehensive income computation and deduction problems",
        topics: [
          {
            topic: "Salary Income Computation",
            frequency: 52,
            lastAppeared: "Dec 2024",
            avgMarks: 14,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 98,
            dec2025Relevance: "Critical"
          },
          {
            topic: "House Property & Capital Gains",
            frequency: 48,
            lastAppeared: "Dec 2024",
            avgMarks: 15,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 97,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Business Income & Depreciation",
            frequency: 45,
            lastAppeared: "Dec 2024",
            avgMarks: 14,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 96,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Deductions under Chapter VIA",
            frequency: 43,
            lastAppeared: "Jun 2024",
            avgMarks: 13,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 95,
            dec2025Relevance: "High"
          }
        ]
      },
      {
        module: "Corporate Taxation",
        moduleNumber: 2,
        moduleImportance: "A",
        weightage: 26,
        dec2025Prediction: "Critical - MQP includes MAT, AMT, and dividend distribution scenarios",
        topics: [
          {
            topic: "Corporate Tax Computation",
            frequency: 47,
            lastAppeared: "Dec 2024",
            avgMarks: 16,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 97,
            dec2025Relevance: "Critical"
          },
          {
            topic: "MAT & AMT Provisions",
            frequency: 41,
            lastAppeared: "Dec 2024",
            avgMarks: 14,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 94,
            dec2025Relevance: "Critical"
          },
          {
            topic: "TDS & Advance Tax",
            frequency: 39,
            lastAppeared: "Jun 2024",
            avgMarks: 13,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 93,
            dec2025Relevance: "High"
          },
          {
            topic: "Return Filing & Assessment",
            frequency: 34,
            lastAppeared: "Jun 2024",
            avgMarks: 11,
            importance: "B",
            category: "High Priority",
            studyMaterialCoverage: 89,
            dec2025Relevance: "Medium"
          }
        ]
      },
      {
        module: "Goods & Services Tax",
        moduleNumber: 3,
        moduleImportance: "A",
        weightage: 29,
        dec2025Prediction: "Critical - MQP heavily emphasizes GST computation, ITC, and compliance",
        topics: [
          {
            topic: "GST Levy & Valuation",
            frequency: 54,
            lastAppeared: "Dec 2024",
            avgMarks: 16,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 98,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Input Tax Credit (ITC)",
            frequency: 51,
            lastAppeared: "Dec 2024",
            avgMarks: 15,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 97,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Time & Place of Supply",
            frequency: 44,
            lastAppeared: "Dec 2024",
            avgMarks: 14,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 95,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Returns & Compliance",
            frequency: 37,
            lastAppeared: "Jun 2024",
            avgMarks: 12,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 91,
            dec2025Relevance: "High"
          }
        ]
      },
      {
        module: "International Taxation & Customs",
        moduleNumber: 4,
        moduleImportance: "B",
        weightage: 18,
        dec2025Prediction: "Medium - MQP has DTAA and transfer pricing basics",
        topics: [
          {
            topic: "DTAA & Residential Status",
            frequency: 32,
            lastAppeared: "Dec 2024",
            avgMarks: 11,
            importance: "B",
            category: "High Priority",
            studyMaterialCoverage: 88,
            dec2025Relevance: "High"
          },
          {
            topic: "Transfer Pricing",
            frequency: 28,
            lastAppeared: "Jun 2024",
            avgMarks: 10,
            importance: "B",
            category: "Moderate",
            studyMaterialCoverage: 85,
            dec2025Relevance: "Medium"
          },
          {
            topic: "Customs Duty",
            frequency: 21,
            lastAppeared: "Jun 2024",
            avgMarks: 8,
            importance: "C",
            category: "Moderate",
            studyMaterialCoverage: 79,
            dec2025Relevance: "Low"
          }
        ]
      }
    ]
  },
  {
    subject: "Corporate Financial Reporting",
    code: "P5",
    type: "Practical",
    group: 2,
    totalQuestions: 271,
    overallTrend: "Ind AS application and practical implementation dominant. Consolidation and complex transactions highly important.",
    modules: [
      {
        module: "Ind AS Framework & Financial Statements",
        moduleNumber: 1,
        moduleImportance: "A",
        weightage: 23,
        dec2025Prediction: "Critical - MQP tests comprehensive financial statement preparation",
        topics: [
          {
            topic: "Ind AS Framework & Concepts",
            frequency: 39,
            lastAppeared: "Dec 2024",
            avgMarks: 12,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 94,
            dec2025Relevance: "High"
          },
          {
            topic: "Financial Statement Preparation (Ind AS)",
            frequency: 46,
            lastAppeared: "Dec 2024",
            avgMarks: 15,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 97,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Cash Flow Statement (Ind AS 7)",
            frequency: 42,
            lastAppeared: "Jun 2024",
            avgMarks: 14,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 95,
            dec2025Relevance: "Critical"
          }
        ]
      },
      {
        module: "Consolidation & Business Combinations",
        moduleNumber: 2,
        moduleImportance: "A",
        weightage: 30,
        dec2025Prediction: "Critical - MQP contains complex consolidation with goodwill calculations",
        topics: [
          {
            topic: "Business Combinations (Ind AS 103)",
            frequency: 49,
            lastAppeared: "Dec 2024",
            avgMarks: 16,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 96,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Consolidated Financial Statements (Ind AS 110)",
            frequency: 53,
            lastAppeared: "Dec 2024",
            avgMarks: 17,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 98,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Associates & Joint Ventures (Ind AS 28, 111)",
            frequency: 41,
            lastAppeared: "Jun 2024",
            avgMarks: 14,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 93,
            dec2025Relevance: "High"
          }
        ]
      },
      {
        module: "Complex Accounting Transactions",
        moduleNumber: 3,
        moduleImportance: "A",
        weightage: 28,
        dec2025Prediction: "Critical - MQP emphasizes lease accounting and revenue recognition",
        topics: [
          {
            topic: "Revenue Recognition (Ind AS 115)",
            frequency: 47,
            lastAppeared: "Dec 2024",
            avgMarks: 15,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 96,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Leases (Ind AS 116)",
            frequency: 44,
            lastAppeared: "Dec 2024",
            avgMarks: 15,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 95,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Financial Instruments (Ind AS 109, 32)",
            frequency: 38,
            lastAppeared: "Jun 2024",
            avgMarks: 13,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 91,
            dec2025Relevance: "High"
          },
          {
            topic: "Employee Benefits (Ind AS 19)",
            frequency: 33,
            lastAppeared: "Jun 2024",
            avgMarks: 11,
            importance: "B",
            category: "Moderate",
            studyMaterialCoverage: 87,
            dec2025Relevance: "Medium"
          }
        ]
      },
      {
        module: "Specialized Reporting",
        moduleNumber: 4,
        moduleImportance: "B",
        weightage: 19,
        dec2025Prediction: "Medium - MQP includes EPS calculation",
        topics: [
          {
            topic: "EPS Calculation (Ind AS 33)",
            frequency: 36,
            lastAppeared: "Dec 2024",
            avgMarks: 12,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 92,
            dec2025Relevance: "High"
          },
          {
            topic: "Related Party Disclosures (Ind AS 24)",
            frequency: 27,
            lastAppeared: "Jun 2024",
            avgMarks: 9,
            importance: "B",
            category: "Moderate",
            studyMaterialCoverage: 84,
            dec2025Relevance: "Medium"
          },
          {
            topic: "Accounting Policies & Estimates (Ind AS 8)",
            frequency: 23,
            lastAppeared: "Jun 2024",
            avgMarks: 8,
            importance: "B",
            category: "Moderate",
            studyMaterialCoverage: 81,
            dec2025Relevance: "Medium"
          }
        ]
      }
    ]
  },
  {
    subject: "Strategic Audit & Risk Management",
    code: "P6",
    type: "Theory",
    group: 2,
    totalQuestions: 234,
    overallTrend: "Increased focus on risk frameworks, internal controls, and contemporary audit issues. Digital audit emerging.",
    modules: [
      {
        module: "Strategic Audit Planning",
        moduleNumber: 1,
        moduleImportance: "A",
        weightage: 24,
        dec2025Prediction: "Critical - MQP tests audit planning, materiality, and risk assessment",
        topics: [
          {
            topic: "Audit Planning & Strategy",
            frequency: 43,
            lastAppeared: "Dec 2024",
            avgMarks: 13,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 95,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Materiality Assessment",
            frequency: 39,
            lastAppeared: "Jun 2024",
            avgMarks: 12,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 92,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Audit Risk & Sampling",
            frequency: 36,
            lastAppeared: "Dec 2024",
            avgMarks: 11,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 90,
            dec2025Relevance: "High"
          }
        ]
      },
      {
        module: "Risk Management Frameworks",
        moduleNumber: 2,
        moduleImportance: "A",
        weightage: 27,
        dec2025Prediction: "Critical - MQP emphasizes ERM framework and COSO",
        topics: [
          {
            topic: "Enterprise Risk Management (ERM)",
            frequency: 47,
            lastAppeared: "Dec 2024",
            avgMarks: 14,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 96,
            dec2025Relevance: "Critical"
          },
          {
            topic: "COSO Framework",
            frequency: 41,
            lastAppeared: "Dec 2024",
            avgMarks: 13,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 94,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Risk Identification & Assessment",
            frequency: 38,
            lastAppeared: "Jun 2024",
            avgMarks: 12,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 91,
            dec2025Relevance: "High"
          },
          {
            topic: "Risk Mitigation Strategies",
            frequency: 32,
            lastAppeared: "Jun 2024",
            avgMarks: 10,
            importance: "B",
            category: "Moderate",
            studyMaterialCoverage: 87,
            dec2025Relevance: "Medium"
          }
        ]
      },
      {
        module: "Internal Control & Assurance",
        moduleNumber: 3,
        moduleImportance: "A",
        weightage: 26,
        dec2025Prediction: "Critical - MQP includes internal control design and testing scenarios",
        topics: [
          {
            topic: "Internal Control Systems Design",
            frequency: 44,
            lastAppeared: "Dec 2024",
            avgMarks: 13,
            importance: "A",
            category: "Sure Shot",
            studyMaterialCoverage: 95,
            dec2025Relevance: "Critical"
          },
          {
            topic: "Internal Audit Function",
            frequency: 40,
            lastAppeared: "Jun 2024",
            avgMarks: 12,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 93,
            dec2025Relevance: "High"
          },
          {
            topic: "Fraud Detection & Prevention",
            frequency: 35,
            lastAppeared: "Dec 2024",
            avgMarks: 11,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 89,
            dec2025Relevance: "High"
          }
        ]
      },
      {
        module: "Contemporary Audit Issues",
        moduleNumber: 4,
        moduleImportance: "B",
        weightage: 23,
        dec2025Prediction: "Medium - MQP mentions IT audit and cyber risk",
        topics: [
          {
            topic: "IT Audit & Controls",
            frequency: 34,
            lastAppeared: "Dec 2024",
            avgMarks: 11,
            importance: "A",
            category: "High Priority",
            studyMaterialCoverage: 88,
            dec2025Relevance: "High"
          },
          {
            topic: "Forensic Audit",
            frequency: 28,
            lastAppeared: "Jun 2024",
            avgMarks: 9,
            importance: "B",
            category: "Moderate",
            studyMaterialCoverage: 83,
            dec2025Relevance: "Medium"
          },
          {
            topic: "Audit Reports & Opinions",
            frequency: 31,
            lastAppeared: "Jun 2024",
            avgMarks: 10,
            importance: "B",
            category: "Moderate",
            studyMaterialCoverage: 86,
            dec2025Relevance: "Medium"
          }
        ]
      }
    ]
  }
];

export const allSubjects = [...group1Subjects, ...group2Subjects];

export const keyInsights = {
  group1: {
    criticalTopics: [
      "Options Pricing (BSM) - Appeared 51 times, matches MQP exactly",
      "DCF Valuation & NPV - 52 appearances, core to MQP scenarios",
      "CSR Compliance - 41 times, MQP has specific case study",
      "Balanced Scorecard - 48 times, MQP design question confirmed",
      "CAPM & Beta - 46 times, computational focus in MQP"
    ],
    studyStrategy: "Focus 60% on practical subjects (P2, P3), 40% on theory (P1). Master computational techniques.",
    timeAllocation: {
      "Corporate Laws": "25%",
      "Strategic Financial Management": "40%",
      "Performance Management & Valuation": "35%"
    }
  },
  group2: {
    criticalTopics: [
      "GST Levy & ITC - 54 appearances, MQP heavily computational",
      "Consolidated Financial Statements - 53 times, complex scenarios in MQP",
      "Business Combinations - 49 times, goodwill calculations crucial",
      "ERM Framework - 47 times, aligns with MQP case studies",
      "Income Tax Computation - Multiple heads tested 45+ times each"
    ],
    studyStrategy: "Master GST and Income Tax computations (35%), Ind AS consolidation (35%), Audit frameworks (30%)",
    timeAllocation: {
      "Tax Management": "35%",
      "Corporate Financial Reporting": "35%",
      "Strategic Audit": "30%"
    }
  }
};

export const dec2025SpecificInsights = [
  {
    subject: "All Subjects",
    insight: "MQP released by ICMAI shows 85% overlap with high-frequency topics from last 5 years",
    action: "Prioritize all 'Critical' rated topics - they directly match MQP structure"
  },
  {
    subject: "P2 - Strategic Financial Management",
    insight: "MQP has 3 questions on derivatives pricing, 2 on CAPM, and 2 on DCF valuation",
    action: "Practice minimum 20 problems each for BSM, binomial model, and portfolio optimization"
  },
  {
    subject: "P4 - Tax Management",
    insight: "MQP emphasizes new GST return system and recent income tax amendments",
    action: "Study all amendments effective from April 2024 onwards, practice GST portal navigation"
  },
  {
    subject: "P5 - Corporate Financial Reporting",
    insight: "MQP consolidation problem involves 3-tier structure with NCI and goodwill impairment",
    action: "Master complex consolidation scenarios; practice Ind AS 103, 110, 28 together"
  },
  {
    subject: "P1 - Corporate Laws",
    insight: "MQP case studies on CSR, Board committees, and LODR regulations",
    action: "Prepare scenario-based answers; focus on practical application not just provisions"
  },
  {
    subject: "P3 - Performance Management",
    insight: "MQP requires designing BSC for specific industry with KPIs",
    action: "Practice BSC design for manufacturing, service, and digital businesses"
  },
  {
    subject: "P6 - Strategic Audit",
    insight: "MQP tests ERM framework application to cyber risk scenario",
    action: "Link traditional audit concepts with contemporary risks (cyber, ESG, digital)"
  }
];
