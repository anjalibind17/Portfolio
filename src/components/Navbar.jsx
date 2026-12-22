import { useState, useEffect } from 'react'
import { FiArrowUpRight, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi'

const links = ['Home','About','Projects','Services','Skills','Platforms','Experience','Contact']

export const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark')
  const [active, setActive] = useState('Home')
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    localStorage.setItem('theme', document.documentElement.dataset.theme)
  }, [dark])
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 10)
      const current = links.findLast(label => document.getElementById(label.toLowerCase())?.getBoundingClientRect().top <= 90)
      setActive(window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2 ? 'Contact' : current || 'Home')
    }
    update()
    window.addEventListener('scroll', update)
    return () => window.removeEventListener('scroll', update)
  }, [])
  return <nav className={scrolled || open ? 'solid' : ''}>
    <div className="nav-inner">
      <a className="brand" href="#home" onClick={() => setOpen(false)}>AB<span>.</span></a>
      <div className={open ? 'links open' : 'links'}>
        {links.map(label => <a key={label} href={'#' + label.toLowerCase()} aria-current={active === label ? 'location' : undefined} onClick={() => {setActive(label); setOpen(false)}}>{label}</a>)}
      </div>
      <div className="actions">
        <button className="mode" aria-label="Dark mode" aria-pressed={dark} onClick={() => setDark(!dark)}>{dark ? <FiSun/> : <FiMoon/>}</button>
        <a className="primary" href="#contact" onClick={() => setOpen(false)}>Hire Me <FiArrowUpRight/></a>
        <button className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <FiX/> : <FiMenu/>}</button>
      </div>
    </div>
  </nav>
}