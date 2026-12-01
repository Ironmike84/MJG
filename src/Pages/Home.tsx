import { Card } from "@/components/ui/card"
import myNODE from "../assets/Nodejs.svg"
import myJavaScript from "../assets/Javascript.svg"
import myHTML from "../assets/HTML5.svg"
import myCSS from "../assets/CSS3.svg"
import myExpress from "../assets/Express.svg"
import myType from "../assets/TypeScript.svg"
import myGitHub from "../assets/GitHub.svg"
import myReactBoot from "../assets/React Bootstrap.svg"
import SoftSkills from "../assets/SoftSkills.jpeg"
import RestAPI from "../assets/RestAPI.png"
import SlideInImage from "../components/SlideInImage.tsx"
import SlideInCard from "../components/SlideInCard"
import Deployment from "../assets/Deployment.png"
import DataBase from "../assets/DataBase.png"
import UXUI from "../assets/UI_UX.png"
import AIimage from "../assets/AIChip.jpeg"
import SlideInFromLeft from "../components/SlideInLeft.tsx"
import SlideInFromRight from "@/components/SlideInFromRight.tsx"
import CompRepair from "../assets/PC_Repair.jpeg"
import Timeline from "../components/Timeline-Componant.tsx"
import { useEffect } from "react"
import { initTimeline } from "../timeLineAnimation.ts"
import FaceBook from "../assets/Facebook.svg"
import Instagram from "../assets/Instagram.svg"
import X from "../assets/X.svg"
import LinkedIn from "../assets/LinkedIn.svg"
import GitHub from "../assets/GitHub.svg"
import "../components/Timeline.scss"
import Jest from "../assets/Jest.png"
import CodePen from "../assets/CodePen.png"
import PostSQL from "../assets/PostgresSQL.png"
import mongoDB from "../assets/MongoDB.png"
import SQL from "../assets/AzureSQL.svg"
import "../index.css"

function Home() {
  useEffect(() => {
    return initTimeline() // runs after render; cleans up when the component unmounts
  }, [])

  return (
    <>
      <div className="Sub-Title">Technologies:</div>
      <div className="Card-Container">
        <Card>
          <img className="Card-Image" src={myNODE} />
          <div className="Card-Label">Node.js</div>
        </Card>
        <Card>
          <img className="Card-Image" src={myJavaScript} />
          <div className="Card-Label">JavaScript</div>
        </Card>
        <Card>
          <img className="Card-Image" src={myType} />
          <div className="Card-Label">TypeScript</div>
        </Card>
        <Card>
          <img className="Card-Image" src={myHTML} />
          <div className="Card-Label">HTML5</div>
        </Card>
        <Card>
          <img className="Card-Image" src={myCSS} />
          <div className="Card-Label">CSS3</div>
        </Card>
        <Card>
          <img className="Card-Image" src={myExpress} />
          <div className="Card-Label">Express .JS</div>
        </Card>
        <Card>
          <img className="Card-Image" src={myGitHub} />
          <div className="Card-Label">GitHub</div>
        </Card>
        <Card>
          <img className="Card-Image" src={myReactBoot} />
          <div className="Card-Label">React Bootstrap</div>
        </Card>
      </div>
      <div className="Card-Container">
        <Card>
          <img className="Card-Image" src={Jest} />
          <div className="Card-Label">Jest</div>
        </Card>
        <Card>
          <img className="Card-Image" src={PostSQL} />
          <div className="Card-Label">PostgresSql</div>
        </Card>
        <Card>
          <img className="Card-Image" src={mongoDB} />
          <div className="Card-Label">MongoDB</div>
        </Card>
        <Card>
          <img className="Card-Image" src={SQL} />
          <div className="Card-Label">Azure SQL</div>
        </Card>
        <Card>
          <img className="Card-Image" src={myCSS} />
          <div className="Card-Label">CSS3</div>
        </Card>
        <Card>
          <img className="Card-Image" src={myExpress} />
          <div className="Card-Label">Express .JS</div>
        </Card>
        <Card>
          <img className="Card-Image" src={myGitHub} />
          <div className="Card-Label">GitHub</div>
        </Card>
        <Card>
          <img className="Card-Image" src={myReactBoot} />
          <div className="Card-Label">React Bootstrap</div>
        </Card>
      </div>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <div className="Section">
        <div className="Left Fade-In-Out">
          <img src={SoftSkills} alt="Soft-Skills" className="SoftImage" />
        </div>
        <div className="Right Fade-In-Out">
          <div className="Sub-Title">Soft Skills:</div>
          <ul className="list-[circle] pl-6">
            <li className="Description">
              Communication: explaining technical ideas clearly to teammates and
              to people who aren't technical, in writing and in conversation.
            </li>
            <li className="Description">
              Problem-solving: breaking a big problem into smaller pieces and
              working through them step by step. Teamwork and collaboration:
              working well with others through code reviews, pair programming
              and shared projects.
            </li>
            <li className="Description">
              Time management: estimating how long tasks will take, setting
              priorities and meeting deadlines.
            </li>
            <li className="Description">
              Adaptability: being comfortable when tools, languages,
              requirements or priorities change.
            </li>
            <li className="Description">
              Patience and persistence: sticking with frustrating bugs and hard
              problems without giving up.
            </li>
            <li className="Description">
              Attention to detail: catching small mistakes, edge cases and
              inconsistencies before they become bugs.
            </li>
            <li className="Description">
              Willingness to learn: keeping up with new technologies and being
              open to feedback.
            </li>
            <li className="Description">
              Receiving and giving feedback: taking code review comments without
              getting defensive, and giving others feedback that is kind and
              useful.
            </li>
            <li className="Description">
              Empathy: understanding the needs of users, and of the other
              developers who will read and maintain your code.
            </li>
          </ul>
        </div>
      </div>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <div className="Sub-Title">Technical Skills</div>
      <SlideInImage
        className="Slide-In"
        src={RestAPI}
        alt="My photo"
        distance={1500}
        duration={700}
      />
      <SlideInCard className="Data-Card">
        <div className="Data-Card-Title">Building API's</div>
        <ul>
          <li>
            Designed and developed RESTful APIs to support web and mobile
            clients, handling CRUD operations, authentication, and error
            handling.
          </li>
          <li>
            Built secure endpoints using token-based authentication (JWT/OAuth)
            and role-based access control.
          </li>
          <li>
            Documented APIs with OpenAPI/Swagger so frontend teams and
            third-party developers could use them easily.
          </li>
          <li>
            Improved API performance through caching, pagination, and query
            optimization, reducing response times by X%.
          </li>
        </ul>
      </SlideInCard>
      <SlideInImage
        className="Slide-In"
        src={Deployment}
        alt="My photo"
        distance={1500}
        duration={700}
      />
      <SlideInCard className="Data-Card">
        <div className="Data-Card-Title">Deploying Applications</div>
        <ul>
          <li>
            Deployed full-stack web applications to cloud platforms
            (AWS/Azure/GCP/Vercel), configuring environments, domains, and SSL.
          </li>
          <li>
            Built CI/CD pipelines with GitHub Actions/Jenkins to automate
            testing and deployment, cutting release time by X%.
          </li>
          <li>
            Containerized applications with Docker and managed deployments for
            consistent environments across dev, staging, and production.
          </li>
          <li>
            Monitored application health and logs (CloudWatch, Datadog, etc.) to
            fix issues quickly and keep uptime high.
          </li>
        </ul>
      </SlideInCard>
      <SlideInImage
        className="Slide-In"
        src={UXUI}
        alt="My photo"
        distance={1500}
        duration={700}
      />
      <SlideInCard className="Data-Card">
        <div className="Data-Card-Title">UX/UI</div>
        <ul>
          <li>
            Designed responsive, user-centered interfaces in Figma, from
            wireframes to high-fidelity prototypes.
          </li>
          <li>
            Turned designs into working front ends using React and CSS,
            including scroll and hover animations.
          </li>
          <li>
            Ran usability tests and used feedback to simplify navigation and
            improve the user experience.
          </li>
          <li>
            Built reusable UI components to keep design consistent across pages.
          </li>
        </ul>
      </SlideInCard>
      <SlideInImage
        className="Slide-In"
        src={DataBase}
        alt="My photo"
        distance={1500}
        duration={700}
      />
      <SlideInCard className="Data-Card">
        <div className="Data-Card-Title">Database Skills</div>
        <ul>
          <li>
            Designed relational database schemas with normalized tables,
            primary/foreign keys, and constraints.
          </li>
          <li>
            Built and connected databases to Node.js/Express back ends to power
            RESTful APIs.
          </li>
          <li>
            Modeled document-based data in MongoDB using Mongoose schemas and
            validation.
          </li>
          <li>
            Applied data security best practices, including parameterized
            queries to prevent SQL injection and role-based access.
          </li>
        </ul>
      </SlideInCard>
      {/* // ARTIFICIAL INTELLIGENCE -  */}
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <div className="AI-Container">
        <div className="AI-Left">
          <SlideInFromLeft className="AI-Title">
            Artificial Intelligence:
          </SlideInFromLeft>
          <SlideInFromLeft>
            <div className="Sub-Title">Prompt Engineering:</div>
            <p className="Paragraph">
              Writing clear, structured prompts that get accurate, useful
              results from AI models like ChatGPT and Claude, including context,
              examples, and formatting instructions.
            </p>
          </SlideInFromLeft>
          <SlideInFromLeft>
            <div className="Sub-Title">AI-Assisted Development:</div>
            <p className="Paragraph">
              Using tools like GitHub Copilot, Claude, and Cursor to write,
              debug, refactor, and document code faster while still reviewing
              the output for quality and security.
            </p>
          </SlideInFromLeft>
          <SlideInFromLeft>
            <div className="Sub-Title">AI API Integration:</div>
            <p className="Paragraph">
              Connecting AI models such as the OpenAI and Anthropic APIs to web
              applications through REST APIs, so apps can offer features like
              chatbots, text generation, and summarization.
            </p>
          </SlideInFromLeft>
        </div>
        <div className="AI-Right">
          <img className="AI-Image Fade-In-Out" src={AIimage} />
        </div>
      </div>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <div className="Hardware-Container">
        <div className="Hard-Left">
          <img className="Comp-Repair Fade-In-Out" src={CompRepair} />
        </div>
        <div className="Hard-Right">
          <SlideInFromRight>
            <div className="AI-Title">Troubleshooting & Repair</div>
          </SlideInFromRight>
          <SlideInFromRight
            className="slide-in-right"
            distance={500}
            duration={800}
          >
            <div className="Sub-Title" style={{ width: 700 }}>
              Hardware installation and troubleshooting.
            </div>
          </SlideInFromRight>
          <SlideInFromRight>
            <div className="Paragraph">
              Install, and replace PC components like motherboards, CPUs, RAM,
              storage drives, power supplies, and peripherals. You also learn to
              find hardware faults, such as a failing hard drive or overheating,
              and fix them in a logical order.
            </div>
          </SlideInFromRight>
          <SlideInFromRight
            className="slide-in-right"
            distance={500}
            duration={800}
          >
            <div className="Sub-Title" style={{ width: 700 }}>
              Operating system support.
            </div>
          </SlideInFromRight>
          <SlideInFromRight>
            <div className="Paragraph">
              You learn to install, configure, and maintain Windows, plus the
              basics of macOS, Linux, iOS, and Android. This includes using
              command-line tools, managing users and permissions, updating
              systems, and fixing problems like boot failures or slow
              performance.
            </div>
          </SlideInFromRight>
          <SlideInFromRight
            className="slide-in-right"
            distance={500}
            duration={800}
          >
            <div className="Sub-Title" style={{ width: 700 }}>
              Networking fundamentals.
            </div>
          </SlideInFromRight>
          <SlideInFromRight>
            <div className="Paragraph">
              You learn how networks work, including TCP/IP, IP addressing, DNS,
              DHCP, Wi-Fi standards, and common ports and protocols. You also
              learn to set up small office or home networks and fix connection
              problems with tools like ping, ipconfig, and tracert.
            </div>
          </SlideInFromRight>
          <SlideInFromRight
            className="slide-in-right"
            distance={500}
            duration={800}
          >
            <div className="Sub-Title" style={{ width: 700 }}>
              Security and operational procedures.
            </div>
          </SlideInFromRight>
          <SlideInFromRight>
            <div className="Paragraph">
              You learn to spot and remove malware, secure devices and accounts,
              set up authentication, and apply best practices like backups and
              safe data disposal. You also learn professional skills like
              documentation, change management, safety procedures, and how to
              talk with customers.
            </div>
          </SlideInFromRight>
        </div>
      </div>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <Timeline />
      {/* Social Media Platform Links */}
      <div className="Social-Container">
        <img className="Social-Icon" src={FaceBook} />
        <img className="Social-Icon" src={Instagram} />
        <img className="Social-Icon" src={X} />
        <img className="Social-Icon" src={LinkedIn} />
        <img className="Social-Icon" src={GitHub} />
        <img className="Social-Icon" src={CodePen} />
      </div>
      <br></br>
      <br></br>
      <br></br>
      <div className="Footer">MJG WEB Services 2026 &copy;</div>
    </>
  )
}

export default Home
