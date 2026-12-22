import { useState } from 'react'
import { skills } from '../assets/assets'
import { SiPython, SiReact, SiNodedotjs, SiExpress, SiMongodb, SiGit, SiTailwindcss, SiHtml5, SiCss3, SiJavascript } from 'react-icons/si'
import { SiCplusplus, SiNumpy, SiPandas } from 'react-icons/si'
import { FaCubes, FaDatabase, FaDesktop, FaNetworkWired, FaServer } from 'react-icons/fa'

const icons = {
  HTML: [SiHtml5, '#e34f26'],
  CSS: [SiCss3, '#1572b6'],
  JavaScript: [SiJavascript, '#ca9800'],
  'React.js': [SiReact, '#079fe2'],
  'Tailwind CSS': [SiTailwindcss, '#0891b2'],
  'Node.js': [SiNodedotjs, '#5c9e37'],
  'Express.js': [SiExpress, '#7479d8'],
  MongoDB: [SiMongodb, '#48a458'],
  'REST APIs': [FaServer, '#7479d8'],
  'Git & GitHub': [SiGit, '#ec532c'],
  'DSA in C++': [SiCplusplus, '#1769aa'],
  OOP: [FaCubes, '#a965ec'],
  DBMS: [FaDatabase, '#428ad2'],
  'Operating Systems': [FaDesktop, '#0e9683'],
  'Computer Networks': [FaNetworkWired, '#cd617f'],
  'Python Basics': [SiPython, '#3777ac'],
  NumPy: [SiNumpy, '#4196cd'],
  pandas: [SiPandas, '#833bb8'],
}
const labels = ['All', ...skills.map(skill => skill.title)]
export const Skills = () => {
  const [filter,setFilter] = useState(0)
  const group = skills[filter - 1]
  return <section id="skills" className="panel">
    <div className="heading"><span className="tag">My Skills</span><h2>Tech Stack &amp; Core Subjects</h2>
      <div className="tabs">{labels.map((label,i) => <button key={label} aria-pressed={filter === i} onClick={() => setFilter(i)}>{label}</button>)}</div>
    </div>
    {group && <p><strong>{group.title}</strong> · {group.description}</p>}
    <div className="tiles">
      {skills.flatMap((skill,i) => filter && i !== filter-1 ? [] : skill.tags.map((tag) => {
        const [Icon,color] = icons[tag]
        return <div key={tag}><Icon color={color}/>{tag}</div>
      }))}
    </div>
  </section>
}
