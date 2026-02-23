import { Phone, Mail, MapPin } from "lucide-react";

export default function Home() {
  return (
    <div style={{minHeight:'100vh'}}>
      <section style={{background:'#111',color:'#fff',padding:'100px 20px',textAlign:'center'}}>
        <h1 style={{fontSize:'50px'}}>Luxury Interior Design</h1>
        <p style={{fontSize:'20px'}}>Transforming Spaces Into Elegant Living Experiences</p>
      </section>

      <section style={{padding:'80px 20px',textAlign:'center'}}>
        <h2>About Us</h2>
        <p>We create premium interiors that reflect sophistication and timeless beauty.</p>
      </section>

      <section style={{padding:'80px 20px',background:'#f4f4f4',textAlign:'center'}}>
        <h2>Our Services</h2>
        <p>Residential Interior | Commercial Design | Modular Kitchen</p>
      </section>

      <section style={{padding:'80px 20px',textAlign:'center'}}>
        <h2>Contact Us</h2>
        <p><Phone size={18}/> +91 90000 00000</p>
        <p><Mail size={18}/> info@yourinterior.com</p>
        <p><MapPin size={18}/> Your City, India</p>
      </section>

      <footer style={{background:'#111',color:'#fff',padding:'20px',textAlign:'center'}}>
        © 2026 Luxury Interior Design. All rights reserved.
      </footer>
    </div>
  );
}