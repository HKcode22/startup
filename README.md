# Jurnee AI - AI Technical Mentor

## DISCLAIMER
This repository is *NOT* for public use and shall remain *PRIVATE*. The created website domain will be available for users to access.

Additionally, this repository will be used for the Python *BACK-END*. A separate React front-end repository will be created.

## PROJECT OVERVIEW
Jurnee is an AI agent personalized for YOU to help YOU land your dream role. Jurnee generates workspaces with the relevant, up-to-date resources, creates personalized goals and milestones, and displays job roles and relevant networking events through web searches based on the user's provided skills, education, and experience. Jurnee uses Google's Gemini large language model for reasoning and LangSearch for web search capabilities.

The Jurnee AI website hosts Jurnee and allows users to interact with the AI agent and displays its generated results. 

## KEY COMPONENTS
- *LangChain*: Orchestrates Jurnee's workflow, managing the prompts, tools, and memory.
- *Google Gemini*: Provides the core reasoning and natural language processing capabilities.
- *LangSearch*: Enables Jurnee to perform web searches and gather real-time information.

## TECH STACK
- Python (back-end)
- React (front-end)
- Gemini (LLM model)
- LangChain (agentic framework)
- LangSearch (web search API + rerank API)
- PostgreSQL (database)
- Supabase (hosts PostgreSQL)
- Supabase Storage (storage for scraped data)

## ARCHITECTURE FLOW
1. React frontend (Vercel, free tier)
    - User signs up / logs in.
    - User submits query (“I want to be a back-end developer at Google.”) and attaches resume.
    - Workspace is generated and summarized results are displayed.

2. FastAPI backend (Render, Railway, or Fly.io free tier)
    - Handles API requests from frontend.
    - Manages authentication (JWT).
    - Talks to PostgreSQL for structured data (users, workspace(s), resources, and jobs).
    - Fetches unstructured content (scraped web pages, uploaded files) from Supabase Storage.
    - Calls Gemini API (via LangChain + LangSearch) for summarization + semantic search.

3. PostgreSQL (Neon free tier)
    - Stores user accounts, workspace(s), resources, and job data.
    - Very cheap, scalable horizontally for MVP.
    - Use pgvector to store vector embeddings.

4. Supabase Storage (Free tier)
    - Stores raw HTML dumps, PDFs, or other scraped documents.
    - Simple integration with Python + Supabase SDK.

5. Gemini + LangChain + LangSearch
    - Handles natural language summarization.
    - Semantic search over scraped content.

## BACK-END PROJECT STRUCTURE
├── my_web_agent/
│   ├── src/
│   │   ├── agents/            # Defines the LangChain agent (Jurnee)'s logic.
│   │   ├── data_processing/
│   │   │   ├── raw/
│   │   │   ├── interim/
│   │   │   └── processed/
│   │   ├── models/            # Defines how to interact with the Gemini model.
│   │   ├── notebooks/
│   │   ├── tools/             # Web tools, scrapers, API clients for Jurnee.
│   │   │   ├── utils/
│   │   │   └── prompts/              # Prompt templates for the agent
│   │   ├── reports/
│   │   ├── tests/
│   │   ├── __init__.py
│   │   ├── main.py
│   ├── .env.template
│   ├── .gitignore
│   ├── pyproject.toml
│   └── README.md

*How Jurnee uses the structure:*
1. _Orchestration (main.py)_: The main script orchestrates the agent's workflow by calling the necessary agent definitions from src/agents/.
2. _Tool use (src/tools/)_: When an agent needs to perform a web-based action, such as performing a search or visiting a page, it calls a function from the src/tools/ module.
3. _Instruction (tools/prompts/)_: The agent's behavior and the instructions for tool use are guided by the prompt templates loaded from the tools/prompts/ directory.
4. _Data handling (data/)_: Any scraped data is saved to the data/raw/ directory, while cleaned or analyzed results are saved to data/processed/. This keeps web interactions and data storage cleanly separated.
5. _Iteration (notebooks/)_: Experimentation to refine prompts, test tool interactions, and analyze results is done in Jupyter notebooks. 

## TESTING
To run the project's test suite, use pytest.

## STORAGE
Supabase (Postgres) + Supabase Storage (for scraped text).

## DEPLOYMENT WORKFLOW
Front-end (React) → Deploy on Vercel or Netlify.

Back-end (FastAPI) → Deploy on Render, Railway, or Cloud Run.

Connect them: React frontend makes API calls (e.g. https://your-api.onrender.com).

✅ Free & Scalable Combo Suggestion:
Front-end: Vercel (best free tier for React)
Back-end: Render (simplest + free tier covers testing; scale later with minimal changes)