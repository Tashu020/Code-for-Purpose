# Getting Started with Create React App

## Overview

The project is an AI-powered loan risk assessment and explanation system that evaluates a user’s financial profile to predict loan approval chances and generate clear, human-readable explanations. It solves the problem of lack of transparency and consistency in loan approval decisions by combining data-driven risk scoring with policy-based reasoning using a RAG pipeline. The system is designed for both customers, who receive actionable feedback to improve their eligibility, and loan officers, who get a reliable decision-support tool aligned with regulatory guidelines

## Features
* Loan Risk Assessment API built with FastAPI that accepts applicant financial details and returns risk score and approval probability.
* Automated Risk Score Calculation using income, debt, and credit score to determine overall financial risk.
* Approval Chance Estimation that converts risk score into a clear percentage for easier understanding.
* RAG-based Explanation Engine that retrieves relevant policy context using ChromaDB and generates explanations via Groq.
* Document Embedding Pipeline that processes text and PDF policy documents and stores them as vector embeddings.
* Context-aware Decision Explanations that explain why a loan may be approved or rejected, highlighting key factors and referencing source documents.
* Frontend User Interface (React) that allows users to input financial details and view results interactively.
* Real-time API Integration between frontend and backend using HTTP requests.
* CORS-enabled Backend to allow secure communication between frontend and backend during development.
* Swagger API Documentation automatically generated at /docs for testing and debugging endpoints.
## Install and run instructions

### Prerequisites

Make sure you have installed:

* Node.js (v16 or above)
* Python (v3.8 or above)
* pip (Python package manager)

### Backend Setup

#### 1. Navigate to backend folder

- cd backend

#### 2. Create virtual environment

- python -m venv venv

#### 3. Activate virtual environment

On Windows:

 - venv\Scripts\activate

On Mac/Linux:

- source venv/bin/activate

#### 4. Install dependencies

- pip install -r requirements.txt

#### 5. Setup Environment Variables (Groq API)

1. Go to the Groq Console:

    https://console.groq.com

2. Sign up / log in
3. Navigate to:

    API Keys -> Create API Key

4. Copy your API key (It will look something like this :gsk_xxxxxxxxxxxxxxxxxxxxx)

5. Inside the backend/ folder, create a file named: .env
6. Open .env and add:

    GROQ_API_KEY=your_groq_api_key_here

7. Replace "your_groq_api_key_here" with the key you copied

#### 6. Run backend server

- python -m uvicorn main:app --reload

### Frontend Setup
#### 1. Go to project root

- cd ..

#### 2. Install dependencies

- npm install

#### 3. Start frontend

- npm start

## Tech stack

### Programming Languages
1. Python (backend logic and AI processing)
2. TypeScript (frontend development)
### Frameworks & Libraries
1. FastAPI (backend API development)
2. React.js (frontend user interface)
3. Uvicorn (ASGI server for running FastAPI)
4. Pandas (data handling and processing)
### Databases & Storage
1. ChromaDB (for storing and retrieving document embeddings)
2. Local file storage (CSV dataset, documents, and vectorstore)
### AI / ML Components
1. Sentence Transformers (all-MiniLM-L6-v2) for text embeddings
2. Retrieval-Augmented Generation (RAG) pipeline
3. Groq LLM (LLaMA 3 model) for generating explanations
### APIs & Tools
1. Groq API for LLM inference
2. Python Dotenv for environment variable management
3. PyPDF for extracting text from PDF documents
### Cloud / Deployment 
1. Render (backend deployment)
2. Vercel (frontend deployment)
### Development Tools
1. Git & GitHub (version control)
2. Visual Studio Code (development environment)

## How to Use

### Customer Dashboard

1. Select **Customer** from the home screen.
2. Enter:

   * Annual Income
   * Total Debt
   * Credit Score
   * Loan Amount
   * Employment Type
   * Loan Purpose
3. Click **Run Analysis + Generate Report**
4. The system will display:

   * Approval Chance
   * DTI Ratio
   * Final Decision
   * Rejection / approval reasons

Example:

* Income = 35000
* Debt = 18000
* Credit Score = 580

Result:

* Approval Chance = 35%
* Decision = Likely Rejected

---

### Credit Officer Dashboard

1. Select **Officer** from the home screen.
2. Use either of the following options:

#### Option 1: Upload CSV

* Upload a CSV file such as `loans.csv`
* Then ask questions like:

  * Why are rejections rising?
  * Which region has highest risk?
  * Compare approval rates

#### Option 2: Ask Without Uploading

* Directly type a question in the AI Assistant section.
* Example questions:

  * What is the minimum credit score?
  * What DTI ratio is considered risky?

The system will answer using the embedded risk-policy documents.

### CSV Format:


The uploaded CSV should contain columns such as:

applicant_id, income, debt, credit_score, region, status





