"use client";
import "./../styles/projects.css";

const projects=[
 {img:"/images/project1.jpg",title:"Luxury Villa",loc:"Dubai, UAE",cat:"Residential"},
 {img:"/images/project2.jpg",title:"Boutique Hotel",loc:"Abu Dhabi, UAE",cat:"Hospitality"},
 {img:"/images/project3.jpg",title:"Corporate Office",loc:"Hyderabad, India",cat:"Commercial"},
 {img:"/images/project4.jpg",title:"Retail Experience",loc:"Doha, Qatar",cat:"Retail"},
];

export default function Projects(){
 return(
 <section className="projects">
  <div className="projects-head">
    <span>FEATURED PROJECTS</span>
    <h2>Selected Works</h2>
  </div>
  <div className="project-grid">
   {projects.map((p,i)=>(
    <a className="project-card" href="/projects" key={i}>
      <img src={p.img} alt={p.title}/>
      <div className="overlay">
        <small>{p.cat}</small>
        <h3>{p.title}</h3>
        <p>{p.loc}</p>
        <span>View Project →</span>
      </div>
    </a>
   ))}
  </div>
 </section>
 )
}
