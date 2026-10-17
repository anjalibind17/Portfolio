"""
YOUR PORTFOLIO CONTENT
======================
Sirf is file ko edit karo. Jahan "REPLACE" likha hai wahan apni asli details daalo.
Fake numbers mat likho: interview mein har number ke baare mein poochha jayega.
"""

NAME = "Your Name"  # REPLACE
ROLE = "Aspiring Machine Learning Engineer"  # REPLACE (jaise: Data Analyst, ML Engineer)
TAGLINE = (
    "I build end-to-end machine learning projects, from data cleaning to a deployed app."
)  # REPLACE: 1 line, tum kya karte ho

ABOUT = (
    "I am a [your degree / year] student from [your city]. "
    "I enjoy turning messy data into models that solve real problems. "
    "Right now I am working on [what you are learning]. "
    "I am looking for [role type] opportunities starting [month/year]."
)  # REPLACE: 3-4 lines, simple English

GITHUB = "https://github.com/yourname"  # REPLACE
LINKEDIN = "https://www.linkedin.com/in/yourname"  # REPLACE
EMAIL = "you@example.com"  # REPLACE
RESUME_PATH = "assets/resume.pdf"  # apna resume PDF is naam se assets folder mein rakho

# Skills: sirf wahi likho jo tum interview mein explain kar sako
SKILLS = {
    "Languages": ["Python", "SQL"],
    "Data": ["NumPy", "pandas", "Matplotlib", "Seaborn"],
    "Machine Learning": ["scikit-learn", "XGBoost", "SHAP"],
    "GenAI / NLP": ["Sentence-Transformers", "FAISS", "LangChain"],
    "Tools": ["Git", "GitHub", "Streamlit", "FastAPI"],
}

# Projects: sabse achha project sabse upar rakho
PROJECTS = [
    {
        "title": "Customer Churn Prediction",  # REPLACE
        "problem": "Predict which telecom customers are likely to leave, so the team can contact them early.",  # REPLACE
        "metrics": [  # REPLACE: apne asli results
            ("Recall (churn class)", "XX%"),
            ("ROC-AUC", "0.XX"),
            ("Baseline AUC", "0.XX"),
        ],
        "highlights": [  # REPLACE: 3-4 points: tumne kya kiya aur kyun
            "Cleaned and explored 7,000+ customer records; handled class imbalance with class weights.",
            "Compared Logistic Regression, Random Forest and XGBoost; tuned the best model.",
            "Used SHAP to explain which features drive churn.",
            "Deployed a Streamlit app that gives a prediction from a simple form.",
        ],
        "tech": ["Python", "pandas", "scikit-learn", "XGBoost", "SHAP", "Streamlit"],
        "demo": "",  # REPLACE: live link (khali chhodo to button nahi dikhega)
        "github": "",  # REPLACE: repo link
    },
    {
        "title": "RAG Document Q&A with Citations",  # REPLACE
        "problem": "Answer questions from [your domain] documents and show the source page for every answer.",  # REPLACE
        "metrics": [
            ("Retrieval hit-rate", "XX%"),
            ("Baseline hit-rate", "XX%"),
            ("Test questions", "XX"),
        ],
        "highlights": [
            "Built a pipeline: load PDFs, chunk, embed, store in a vector database, retrieve, answer.",
            "Improved retrieval with hybrid search (BM25 + embeddings) and a reranker.",
            "Evaluated on a hand-written test set; compared baseline against the improved version.",
            "Answers include source page numbers, and the app says it does not know when the answer is missing.",
        ],
        "tech": ["Python", "LangChain", "FAISS", "Sentence-Transformers", "FastAPI", "Streamlit"],
        "demo": "",
        "github": "",
    },
]

EDUCATION = [
    "B.Tech / B.Sc in [your course], [your college], [start year] to [end year]",  # REPLACE
]

CERTIFICATES = [
    # "Kaggle: Intro to Machine Learning",  # REPLACE ya hata do
]
