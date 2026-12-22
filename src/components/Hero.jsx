import { profile as defaultProfile } from '../assets/profile'
import { useState, useEffect } from 'react'
import { FiArrowLeft, FiArrowRight, FiChevronRight, FiUser, FiBookOpen, FiBriefcase, FiMail, FiBattery, FiWifi, FiDownload } from 'react-icons/fi'
import { assets, projects, codingPlatforms, skills } from '../assets/assets'
import { api } from '../lib/api'

import resumeUrl from '../assets/resume.pdf?url'

const pages = [
  { title:'About', icon:FiUser, items:['B.Tech CSE', 'India', 'Full Stack Developer', 'DSA & Core Subjects'] },
  { title:'Skills', icon:FiBookOpen, items:skills.map(s => s.title) },
  { title:'Projects', icon:FiBriefcase, items:projects.slice(0,3).map(p => p.title) },
  { title:'Contact', icon:FiMail, items:['abind0173@gmail.com', '+91 79050 41308', 'India'] },
]

function Phone({name}) {
  const [page,setPage] = useState(null)
  return <div className="stage">
    <div className="ring"/><div className="stand"/><img className="sprig" src="/blossom.png" alt=""/><div className="orb"/>
    <div className="phone">
      <div className="status" aria-hidden="true">9:41 <FiWifi/><FiBattery/></div>
      {page && <button className="back" onClick={() => setPage(null)} aria-label="Back to phone menu"><FiArrowLeft/>{page.title}</button>}
      <img className="avatar" src={assets.profileImg} alt={name}/>
      <strong>{name}</strong>
      {!page && <small>Developer &amp; Problem Solver</small>}
      <div className="phone-list">
        {page ? <>
          {page.items.map(item => <span key={item}>{item}</span>)}
          <a href={'#'+page.title.toLowerCase()}>View {page.title}<FiArrowRight/></a>
        </> : pages.map(item => <button key={item.title} onClick={() => setPage(item)}>
          <item.icon/>{item.title}<FiChevronRight/>
        </button>)}
      </div>
    </div>
  </div>
}

export const Hero = () => {
  const [profile,setProfile] = useState(null)
  useEffect(() => { api.getProfile().then(setProfile).catch(() => setProfile(null)) }, [])
  const name = profile?.name || defaultProfile.name
  return <section id="home">
    <div className="intro">
      <span className="tag">👋 Hello, I’m</span>
      <h1>{name}</h1>
      <h2>{defaultProfile.roles[0]}</h2>
      <p>{profile?.tagline || defaultProfile.tagline}</p>
      <div className="cta">
        <a className="primary" href="#projects">View Projects <FiArrowRight/></a>
        <a href={resumeUrl} download="Anjali-Bind-Resume.pdf"><FiDownload/> Download Resume</a>
        <a href="#contact"><FiMail/> Contact Me</a>
      </div>
      <div className="stats">
        <a href="#projects"><strong>{projects.length}</strong>Projects</a>
        <a href="#skills"><strong>{skills.flatMap(s => s.tags).length}</strong>Skills</a>
        <a href="#platforms"><strong>{codingPlatforms.length}</strong>Platforms</a>
      </div>
    </div>
    <Phone name={name}/>
  </section>
}
