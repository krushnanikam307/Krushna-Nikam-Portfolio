const skillDetails = {
    "Python": "Programming language used for data analysis, automation and AI development.",
    "SQL": "Used to query, manage and analyse relational databases.",
    "Power BI": "Business intelligence tool for interactive dashboards and reports.",
    "Excel": "Used for data cleaning, formulas, analysis and reporting.",
    "Machine Learning": "Builds predictive models that learn patterns from data.",
    "Pandas": "Python library for data manipulation and analysis.",
    "NumPy": "Python library for numerical computing and arrays.",
    "Generative AI": "AI technology that generates text, images and other content.",
    "Streamlit": "Python framework for building interactive data applications.",
    "FastAPI": "Python framework for creating APIs.",
    "MySQL": "Relational database management system.",
    "HTML & CSS": "Used to structure and style modern websites."
};

document.querySelectorAll(".galaxy-planet").forEach(planet => {
    planet.addEventListener("click", () => {

        const skill = planet.dataset.skill;
        const description = skillDetails[skill];

        document.getElementById("galaxy-info").innerHTML = `
            <span>✦ EXPLORED TECHNOLOGY</span>
            <h3>${skill}</h3>
            <p>${description}</p>
        `;

    });
});