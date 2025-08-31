import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin, faSquareWhatsapp } from '@fortawesome/free-brands-svg-icons';
import gmail from '../assets/gmail.png';

const  Footer: React.FC = ()  => {
    // Set Gmail link
    const emailAddress = "alihameed7121996programmer@gmail.com";
    const subject = encodeURIComponent('Subject Here');
    const body = encodeURIComponent('Body of the email goes here.');
    const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}&su=${subject}&body=${body}`;

    // Set LinkedIn URL
    const linkedinUrl = "https://www.linkedin.com/in/ali-hameed-225706318";

    // Set WhatsApp URL
    const phoneNumber = "+964 781 172 9815";
    const message = 'Hello! I would like to know more about your services.';
    const formattedPhoneNumber = phoneNumber.replace(/[^0-9]/g, '');
    const whatsappLink = `https://wa.me/${formattedPhoneNumber}?text=${message}`;

    return (
        <div className="footer p-4 p-sm-5">
            <div className="container text-center text-white mt-2">
                <footer>@ 2024 Ali Hameed development. All rights reserved</footer>

                <div className="contact mt-3">
                    <p className="mb-1">Contact me</p>

                    <div className="d-flex align-items-center justify-content-center gap-3">
                        {/* Gmail Link */}
                        <a
                            href={gmailLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Send an email via Gmail"
                        >
                            <img src={gmail} alt="Gmail" className="gmail" />
                        </a>

                        {/* LinkedIn Link */}
                        <a
                            href={linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Visit my LinkedIn profile"
                        >
                            <FontAwesomeIcon icon={faLinkedin} className="fs-4" />
                        </a>

                        {/* WhatsApp Link */}
                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Chat with me on WhatsApp"
                        >
                            <FontAwesomeIcon icon={faSquareWhatsapp} className="whatsUp fs-4" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Footer;