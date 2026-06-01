import './App.css';

import logoImage from './assets/DK-logo.png';
import doctor1 from './assets/doctor1.png';
import doctor2 from './assets/doctor2.png';
import doctor3 from './assets/doctor3.jpg';
import doctor4 from './assets/doctor4.webp';
import hospital from './assets/hospital.png';

function App() {
  return (
    <>
      {/* ================= NAVBAR ================= */}

      <nav>
        <div className="logo">
          DK HOSPITALS
        </div>

        <div className="menu">
          <a href="#home">Home</a>
          <a href="#doctors">Doctors</a>
          <a href="#contact">Contact</a>
          <a href="#booking">Booking</a>
        </div>
      </nav>

      {/* ================= HERO SECTION ================= */}

      <div className="image-container" id="home">

        <img
          src={logoImage}
          alt="Hospital Image"
          className="logo-image"
        />

        <div className="content">

          <h1>Welcome to DK Hospitals</h1>

          <p>
            Welcome to DK Hospitals, where compassion meets advanced medical excellence.
            We are committed to providing world-class healthcare with modern technology,
            experienced specialists, and patient-centered care in a safe and comforting
            environment.
          </p>

          <a href="#booking">
            <button className="btn">
              Book Appointment
            </button>
          </a>

        </div>

      </div>

      {/* ================= SERVICES ================= */}

      <section className="services">

        <h1 className="service-title">
          WE PROVIDE
        </h1>

        <div className="service-container">

          <div className="service-box">
            <div className="icon">🩺</div>
            <h2>Doctor Consultation</h2>
            <p>Expert doctors providing trusted medical guidance.</p>
          </div>

          <div className="service-box">
            <div className="icon">🚑</div>
            <h2>Emergency Care</h2>
            <p>24/7 emergency support medical services.</p>
          </div>

          <div className="service-box">
            <div className="icon">🧪</div>
            <h2>Laboratory Services</h2>
            <p>Advanced diagnostic and blood testing services.</p>
          </div>

          <div className="service-box">
            <div className="icon">💊</div>
            <h2>Pharmacy Services</h2>
            <p>Quality medicines and healthcare support.</p>
          </div>

          <div className="service-box">
            <div className="icon">👶</div>
            <h2>New Born Care</h2>
            <p>Specialized care for babies and mothers.</p>
          </div>

          <div className="service-box">
            <div className="icon">❤️</div>
            <h2>Heart Care</h2>
            <p>Comprehensive cardiac care treatments.</p>
          </div>

          <div className="service-box">
            <div className="icon">🦴</div>
            <h2>Physiotherapy</h2>
            <p>Professional rehabilitation and recovery care.</p>
          </div>

          <div className="service-box">
            <div className="icon">💻</div>
            <h2>Telemedicine</h2>
            <p>Consult doctors online from your home.</p>
          </div>

        </div>

      </section>

      {/* ================= DOCTORS ================= */}

      <section className="doctors" id="doctors">

        <h1 className="doctor-title">
          OUR DOCTORS
        </h1>

        <div className="doctor-container">

          <div className="doctor-card">

            <img src={doctor1} alt="Doctor" />

            <h2>Dr. KARTHIKEYAN</h2>

            <h3>Cardiologist</h3>

            <p>
              10+ Years Experience in cardiac treatments.
            </p>

            <a href="#booking">
              <button>Book Now</button>
            </a>

          </div>

          <div className="doctor-card">

            <img src={doctor2} alt="Doctor" />

            <h2>Dr. Preethi</h2>

            <h3>Neurologist</h3>

            <p>
              Specialist in nervous system treatments.
            </p>

            <a href="#booking">
              <button>Book Now</button>
            </a>

          </div>

          <div className="doctor-card">

            <img src={doctor3} alt="Doctor" />

            <h2>Dr. Rahul</h2>

            <h3>Pediatrician</h3>

            <p>
              Expert child healthcare specialist.
            </p>

            <a href="#booking">
              <button>Book Now</button>
            </a>

          </div>

          <div className="doctor-card">

            <img src={doctor4} alt="Doctor" />

            <h2>Dr. Rohit</h2>

            <h3>Physiotherapist</h3>

            <p>
              Expert rehabilitation and recovery specialist.
            </p>

            <a href="#booking">
              <button>Book Now</button>
            </a>

          </div>

        </div>

      </section>
            {/* ================= WHY CHOOSE US ================= */}

      <section className="why-us">

        <div className="why-image">
          <img src={hospital} alt="Hospital" />
        </div>

        <div className="why-content">

          <h1>Why Choose DK Hospitals?</h1>

          <p>
            We provide trusted healthcare services with modern technology
            and experienced specialists dedicated to patient wellbeing.
          </p>

          <div className="points">
            <div>✅ 24/7 Emergency Support</div>
            <div>✅ Experienced Doctors</div>
            <div>✅ Advanced Equipment</div>
            <div>✅ Affordable Treatments</div>
          </div>

        </div>

      </section>

      {/* ================= STATS ================= */}

      <section className="stats">

        <div className="stat-box">
          <h1>50+</h1>
          <p>Doctors</p>
        </div>

        <div className="stat-box">
          <h1>10K+</h1>
          <p>Patients</p>
        </div>

        <div className="stat-box">
          <h1>15+</h1>
          <p>Departments</p>
        </div>

        <div className="stat-box">
          <h1>24/7</h1>
          <p>Emergency</p>
        </div>

      </section>

      {/* ================= REVIEWS ================= */}

      <section className="reviews">

        <h1 className="review-title">
          PATIENT REVIEWS
        </h1>

        <div className="review-container">

          <div className="review-card">
            <p>"Excellent doctors and caring staff."</p>
            <h3>⭐⭐⭐⭐⭐</h3>
            <h4>- Rajesh Kumar</h4>
          </div>

          <div className="review-card">
            <p>"Very clean environment and quick emergency support."</p>
            <h3>⭐⭐⭐⭐⭐</h3>
            <h4>- Priya Sharma</h4>
          </div>

          <div className="review-card">
            <p>"Professional treatment and friendly doctors."</p>
            <h3>⭐⭐⭐⭐⭐</h3>
            <h4>- Arun S</h4>
          </div>

        </div>

      </section>

      {/* ================= APPOINTMENT ================= */}

      <section className="appointment" id="booking">

        <h1>BOOK AN APPOINTMENT</h1>

        <form id="appointmentForm">

          <input
            type="text"
            id="name"
            placeholder="Enter Your Name"
          />

          <input
            type="text"
            id="phone"
            placeholder="Enter Phone Number"
            maxLength="10"
          />

          <input
            type="date"
            id="date"
          />

          <select id="department">

            <option value="">
              Select Department
            </option>

            <option>
              Cardiology
            </option>

            <option>
              Neurology
            </option>

            <option>
              Pediatrics
            </option>

            <option>
              Physiotherapy
            </option>

          </select>

          <button type="submit">
            Book Appointment
          </button>

        </form>

      </section>

      {/* ================= FOOTER ================= */}

      <footer id="contact">

        <h1>DK HOSPITALS</h1>

        <p>📍 Coimbatore, Tamil Nadu</p>

        <p>📞 +91 9876543210</p>

        <p>✉️ dkhospitals@gmail.com</p>

        <p className="copy">
          © 2026 DK Hospitals | All Rights Reserved
        </p>

      </footer>

    </>
  );
}

export default App;