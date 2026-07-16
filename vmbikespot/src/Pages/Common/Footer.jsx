import React from "react";
import PhoneIcon from '@mui/icons-material/Phone';
import LocalPostOfficeIcon from '@mui/icons-material/LocalPostOffice';

export default function Footer() {
  return (
    <div className="mainFooter">
      <div className="innerFooter">
        <div className="footer">
        <div className="contact">
          <h2>Contact :</h2>
            <h3>Prop. VM.GOWRI SHANKAR B.C.A., MBA</h3>
            <div className="phone"><PhoneIcon /> +91 9444528884</div>
            <div className="mail"><LocalPostOfficeIcon />vmbikespot@gmail.com</div>
        </div>
        <div className="address">
          <h2>Address :</h2>
          <div>
            VM Bike Spot <br />
            1/209, OMR, Vedhappa Complex <br />
            Kelambakkam , Chennai-603103
          </div>
        </div>
        <div className="location">
          <iframe
            title="location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.9898516493954!2d80.2164643!3d12.7791705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525122cdb422c9%3A0xa28e117056113045!2sVM%20BIKE%20SPOT!5e0!3m2!1sen!2sin!4v1745564729580!5m2!1sen!2sin"
            width="250"
            height="250"
            style={{ border: 0 }}
            loading="lazy"
          ></iframe>
        </div>
        </div>
        <div className="copyrights"> &copy; CopyRights Reserved VM BIKE SPOT Since 2011.</div>
      </div>
      
    </div>
  );
}
