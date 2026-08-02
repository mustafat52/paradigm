"use client";
import "./../styles/blog.css";

const blogs=[
{img:"/images/blog1.jpg",date:"Jan 2026",title:"Designing Luxury Hospitality Spaces"},
{img:"/images/blog2.jpg",date:"Feb 2026",title:"Modern Villa Design Trends"},
{img:"/images/blog3.jpg",date:"Mar 2026",title:"Sustainable Architecture in Practice"},
];

export default function Blog(){
return(
<section className="blog">
<div className="blog-head">
<span>INSIGHTS</span>
<h2>Latest Articles</h2>
</div>
<div className="blog-grid">
{blogs.map((b,i)=>(
<a href="/blogs" className="blog-card" key={i}>
<img src={b.img} alt={b.title}/>
<div className="content">
<small>{b.date}</small>
<h3>{b.title}</h3>
<p>Read Article →</p>
</div>
</a>
))}
</div>
</section>
)
}
