import React from "react";
import Auction from '../images/Auction.gif';
import Mail from '../images/Mail.gif'
import Network from '../images/Network.gif';
import OnBeat from '../images/OnBeat.gif';
import Portfolio from '../images/Portfolio.gif';
import Sunlight from '../images/Sunlight.gif';
import Banknote from '../images/banknote_authentication_correct_labels.png';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import AntibioticDatabase from '../images/statisticsGif.gif'
import ExploreStrategy from '../images/explore_strategy_boxplot.png';
import NetworkIntrusion from '../images/network_intrusion.png';
import ASPNetCoreLogo from '../images/asp-net-core-c-sharp-logo.jpg';


export default function Projects(props){
    const projectsList = [
        {
            title: 'Insurance Applications (Professional Work)',
            image: ASPNetCoreLogo,
            imageAlt: 'Etiqa portal logo',
            tools: [
                'C#',
                'ASP.NET Core Web API',
                'Microsoft SQL Server',
                'REST APIs',
                'Postman',
                'JIRA',
                'GitHub Actions',
                'GitHub'
            ],
            otherResources: [
                {
                    name: 'ASP.NET Core Web API',
                    link: 'https://learn.microsoft.com/en-us/aspnet/core/web-api/'
                },
                {
                    name: 'Microsoft SQL Server',
                    link: 'https://learn.microsoft.com/en-us/sql/sql-server/'
                }
            ],
            description:
            'Contributed to proprietary insurance applications using C#, ASP.NET Core Web API, and Microsoft SQL Server. ' +
            'Work included application enhancements, API integrations supporting claims and customer notifications, ' +
            'SIT/UAT and issue investigation, and stored-procedure and batched-SQL approaches for larger data volumes. ' +
            'Source code and implementation details are not public.',
            link: 'https://www.etiqa.com.sg/LoginPortal/#/',
            linkText: 'Etiqa Login Portal'
        },
        {
            title: 'Software Design and Programming Coursework',
            image: ExploreStrategy,
            tools: [
                'Java',
                'Gradle',
                'JUnit 5',
                'Python 3',
                'Matplotlib'
            ],
            otherResources: [
                {
                    name: 'Gradle',
                    link: 'https://gradle.org/'
                },
                {
                    name: 'JUnit 5',
                    link: 'https://junit.org/junit5/'
                },
                {
                    name: 'Matplotlib',
                    link: 'https://matplotlib.org/'
                }
            ],
            description:
            'A team coursework project that explores and compares strategies for navigating a changing graph environment. ' +
            'The Java application uses interchangeable exploration and escape strategies, with JUnit tests and Python visualisations ' +
            'to benchmark algorithm performance.',
            link: 'https://github.com/Izzywa/Software-design-and-programming-Coursework'
        },
        {
            title: 'Network Malicious Activity Analysis',
            image: NetworkIntrusion,
            tools: [
                'Python',
                'Scapy',
                'manuf',
                'NetworkX',
                'Matplotlib',
                'NumPy'
            ],
            otherResources: [
                {
                    name: 'Scapy',
                    link: 'https://scapy.net/'
                },
                {
                    name: 'NetworkX',
                    link: 'https://networkx.org/'
                },
                {
                    name: 'Matplotlib',
                    link: 'https://matplotlib.org/'
                }
            ],
            description:
            'An information security assignment analysing a packet capture to investigate suspected malicious network activity. ' +
            'Python tools parse and visualise packet and host relationships to support the findings in an incident report; ' +
            'the observed indicators are investigative evidence, not proof of ransomware encryption.',
            link: 'https://github.com/Izzywa/Information-Security-Assignment'
        },
        {
            title: 'This Portfolio!',
            image: Portfolio,
            tools: [
                'JavaScript',
                'HTML5',
                'CSS3',
                'React',
                'GitHub'
            ],
            otherResources:[
                {
                    name: 'Bootstrap',
                    link: 'https://getbootstrap.com/docs/5.3/getting-started/introduction/'
                },
                {
                    name: 'MUI',
                    link: 'https://mui.com/'
                }
            ],
            description: 
            'If you are viewing this, this portfolio is also one of my projects! '+
            'This portfolio site was made with React and deployed to GitHub pages. '+
            'You might be viewing this site in your computer or your mobile phone but whatever the case, '+
            'this site was made to be responsive to any type of devices.',
            link: 'https://github.com/Izzywa/portfolio/tree/main'
        },
        {
            title: 'Antibiotics Database',
            image: AntibioticDatabase,
            tools: [
                'Django',
                'React',
                'Python',
                'pandas',
                'SQL',
                'MySQL',
                'Django REST Framework',
                'GitHub Actions'
            ],
            otherResources: [
                {
                    name: 'Material UI',
                    link: 'https://mui.com/material-ui/?srsltid=AfmBOoryqd9FKIXhjsoi_BOaqR9e_5UR-MZDNsKc6Jy1UDxi_mKB1nIb'
                },
                {
                    name: 'Bootstrap',
                    link: 'https://getbootstrap.com/docs/5.3/getting-started/introduction/'
                },
                {
                    name: 'chartjs',
                    link: 'https://www.chartjs.org/docs/latest/'
                },
                {
                    name: 'react-chartjs-2',
                    link: 'https://react-chartjs-2.js.org/'
                }, 
                {
                    name: 'amchart5',
                    link: 'https://www.amcharts.com/docs/v5/'
                }
            ],
            description: "A database was created in MySQL to store the information on antibiotics and patiensts " +
            'diagnosis and compliance to them. The web application then utilises the database for API requests using Djanog REST Framework and ' + 
            "Libraries such as amchart5 and react-chartjs-2 were used to display the statistics from them",
            link: 'https://github.com/Izzywa/database'
        },
        {
            title: 'K-means Clustering on Banknote Authentication',
            image: Banknote,
            tools: [
                'Python',
                'Scikit',
                'pyplot',
                'pandas'
            ],
            otherResources:[
                {
                    name: 'OpenML dataset',
                    link: 'https://www.openml.org/search?type=data&sort=runs&id=1462&status=active'
                }
            ],
            description: 
            'The Banknote Authentication project is a data science project to evaluate ' +
            'the effectiveness of K-means, an unsupervised clustering algorithm, on classifying ' +
            'banknotes on whether they are genuine or fake based on the given dataset.',
            link: 'https://github.com/Izzywa/KMeansClustering'

        },

        {
            title: 'OnBeat',
            image: OnBeat,
            tools: [
                'Python',
                'JavaScript',
                'HTML5',
                'CSS3',
                'React.js',
                'Django REST Framework',
                'GitHub Actions'
            ],
            otherResources:[
                {
                    name: 'Bootstrap',
                    link: 'https://getbootstrap.com/docs/5.3/getting-started/introduction/'
                },
                {
                    name: 'MUI',
                    link: 'https://mui.com/'
                },
                {
                    name: "YouTube Iframe API",
                    link: "https://developers.google.com/youtube/iframe_api_reference"
                },
                {
                    name: 'react-youtube',
                    link: 'https://www.npmjs.com/package/react-youtube'
                },
                {
                    name: 'react-markdown',
                    link: 'https://www.npmjs.com/package/react-markdown/v/8.0.6'
                }
            ],
            description: 
            'OnBeat is the title of the web application created to take notes while inserting '+
            'timestamps on a YouTube Video. YouTube is not only used '+
            'for entertainment, it is also a source of education for many; especially for those '+
            'with financial constraints. This application was developed with that in mind to ' +
            'provide an accessible application for those who only have access to smartphones to '+
            'read or write notes while viewing the video.',
            link: 'https://github.com/Izzywa/OnBeat'
        },

        {
            title: 'Network',
            image: Network,
            tools: [
                'Python',
                'JavaScript',
                'HTML5',
                'CSS3',
                'React',
                'Django',
                'GitHub Action'
            ],
            otherResources:[
                {
                    name: 'Bootstrap',
                    link: 'https://getbootstrap.com/docs/5.3/getting-started/introduction/'
                }
            ],
            description: 
            'This project was made to imitate a social media platfrom that allows users to '+
            'make posts, follow other users and "like" a post. '+
            'Proper secure measures were implemented to authenticate and authorise users, '+
            'providing different functionalities for users based on their authentication status.',
            link: 'https://github.com/Izzywa/Network'
        },

        {
            title: 'Mail',
            image: Mail,
            tools: [
                'Python',
                'JavaScript',
                'HTML5',
                'CSS3',
                'Django'
            ],
            otherResources:[
                {
                    name: 'Bootstrap',
                    link: 'https://getbootstrap.com/docs/5.3/getting-started/introduction/'
                }
            ],
            description: 
            "This projects focuses on the front-end by designing a single-page application " +
            "for an email client that makes API calls to send and receive emails.",
            link: 'https://github.com/Izzywa/Mail'
        },
        
        {
            title: 'Auction',
            image: Auction,
            tools: [
                'Python',
                'JavaScript',
                'HTML5',
                'CSS3',
                'Django'
            ],
            otherResources:[
                {
                    name: 'Bootstrap',
                    link: 'https://getbootstrap.com/docs/5.3/getting-started/introduction/'
                }
            ],
            description: 
            "Imitating an eBay-like e-commerce auction site, this Django application "+
            "allows user to post auction listings, place bids on listings, comment on those listings, "+
            "and add listings to a 'watchlist'. This project focuses on the use of Django forms and " +
            "models to assure that only valid data is stored in the application's database.",
            link: 'https://github.com/Izzywa/auction'
        },

        {
            title: 'Sunlight',
            image: Sunlight,
            tools: [
                'Python',
                'JavaScript',
                'HTML5',
                'CSS3',
                'Flask'
            ],
            otherResources:[
                {
                    name: 'Bootstrap',
                    link: 'https://getbootstrap.com/docs/5.3/getting-started/introduction/'
                },
                {
                    name: 'CS5O SQL',
                    link: 'https://cs50.readthedocs.io/libraries/cs50/python/'
                },
                {
                    name: 'SunriseSunset.io',
                    link: 'https://sunrisesunset.io/'
                }, 
                {
                    name: 'Cities.db',
                    link: 'https://simplemaps.com/data/world-cities'
                }
            ],
            description: 
            "For my first ever personal project, I created a flask application that "+
            "utilises the API from SunriseSunset.io to display the time for sunrise and "+
            "sunset across various location around the globe. Styling was the focal point "+
            "of this project to create an application that is as visually stunning as the "+
            "twilit sky.",
            link: 'https://github.com/Izzywa/Sunlight'
        }
    ]

    function openNewTab(link) {
        window.open(link, "_blank", "noreferrer");
    }

    function ProjectCard({ item }) {
        return( 
            <div className="row main-card my-3 px-1 py-2">
                <div className="col-12 project-card-title text-center">
                    <h4><strong>{item.title}</strong></h4>
                </div>
                <div className="col-lg-6 col-12 text-center py-2">
                    <img
                        className="img-fluid"
                        src={item.image}
                        alt={item.imageAlt || `${item.title} project preview`}
                    />
                </div>
                <div className="col-lg-6 col-12 project-card-text">
                    <button onClick={() => openNewTab(item.link)}>
                         - {item.linkText || 'GitHub Link'} <OpenInNewIcon fontSize="small"/></button>
                    <p className="py-1">{item.description}</p>
                    <div className="row">
                        <div className="col-6">

                            <ul>
                                Tools Used:
                            {item.tools.map((toolsItem, toolsIndex) => {
                                return(
                                    <li key={toolsIndex}>{toolsItem}</li>
                                )
                            })}
                            </ul>

                        </div>
                        <div className="col-6">
                            <ul>
                                Other Resources:
                                {item.otherResources.map((otherResourcesItem, otherResourcesIndex) => {
                                return(
                                    <li key={otherResourcesIndex}>
                                        <button onClick={() => openNewTab(otherResourcesItem.link)}>
                                            {otherResourcesItem.name} <OpenInNewIcon fontSize="small"/>
                                            </button>
                                        </li>
                                )
                            })}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
    return (
        <div className="wrapper projects-wrapper">
        <h2 className="d-flex align-items-center justify-content-center text-light">
            <strong>PROJECTS</strong>
            </h2>
            <div className="container">
                {projectsList.map((item, index) => {
                    return(
                        <div key={index}>
                            <ProjectCard item={item}/>
                            </div>
                    )
                })}
                </div>
        </div>
    )
}