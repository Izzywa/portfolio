import React from "react";
import { Grid2 as Grid } from "@mui/material";

const deviconBase =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons";

const technologyGroups = [
  {
    category: "Languages and web",
    items: [
      { name: "Java", icon: `${deviconBase}/java/java-original.svg` },
      { name: "Python", icon: `${deviconBase}/python/python-original.svg` },
      {
        name: "JavaScript",
        icon: `${deviconBase}/javascript/javascript-original.svg`,
      },
      {
        name: "TypeScript",
        icon: `${deviconBase}/typescript/typescript-original.svg`,
      },
      { name: "C#", icon: `${deviconBase}/csharp/csharp-original.svg` },
      { name: "HTML5", icon: `${deviconBase}/html5/html5-original.svg` },
      { name: "CSS3", icon: `${deviconBase}/css3/css3-original.svg` },
      { name: "SQL" },
    ],
  },
  {
    category: "Frameworks and UI",
    items: [
      { name: "React", icon: `${deviconBase}/react/react-original.svg` },
      { name: "Django", icon: `${deviconBase}/django/django-plain.svg` },
      {
        name: "Django REST Framework",
        icon: `${deviconBase}/django/django-plain.svg`,
      },
      { name: "Flask", icon: `${deviconBase}/flask/flask-original.svg` },
      {
        name: "ASP.NET Core",
        icon: `${deviconBase}/dotnetcore/dotnetcore-original.svg`,
      },
      {
        name: "Bootstrap",
        icon: `${deviconBase}/bootstrap/bootstrap-original.svg`,
      },
      {
        name: "Material UI",
        icon: `${deviconBase}/materialui/materialui-original.svg`,
      },
      { name: "GraphQL", icon: `${deviconBase}/graphql/graphql-plain.svg` },
    ],
  },
  {
    category: "Data and security analysis",
    items: [
      { name: "MySQL", icon: `${deviconBase}/mysql/mysql-original.svg` },
      {
        name: "Microsoft SQL Server",
        icon: `${deviconBase}/microsoftsqlserver/microsoftsqlserver-original.svg`,
      },
      { name: "pandas", icon: `${deviconBase}/pandas/pandas-original.svg` },
      { name: "NumPy", icon: `${deviconBase}/numpy/numpy-original.svg` },
      {
        name: "Matplotlib",
        icon: `${deviconBase}/matplotlib/matplotlib-original.svg`,
      },
      {
        name: "scikit-learn",
        icon: `${deviconBase}/scikitlearn/scikitlearn-original.svg`,
      },
      {
        name: "NetworkX",
        icon: `${deviconBase}/networkx/networkx-original.svg`,
      },
      { name: "Scapy" },
      { name: "manuf" },
    ],
  },
  {
    category: "Build, testing, and delivery",
    items: [
      { name: "Gradle", icon: `${deviconBase}/gradle/gradle-original.svg` },
      { name: "JUnit 5", icon: `${deviconBase}/junit/junit-original.svg` },
      { name: "Git", icon: `${deviconBase}/git/git-original.svg` },
      { name: "GitHub", icon: `${deviconBase}/github/github-original.svg` },
      {
        name: "GitHub Actions",
        icon: `${deviconBase}/githubactions/githubactions-original.svg`,
      },
    ],
  },
  {
    category: "Project libraries",
    items: [
      { name: "Chart.js", icon: `${deviconBase}/chartjs/chartjs-original.svg` },
      {
        name: "react-chartjs-2",
        icon: `${deviconBase}/react/react-original.svg`,
      },
      { name: "amCharts 5" },
      {
        name: "react-markdown",
        icon: `${deviconBase}/markdown/markdown-original.svg`,
      },
      { name: "react-youtube", icon: `${deviconBase}/react/react-original.svg` },
      { name: "YouTube IFrame API" },
    ],
  },
];

export default function Home2() {
  return (
    <div className="container">
      <Grid
        size={12}
        sx={{
          minHeight: "20vh",
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <h3>
          Hi, I'm <strong>Izzatul Najwa</strong>.
        </h3>
      </Grid>
      {technologyGroups.map((group) => (
        <section key={group.category} style={{ marginBottom: "1.5rem" }}>
          <h4>{group.category}</h4>
          <Grid container spacing={1}>
            {group.items.map((item) => (
              <Grid key={item.name} size={{ xs: 6, sm: 4, md: 3, lg: 2 }}>
                <div
                  style={{
                    alignItems: "center",
                    backgroundColor: "peachpuff",
                    borderRadius: 5,
                    color: "#222",
                    display: "flex",
                    gap: "0.5rem",
                    height: "100%",
                    minHeight: "3.5rem",
                    padding: "0.5rem",
                  }}
                >
                  {item.icon && (
                    <img
                      src={item.icon}
                      alt=""
                      loading="lazy"
                      style={{
                        height: "2rem",
                        objectFit: "contain",
                        width: "2rem",
                      }}
                    />
                  )}
                  <span>{item.name}</span>
                </div>
              </Grid>
            ))}
          </Grid>
        </section>
      ))}
    </div>
  );
}