import "./features.css";

const Features = () => {

  const data = [
    "Rewards",
    "UPI Payments",
    "Credit Score",
    "Cashback",
    "Bill Payments",
    "CRED Coins"
  ];

  return (

    <section className="features">

      {/* TITLE */}

      <h1>
        feel special <br />
        more often.
      </h1>

      {/* CARDS */}

      <div className="cards">

        {data.map((item,index)=>(
          
          <div className="card" key={index}>

            <h2>{item}</h2>

            <p>
              premium experiences and exclusive benefits.
            </p>

          </div>

        ))}

      </div>

    </section>

  );
};

export default Features;