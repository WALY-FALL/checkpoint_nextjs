import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopyright } from "@fortawesome/free-solid-svg-icons";
import { faFacebook, faWhatsapp, faInstagram, faYoutube } from "@fortawesome/free-brands-svg-icons";

/*export const Footer = () => {
  return (
    <div className="contenu-footer">
    <div className="bloc-footer">
        <p><i className="fa-solid fa-copyright icone-reseau"></i>By 2atelecom</p>
    </div>
   
    <div className="bloc-footer">
        <h1>Nos Réseaux</h1>
        <li><i className="fa-brands fa-facebook icone-reseau"></i>Facebook</li>
        <li><i className="fa-brands fa-whatsapp icone-reseau"></i>WhatsApp</li>
      <li><i className="fa-brands fa-instagram icone-reseau"></i>Instagramm</li>  
      <li><i className="fa-brands fa-youtube icone-reseau"></i>Youtube</li>
    </div>
    <div className="bloc-footer">
        <h1>Nos Contacts</h1>
        <p>Cité SAFCO 3 Keur Massar</p>
        <p href="">77 515 27 49/76 722 77 77</p>
        <p href="">2atelecompwf@gmail.com</p>
        <p href="">2atelecom.sn</p>
    </div>
</div>
  )
}*/


export const Footer = () => {
  return (
    <div className="contenu-footer">
      <div className="bloc-footer">
        <p className="p-footer">
          <FontAwesomeIcon icon={faCopyright} className="icone-reseau" /> By 2atelecom
        </p>
      </div>

      <div className="bloc-footer">
        <h1>Nos Réseaux</h1>
        <li>
          <FontAwesomeIcon icon={faFacebook} className="icone-reseau" /> Facebook
        </li>
        <li>
          <FontAwesomeIcon icon={faWhatsapp} className="icone-reseau" /> WhatsApp
        </li>
        <li>
          <FontAwesomeIcon icon={faInstagram} className="icone-reseau" /> Instagram
        </li>
        <li>
          <FontAwesomeIcon icon={faYoutube} className="icone-reseau" /> Youtube
        </li>
      </div>

      <div className="bloc-footer">
        <h1>Nos Contacts</h1>
        <p>Cité SAFCO 3 Keur Massar</p>
        <p>77 515 27 49 / 76 722 77 77</p>
        <p>2atelecompwf@gmail.com</p>
        <p>2atelecom.sn</p>
      </div>
    </div>
  );
};

    

