import Navbar from "../components/navbar";
import Image from "next/image";
import "./unit2.css";

export default function UnitTwoPage() {
  return (
    <>
      <Navbar />

      <main className="unit-content">
        <h1 className="unit-title">
         Genetic Variation, and Mutation
        </h1>

        {/* Red/Pink Feathers */}
        <section className="mutation-row">
          <Image
            src="/images/pink-feathers.jpg"
            alt="African grey parrot with red or pink feathers"
            width={250}
            height={200}
            className="mutation-image"
          />

          <div className="mutation-text">
            <h2>Red/Pink Feathers</h2>
            <p>
               Usually, the African Grey parrot produces grey feathers due to melanin pigmentation. 
               The mutation affects the bird's pigmentation, allowing red and pink feathers to grow alongside the standard grey feathers. 
               There are many reasons they can appear pink/red; not all are genetic, but the gene responsible for this discoloration has not been conclusively identified.
                Others also point out that the red/pink feathers are caused by liver disease and nutritional imbalance.
            </p>
          </div>
        </section>

        {/* Grizzles */}
        <section className="mutation-row">
          <Image
            src="/images/grizzles.jpg"
            alt="Grey parrot with grizzle feather mutation"
            width={250}
            height={200}
            className="mutation-image"
          />

          <div className="mutation-text">
            <h2>Grizzles</h2>
            <p>
              Unlike red and pink feathers, grizzles are patches of red/pink feathers that appear on the parrot and not the whole feather.
               But the inheritance pattern and molecular mechanism of the grizzle mutation have not been reliably established. 
               Just like the red and pink feathers, there is not a real explanation;
                one hypothesis scientists have is that differences in pigment may cause the melanin in the feathers, 
               and the grizzles may be caused by pigment deposition.

            </p>
          </div>
        </section>

        {/* Albino */}
        <section className="mutation-row">
          <Image
            src="/images/albino.jpg"
            alt="Albino grey parrot"
            width={250}
            height={240}
            className="mutation-image"
          />

          <div className="mutation-text">
            <h2>Albino</h2>
            <p>
              In an albino parrot, the feathers appear purely white
              instead of the grey they normally have. This mutation
              is caused by a recessive gene that blocks melanin
              production. The effects of albinism include, reuduced vison and sensitivity to light.
              If we zoom if further the enzyme tyrosinase is responsible for melanin production can be affected by genetic changes which can affect melanin production.
            </p>
          </div>
        </section>

<section className="growth-section">

  <h1>Growth & Development</h1>

  <p className="growth-subtitle">
    Understanding how African Grey Parrots develop
    from hatchlings into independent birds.
  </p>

  <div className="growth-timeline">

    {/* Stage 1: Hatching */}
    <div className="growth-card">
      <Image
        src="/images/babyparrot.png"
        alt="Young African Grey parrot hatchling"
        width={400}
        height={250}
        className="growth-image"
      />

      <span className="growth-number">1</span>
      <h2>Hatching & Early Development</h2>

      <p>
        Like most birds, African Grey Parrots begin
        their lives inside an egg. After hatching,
        they remain under the care and protection
        of their parents for approximately two to
        three months.
      </p>
    </div>

    {/* Stage 2: Parental Dependence */}
    <div className="growth-card">
      <Image
        src="/images/infantgreyparrot.png"
        alt="Young African Grey parrot"
        width={400}
        height={250}
        className="growth-image"
      />

      <span className="growth-number">2</span>
      <h2>Parental Dependence</h2>

      <p>
        During this time, young parrots rely on
        their parents for food, protection, and
        care. As they grow, they gradually learn
        to feed themselves and explore their
        surroundings.
      </p>
    </div>

    {/* Stage 3: Independence */}
    <div className="growth-card">
      <Image
        src="/images/flying-grey-parrot.png"
        alt="Young African Grey parrot developing flight skills"
        width={400}
        height={250}
        className="growth-image"
      />

      <span className="growth-number">3</span>
      <h2>Learning Independence</h2>

      <p>
        As development continues, young parrots
        develop important skills such as flying,
        coordination, eating solid foods,
        recognizing their environment, and
        becoming more independent.
      </p>
    </div>

    {/* Stage 4: Behavioral Development */}
    <div className="growth-card">
      <Image
        src="/images/mature-grey-parrot.png"
        alt="African Grey parrot displaying mature behavior"
        width={400}
        height={250}
        className="growth-image"
      />

      <span className="growth-number">4</span>
      <h2>Behavioral Development</h2>

      <p>
        As African Greys mature, their vocalizations
        and ability to mimic sounds become more
        noticeable. Their intelligence, problem-solving
        abilities, and individual personalities
        also become increasingly apparent.
      </p>
    </div>

  </div>

  {/* Maturity Stages */}
  <div className="maturity-section">

    <h2>Understanding Maturity</h2>

    <div className="maturity-container">

      <div className="maturity-card">
        <h3>Rejection Maturity</h3>

        <p>
          Some young parrots remain dependent on
          their parents for an extended period.
          This can delay the development of
          independence as they continue relying
          on their family for food, care, and
          protection.
        </p>
      </div>

      <div className="maturity-card">
        <h3>Behavioral Maturity</h3>

        <p>
          During behavioral development, African
          Grey Parrots become increasingly expressive.
          Their vocalizations, sound mimicry,
          social interactions, and cognitive
          abilities become more noticeable.
        </p>
      </div>

    </div>

  </div>

</section>

      </main>
      <section className="references-section">
  <h2 className="unit-title">Research & References</h2>

  <ul className="references-list">
    <li>
      <a
        href="https://atractivopets.com/what-are-the-different-color-mutations-in-african-grey-parrots/"
        target="_blank"
        rel="noopener noreferrer"
      >
        What Are The Different Color Mutations In African Grey Parrots? —
        AtractivoPets
      </a>
    </li>

    <li>
      <a
        href="https://www.petco.com/pet-education/bird/vet-qa/african-grey-parrot-pink-feathers?"
        target="_blank"
        rel="noopener noreferrer"
      >
        African Grey Parrot Has Pink Feathers. Is This Normal or a Problem? —
        Petco
      </a>
    </li>

    <li>
      <a
        href="https://www.bto.org/learn/about-birds/behaviour/plumage-abnormalities"
        target="_blank"
        rel="noopener noreferrer"
      >
        Plumage Abnormalities — British Trust for Ornithology (BTO)
      </a>
    </li>

    <li>
      <a
        href="https://tiktokparrot.com/stages-of-development-of-an-african-grey-parrot/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Stages of Development of an African Grey Parrot — TikTok Parrot
      </a>
    </li>
  </ul>
</section>
    </>
  );
}
