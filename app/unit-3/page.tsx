import Navbar from "../components/navbar";
import Image from "next/image";
import "./unit3.css";

export default function UnitThreePage() {
  return (
    <>
      <Navbar />

      <main className="unit-content">

        {/* Page Title */}
        <h1 className="unit-title">
          Traits, Inheritance & Biomes
        </h1>




        <section className="traits-section">

          <h2 className="unit3-heading">
            Behavioral Traits
          </h2>

          <div className="traits-grid">


            <div className="traits-card">

              <video
              className="social-vid"
              muted
              loop
              autoPlay
              >
                <source
                src="/videos/parrots-social.mp4"
                type= "video/mp4"
                ></source>
                your brower doesn't support the video

              </video>

              <span className="traits-number">01</span>

              <h3>Social Behavior & Intelligence</h3>

              <p>
               African Grey parrots are among the most intelligent creatures we know.
                Intelligence is a trait often associated with parrots.
                Recent studies show they can perform cognitive tasks beyond those of a 5-year-old human child.

              </p>

              <p>
               Additionally, they are very sociable and communicative. If they don’t receive the proper amount of social 
                interaction with pet owners or in the wild, they may actually suffer detrimental health issues, which can include eroded DNA.
              </p>

              <p>
               With them being social creatures, it means when they find a mate, they keep them for life
              </p>

            </div>


            {/* Vocal Mimicry */}

            <div className="traits-card">

              <Image
                src="/images/syrinx.jpg"
                alt="African Grey parrot vocalizing"
                width={50}
                height={50}
                className="traits-image"
              />

              <span className="traits-number">02</span>

              <h3>Vocal Mimicry</h3>

              <p>
               One of the most iconic traits for the parrot is its ability to mimic sounds, 
               including human speech. It’s able to do this due to a unique organ called the syrinx,
                located where the trachea turns into the bronchi.
              </p>

              <p>
               The syrinx allows for vocal flexibility and precision,
                as it contains a membrane and multiple muscles it can control independently,
                 enabling the parrot to produce two distinct sounds simultaneously.
              </p>

              <p>
               Along with its muscular tongue, specialized beak, and its intelligence,
                African Greys can reproduce a wide
                variety of sounds they hear in
                their environment.
              </p>

            </div>


            {/* Traits for Survival */}

            <div className="traits-card">

              <Image
                src="/images/parrots-in-forest.jpg"
                alt="African Grey parrot in its natural habitat"
                width={400}
                height={250}
                className="traits-image"
              />

              <span className="traits-number">03</span>

              <h3>Traits for Survival</h3>

              <p>
                With the ability to mimic sounds,
                they can mimic predators like eagles to keep rodents and other pests out of their territory.
                They can even mimic the environment, like rain patterns in a rainforest, to blend in. And finally, 
                they can use their vocal skills to warn the flock of danger by using a warning call.

              </p>

            </div>

          </div>

        </section>


    

        <section className="inheritance-section">

          <h2 className="unit3-heading">
            Inherited vs. Learned Traits
          </h2>

          <p className="inheritance-subtitle">
            Not every characteristic of an African Grey
            Parrot develops in the same way. Some traits
            are influenced by genetics, while others
            develop through experience and interaction
            with the environment.
          </p>

          <div className="inheritance-grid">

            <div className="inheritance-card">

              <h3>Inherited Traits</h3>

              <Image
                src="/images/physical.jpg"
                alt="African Grey parrot displaying its natural physical characteristics"
                width={100}
                height={100}
                className="inheritance-image"
              />

              <p>
                Inherited traits are characteristics
                passed from parents to offspring through
                genetic information.

                Examples include physical characteristics
                such as feather pigmentation and other
                features influenced by inherited genes.
              </p>

            </div>


            <div className="inheritance-card">

              <h3>Traits for survival</h3>

              <Image
                src="/images/talking.jpg"
                alt="African Grey parrot interacting with a person"
                width={400}
                height={250}
                className="inheritance-image"
              />

              <p>
                With the ability to mimic sounds, they can mimic predators like eagles to keep rodents and other pests out of their territory.
                 They can even mimic the environment, like rain patterns in a rainforest, to blend in. 
                 Finally, they can use their vocal skills to warn the flock of danger with a warning call.
              </p>

            </div>

          </div>

        </section>


        <section className="biome-section">

          <h2 className="unit3-heading">
            Natural Biome & Habitat
          </h2>

          <div className="biome-row">

            <video
            className="rainforest"
            loop
            muted
            autoPlay
            >
                <source
                src="/videos/rainforest.mp4"
                type="video/mp4"
                >
                
                </source>
            </video>

            <div className="biome-text">

              <h3>Where Do African Grey Parrots Live?</h3>

              <p>
                The parrots are native to many African countries, including Ghana, Ivory Coast, Guinea, and more. 
                They often favor dense forests such as rainforest and montane forest. and savannah forest. 
                These areas are where the parrot can get the most out of its diet, an area with strong vegetation. 
                If we were to put the parrot in a biome like a desert or a tundra, it wouldn’t survive because of the lack of resources 


              </p>

              <p>
                Their survival depends on access to
                suitable food, water, shelter, and
                appropriate nesting locations.
              </p>

            </div>

          </div>

        </section>


        <section className="references-section">

          <h2>Sources</h2>


          <ul>

            <li>
              <a
                href="https://news.harvard.edu/gazette/story/2019/02/harvard-study-shows-parrots-can-pass-classic-test-of-intelligence/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Harvard Gazette - Parrots and Intelligence
              </a>
            </li>

            <li>
              <a
                href="https://www.psychologytoday.com/us/blog/animal-emotions/201406/captive-grey-parrots-suffer-social-isolation-loneliness"
                target="_blank"
                rel="noopener noreferrer"
              >
                Psychology Today - Social Isolation in Grey Parrots
              </a>
            </li>

            <li>
              <a
                href="https://www.nationalgeographic.com/animals/birds/facts/african-gray-parrot"
                target="_blank"
                rel="noopener noreferrer"
              >
                National Geographic - African Grey Parrots
              </a>
            </li>

            <li>
              <a
                href="https://www.animalsaroundtheglobe.com/why-parrots-are-the-masters-of-mimicry-7-336455/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Animals Around The Globe - Vocal Mimicry
              </a>
            </li>

            <li>
              <a
                href="https://animalko.com/ways-the-african-grey-parrot-uses-mimicry-for-survival/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Animalko - Mimicry and Survival
              </a>
            </li>

          </ul>

        </section>

      </main>
    </>
  );
}
