import "./hero.css";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="hero">

      <div className="gradient"></div>

      <motion.h1
        initial={{ opacity:0, y:100 }}
        animate={{ opacity:1, y:0 }}
        transition={{ duration:1 }}
      >
        Crafted for the <br />
         
       CreditWorthy <br />
      
      </motion.h1>

      <motion.p
        initial={{ opacity:0 }}
        animate={{ opacity:1 }}
        transition={{ delay:1 }}
      >
        join the club of premium users.
      </motion.p>

      <motion.button
        whileHover={{
          scale:1.05,
          backgroundColor:"#fff",
          color:"#000"
        }}
      >
        Download CRED
      </motion.button>

    </section>
  );
};

export default Hero;