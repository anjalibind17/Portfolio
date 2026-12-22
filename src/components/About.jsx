import { FaLaptopCode, FaProjectDiagram, FaPython } from 'react-icons/fa'
import { assets, skills } from '../assets/assets'

const icons = [FaLaptopCode, FaProjectDiagram, FaPython]

export const About = () => (
  <section id="about">
    <img src={assets.profileImg} alt="Anjali Bind" />
    <div>
      <span className="tag">About Me</span>
      <h2>Full Stack Developer</h2>
      <p>I am Anjali Bind, a B.Tech CSE student focused on <em>full stack web development.</em> I have built a shopping app and a project management dashboard. I practice DSA in C++ and know the basics of Python.</p>
      <details>
        <summary>My Journey</summary>
        {skills.map(skill => <p key={skill.title}><strong>{skill.title}</strong> &middot; {skill.description}</p>)}
      </details>
      <p>India &middot; Open to remote work</p>
    </div>
    <div className="specialties">
      {skills.map(({ title }, index) => {
        const Icon = icons[index]
        return <div key={title}><Icon />{title}</div>
      })}
    </div>
  </section>
)
