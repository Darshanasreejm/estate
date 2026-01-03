import React from 'react';
import './Navbar.css'

const Contact=()=>{
     const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "88e2b9a0-f138-4f5b-8a92-705d1508e6de");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      alert("Form Submitted Successfully")
      event.target.reset();
    } else {
      console.log("Error", data);
      alert(data.message);
      setResult("");
    }
  };
    return(
        <div className="contact">
            <h1>Contact  <span className='contact-span'>With Us</span></h1>
            <p className='contact-para'> Ready to Make a Move? Let’s Build Your <br/>
            Future Together</p>


<form className='main-form' onSubmit={onSubmit}>
    <div className='form'>
        <div className='name'>Your Name
        <input type="text" placeholder='your Name'/></div>
    </div>
    <div className='email'>Your Email
        <input type="email" placeholder='your Email'/></div>
    
    <div className="msg">
        Message
        <textarea name="Message" placeholder='message'></textarea>
    </div>
    <button className='submit-btn'>{result?result:"send message"}</button>
</form>




        </div>
    )
}
export default Contact;