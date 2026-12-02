
import Navbar from "../components/navbar";
import "./unit4.css";

export default function UnitFourPage() {
  return (
    <>
      <Navbar />

      <main className="unit4-content">
        <h1 className="unit4-title">
          Unit 4: Ecology & Conservation
        </h1>


        {/* 01 - Population Size and Density */}
        <section className="population-section">
          <h2>Population Size & Density</h2>

          <p>
           Grey parrots are currently an endangered species, so their population is currently dwindling.
           This is due to issues mentioned before with things like poaching, deforestation, and urbanization. 

          </p>

          
        </section>

        {/* 02 - Conservation and Allies */}
        <section className="conservation-section">
          <h2>Conservation & Allies</h2>

          <p>
           Conservation actions that the community is taking include reducing illegal trapping and having local communities participate in wildlife protection. 
           The community supports biodiversity monitoring and forest conservation. 

          </p>

          <div className="conservation-grid">
            <div className="conservation-card">
              <h3>Protecting Wild Populations</h3>
              <p>
                Reducing illegal capture and trade helps protect
                wild parrots and allows populations to recover.
              </p>
            </div>

            <div className="conservation-card">
              <h3>Community Involvement</h3>
              <p>
                Local communities can participate in wildlife
                monitoring, education, and forest protection.
              </p>
            </div>

            <div className="conservation-card">
              <h3>Habitat Conservation</h3>
              <p>
                Protecting forest habitats helps preserve the
                food, shelter, and nesting areas these parrots
                depend on.
              </p>
            </div>
          </div>
        </section>

        {/* 03 - Long-Term Effects */}
        <section className="longterm-section">
          <h2>Long-Term Effects</h2>

          <p>
           If nothing is done with the current status of the grey parrot, 
           we may see a possible extinction of the African grey parrot, 
           due to the number of losses and deaths we see with the parrot. 
           So we must take action to protect these birds
          </p>

        </section>

        {/* 04 - Food Web and Energy */}
        <section className="foodweb-section">
          <h2>Food Web Role</h2>

          <p>
       The grey parrot is a primary consumer, meaning it mainly eats producers such as a variety of plants as well as fruits and nuts.
        Animals that prey on the grey parrot are snakes, hawks, and large cats.

          </p>

          <div className="foodweb-flow">
            <div className="foodweb-item">
              <h3>Producers</h3>
              <p>Trees, fruits, and plants</p>
            </div>

            <div className="foodweb-arrow">-</div>

            <div className="foodweb-item parrot-item">
              <h3>Primary Consumer</h3>
              <p>African Grey Parrot</p>
            </div>

            <div className="foodweb-arrow">-</div>

            <div className="foodweb-item">
              <h3>Predators</h3>
              <p>snakes, large cats, hawks</p>
            </div>
          </div>

          <div className="energy-card">
            <h2>Energy Connection</h2>

            <p>
              Energy enters the ecosystem through sunlight.
              Plants capture sunlight through photosynthesis
              and store it as chemical energy. When an African
              Grey Parrot eats fruits and seeds, it obtains some
              of that stored energy. Predators can then obtain
              energy by eating the parrot.
            </p>

            <p>
              Energy moves through the food chain, and less
              energy is available at each higher trophic level.
            </p>
          </div>
        </section>

        {/* Research and References */}
        <section className="references-section">
          <h2>Research & References</h2>

          <ul className="references-list">
            <li>
              <a
                href="https://parrotsinternational.org/index.php/projects/african-grey-project/"
                target="_blank"
                rel="noopener noreferrer"
              >
                African Grey Project — Parrots International
              </a>
            </li>

            <li>
              <a
                href="https://africanconservation.org/species-profile/african-grey-parrot/"
                target="_blank"
                rel="noopener noreferrer"
              >
                African Grey Parrot — African Conservation Foundation
              </a>
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}
