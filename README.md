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

## BACK-END PROJECT STRUCTURE
├── my_web_agent/
│   ├── data/
│   │   ├── raw/
│   │   ├── interim/
│   │   └── processed/
│   ├── notebooks/
│   ├── src/
│   │   ├── agents/            # Defines the LangChain agent (Jurnee)'s logic.
│   │   ├── data_processing/
│   │   ├── models/            # Defines how to interact with the Gemini model.
│   │   ├── tools/             # Web tools, scrapers, API clients for Jurnee.
│   │   │   └── utils/
│   │   ├── __init__.py
│   │   ├── main.py
│   ├── models/
│   ├── reports/
│   ├── tests/
│   ├── tools/                    # Configuration and definitions for external tools
│   │   └── prompts/              # Prompt templates for the agent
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

## DEPLOYMENT WORKFLOW
Front-end (React) → Deploy on Vercel or Netlify.

Back-end (FastAPI) → Deploy on Render, Railway, or Cloud Run.

Connect them: React frontend makes API calls (e.g. https://your-api.onrender.com).

✅ Free & Scalable Combo Suggestion:
Front-end: Vercel (best free tier for React)
Back-end: Render (simplest + free tier covers testing; scale later with minimal changes)