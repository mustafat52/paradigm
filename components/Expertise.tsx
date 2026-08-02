"use client";
import "./../styles/expertise.css";

const services=[
 {no:"01",title:"Architecture",desc:"Concept planning, design development and construction documentation."},
 {no:"02",title:"Interior Fit-Out",desc:"Luxury interiors crafted with functionality and timeless aesthetics."},
 {no:"03",title:"Engineering",desc:"Integrated MEP, structural and technical engineering solutions."},
 {no:"04",title:"Project Management",desc:"End-to-end execution, quality control and timely delivery."},
];

export default function Expertise(){
 return(
  <section className="expertise">
   <div className="heading">
    <span>OUR EXPERTISE</span>
    <h2>Integrated Design & Build Services</h2>
   </div>
   <div className="cards">
    {services.map((s)=>(
      <div className="card" key={s.no}>
        <div className="num">{s.no}</div>
        <h3>{s.title}</h3>
        <p>{s.desc}</p>
        <a href="/expertise">Explore →</a>
      </div>
    ))}
   </div>
  </section>
 )
}
