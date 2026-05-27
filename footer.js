import "./footer.css";

const Footer = () => {

  return (

    <footer className="footer">

      {/* TOP */}

      <div className="footer-top">

        <h1>
          experience the <br />
          future of <br />
          payments.
        </h1>

        <button>
          Download CRED
        </button>

      </div>

      {/* MIDDLE */}

      <div className="footer-middle">

        {/* COLUMN 1 */}

        <div className="footer-col">

          <h2>CRED</h2>

          <p>
            premium experiences for financially
            trusted users.
          </p>

        </div>

        {/* COLUMN 2 */}

        <div className="footer-col">

          <h3>Company</h3>

          <a href="#">About</a>
          <a href="#">Careers</a>
          <a href="#">Blog</a>
          <a href="#">Press</a>

        </div>

        {/* COLUMN 3 */}

        <div className="footer-col">

          <h3>Features</h3>

          <a href="#">Rewards</a>
          <a href="#">UPI</a>
          <a href="#">Cashback</a>
          <a href="#">Credit Score</a>

        </div>

        {/* COLUMN 4 */}

        <div className="footer-col">

          <h3>Social</h3>

          <a href="#">Instagram</a>
          <a href="#">Twitter</a>
          <a href="#">LinkedIn</a>
          <a href="#">YouTube</a>

        </div>

      </div>

      
      {/* BOTTOM */}

      <div className="footer-bottom">

        <p>
          © 2025 CRED Clone. All rights reserved.
        </p>

        <div>

          <a href="#">Privacy</a>

          <a href="#">Terms</a>

          <a href="#">Security</a>

        </div>

      </div>

    </footer>

  );
};

export default Footer;