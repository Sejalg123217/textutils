import React from "react";


function About() {
  return (
    <div className="container my-5">
      <h2>About Us</h2>
      <p>
        Welcome to <b>MyWebsite</b> — a simple React + Bootstrap demo project.  
        Here you can explore how routing, theming, and components work together dynamically.
      </p>
     <img
  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
  alt="About Us"
  className="img-fluid rounded shadow"
  style={{ maxHeight: "350px", objectFit: "cover" }}
/>
         <p className="text-muted">
           Our mission is to provide a seamless experience for our users.
         </p>
    </div>
  );
}

export default About;
