# Getting Started with Create React App

## Overview

The project is an AI-powered loan risk assessment and explanation system that evaluates a user’s financial profile to predict loan approval chances and generate clear, human-readable explanations. It solves the problem of lack of transparency and consistency in loan approval decisions by combining data-driven risk scoring with policy-based reasoning using a RAG pipeline. The system is designed for both customers, who receive actionable feedback to improve their eligibility, and loan officers, who get a reliable decision-support tool aligned with regulatory guidelines

## Features
Loan Risk Assessment API built with FastAPI that accepts applicant financial details and returns risk score and approval probability.
Automated Risk Score Calculation using income, debt, and credit score to determine overall financial risk.
Approval Chance Estimation that converts risk score into a clear percentage for easier understanding.
RAG-based Explanation Engine that retrieves relevant policy context using ChromaDB and generates explanations via Groq.
Document Embedding Pipeline that processes text and PDF policy documents and stores them as vector embeddings.
Context-aware Decision Explanations that explain why a loan may be approved or rejected, highlighting key factors and referencing source documents.
Frontend User Interface (React) that allows users to input financial details and view results interactively.
Real-time API Integration between frontend and backend using HTTP requests.
CORS-enabled Backend to allow secure communication between frontend and backend during development.
Swagger API Documentation automatically generated at /docs for testing and debugging endpoints.
## Install and run instructions

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

## Tech stack

### Programming Languages
Python (backend logic and AI processing)
JavaScript (frontend development)
### Frameworks & Libraries
FastAPI (backend API development)
React.js (frontend user interface)
Uvicorn (ASGI server for running FastAPI)
Pandas (data handling and processing)
### Databases & Storage
ChromaDB (for storing and retrieving document embeddings)
Local file storage (CSV dataset, documents, and vectorstore)
### AI / ML Components
Sentence Transformers (all-MiniLM-L6-v2) for text embeddings
Retrieval-Augmented Generation (RAG) pipeline
Groq LLM (LLaMA 3 model) for generating explanations
### APIs & Tools
Groq API for LLM inference
Python Dotenv for environment variable management
PyPDF for extracting text from PDF documents
### Cloud / Deployment 
Render (backend deployment)
Vercel (frontend deployment)
### Development Tools
Git & GitHub (version control)
Visual Studio Code (development environment)



