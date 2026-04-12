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

 Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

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



