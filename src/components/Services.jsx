import { FiMonitor, FiServer, FiDatabase, FiLink } from 'react-icons/fi'

const services = [
  [FiMonitor, 'Frontend', 'Responsive pages and reusable components with React and Tailwind CSS.'],
  [FiServer, 'Backend', 'Server routes and application logic with Node.js and Express.'],
  [FiDatabase, 'Databases', 'Storing and retrieving product and order data with MongoDB.'],
  [FiLink, 'API Integration', 'Connecting web apps to services like Unsplash for image search.'],
]

export const Services = () => <section id="services">
  <div className="heading"><span className="tag">What I Do</span><h2>My Services</h2></div>
  <div className="services">{services.map(([Icon,title,description]) => {
    const Symbol = Icon
    return <article key={title}><Symbol/><h3>{title}</h3><p>{description}</p></article>
  })}</div>
</section>
