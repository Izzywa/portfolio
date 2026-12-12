import React, { useState } from "react";
import { Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import MailOutlineIcon from "@mui/icons-material/MailOutline";

export default function Profile(props) {
  const linkedinURL = "https://www.linkedin.com/in/izzatul-najwa-binti-ismail/";
  const githubURL = "https://github.com/Izzywa";
  const workEmail = " ismail.izzatulnajwa@gmail.com";
  const profileDesc =
    "I am a Software Developer with a background in healthcare and experience developing enterprise applications using C#, ASP.NET Core, SQL Server, React, and TypeScript. My healthcare experience has shaped my appreciation for understanding user needs, solving practical problems, and building applications that are reliable, accessible, and intuitive. " +
    "I enjoy working on backend development, API integrations, and application functionality, while continuously expanding my skills in software engineering, automated testing, and development automation. I am passionate about creating meaningful software solutions and improving the way people interact with technology.";

  const EducationList = [
    {
      location: "University of London",
      start: "2025",
      end: "Ongoing",
      certification: ["Master in Computer Science"],
    },
    {
      location: "HarvardX",
      start: new Date(2024, 3).getFullYear(),
      end: new Date(2025, 2).getFullYear(),
      certification: [
        "CS50's Introduction to Computer Science",
        "CS50's Web Programming with Python and JavaScript",
        "CS50's Introduction to Databases with SQL",
      ],
    },
    {
      location: "Jordan University of Science and Technology",
      start: new Date(2012, 8).getFullYear(),
      end: new Date(2017, 7).getFullYear(),
      certification: ["Bachelor Degree in Dental Surgery"],
    },
  ];

  function redirectLinkedin() {
    window.location.href = linkedinURL;
  }

  const accordionTitle = {
    textTransform: "uppercase",
    minHeight: "2em",
    maxHeight: "2em",
    padding: "0 2em 0",
    fontWeight: "bold",
    overflow: "hidden",
    margin: "0px",
    border: "none",
    backgroundColor: "peachpuff",
  };

  function ProfileDiv() {
    return (
      <>
        <div className="profile-content">
          <div className="contact-div text-center">
            <p onClick={redirectLinkedin}>
              <LinkedInIcon />
              <u>LinkedIn</u>
            </p>
            <p>
              <MailOutlineIcon /> {workEmail}
            </p>
          </div>
          <div className="d-flex align-items-center justify-content-center">
            <div className="image-div"></div>
          </div>
          <div className="description-div text-center">
            <p>{profileDesc}</p>
          </div>
        </div>
      </>
    );
  }

  function WorkExpDiv() {
    return (
      <div className="work-exp profile-side-div my-3">
        <button
          className="btn"
          onClick={() => (window.location.href = linkedinURL)}
        >
          Discover my work experiences on LinkedIn
        </button>
        <button
          className="btn"
          onClick={() => (window.location.href = githubURL)}
        >
          View my projects codes on GitHub
        </button>
        <button className="btn" onClick={() => props.setPagenum(2)}>
          Visit my projects page
        </button>
      </div>
    );
  }

  function EduDiv() {
    return (
      <div className="education profile-side-div my-3">
        {EducationList.map((item, index) => {
          return (
            <div key={index}>
              <p>
                <strong>{item.location}</strong>
                {item.start === item.end ? (
                  <small>[ {item.start} ]</small>
                ) : (
                  <small>
                    {" "}
                    [ {item.start} - {item.end} ]
                  </small>
                )}
              </p>
              <ul>
                {item.certification.map((listItem, listIndex) => {
                  return <li key={listIndex}>{listItem}</li>;
                })}
              </ul>
            </div>
          );
        })}
      </div>
    );
  }

  function SmallViewComponent() {
    const [expanded, setExpanded] = useState("profile");
    function handleChange(panel) {
      setExpanded(panel);
    }

    return (
      <div>
        <Accordion
          disableGutters
          elevation={0}
          sx={{
            "&:before": {
              display: "none",
            },
          }}
          expanded={expanded === "workExp"}
          onChange={() => handleChange("workExp")}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="workExp-content"
            style={accordionTitle}
          >
            Work Experience
          </AccordionSummary>
          <AccordionDetails
            sx={{
              backgroundColor: "salmon",
              color: "white",
            }}
          >
            <WorkExpDiv />
          </AccordionDetails>
        </Accordion>
        <Accordion
          disableGutters
          elevation={0}
          sx={{
            "&:before": {
              display: "none",
            },
          }}
          expanded={expanded === "profile"}
          onChange={() => handleChange("profile")}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="profile-content"
            style={accordionTitle}
          >
            profile
          </AccordionSummary>

          <AccordionDetails
            sx={{
              backgroundColor: "salmon",
            }}
          >
            <ProfileDiv />
          </AccordionDetails>
        </Accordion>
        <Accordion
          disableGutters
          elevation={0}
          sx={{
            "&:before": {
              display: "none",
            },
          }}
          expanded={expanded === "education"}
          onChange={() => handleChange("education")}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="education-content"
            style={accordionTitle}
          >
            Education
          </AccordionSummary>
          <AccordionDetails
            sx={{
              backgroundColor: "salmon",
              color: "white",
            }}
          >
            <EduDiv />
          </AccordionDetails>
        </Accordion>
      </div>
    );
  }

  function LargeViewComponent() {
    return (
      <>
        <div className="row">
          <div className="col-lg-4 col-12">
            <h6 className="profile-side-title">work experience</h6>
            <WorkExpDiv />
          </div>
          <div className="col-lg-4 col-12">
            <ProfileDiv />
          </div>
          <div className="col-lg-4 col-12">
            <h6 className="profile-side-title">education</h6>
            <EduDiv />
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="wrapper profile-wrapper">
      <div className="container-fluid">
        <div className="d-lg-none">
          <SmallViewComponent />
        </div>
        <div className="d-none d-lg-block">
          <LargeViewComponent />
        </div>
      </div>
    </div>
  );
}
