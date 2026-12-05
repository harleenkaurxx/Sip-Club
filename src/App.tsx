import { type CSSProperties, type KeyboardEvent, type MouseEvent, useEffect, useState } from "react";

interface FlavourItem {
  id: string;
  number: string;
  label: string;
  image: string;
  alt: string;
  ingredients: [string, string];
  ingredientAlts: [string, string];
  color: string;
  ink: string;
  accent: string;
  dotColor: string;
  title: string[];
  description: string;
  builderPreset: [string, string, string, string];
}

interface DrinkCard {
  id: string;
  name: string;
  number: string;
  image: string;
  color: string;
  detail: string;
  builderPreset: [string, string, string, string];
}

interface BagItem {
  id: string;
  name: string;
  summary: string;
  image: string;
  color: string;
  price: number;
  qty: number;
}

const drinks: DrinkCard[] = [
  {
    id: "strawberry",
    name: "Strawberry\nLemonade",
    number: "01",
    image: "/assets/strawberry.jpg",
    color: "#F32D68",
    detail: "Sharp lemon, crushed berries, fresh mint",
    builderPreset: ["Fruit Tea", "Coconut", "Classic", "Strawberry"],
  },
  {
    id: "matcha",
    name: "Matcha\nLatte",
    number: "02",
    image: "/assets/matcha.png",
    color: "#C8EF75",
    detail: "Ceremonial matcha, cloud-soft milk",
    builderPreset: ["Matcha", "Oat", "Classic", "Cream"],
  },
  {
    id: "coffee",
    name: "Iced Caramel\nCoffee",
    number: "03",
    image: "/assets/caramel.png",
    color: "#FFB45E",
    detail: "Cold brew, silky cream, sea-salt caramel",
    builderPreset: ["Coffee", "Whole", "Classic", "Cream"],
  },
  {
    id: "boba",
    name: "Strawberry\nBoba",
    number: "04",
    image: "/assets/boba.png",
    color: "#9D8BFF",
    detail: "Real strawberry, creamy milk, chewy pearls",
    builderPreset: ["Fruit Tea", "Oat", "Classic", "Boba"],
  },
];

const heroFlavours: FlavourItem[] = [
  {
    id: "strawberry",
    number: "01",
    label: "Strawberry",
    image: "/assets/strawberry.jpg",
    alt: "Strawberry lemonade with ice, fresh lemon slices and mint",
    ingredients: ["/assets/ing-strawberry.jpg", "/assets/ing-lemon.jpg"],
    ingredientAlts: ["Fresh mint and crushed berries", "Sparkling yellow lemon slice"],
    color: "#F32D68",
    ink: "#FFF1D6",
    accent: "#FFB45E",
    dotColor: "#C8EF75",
    title: ["Sip Into", "Something", "Happy."],
    description: "Sweet, tangy and made for sunny moods.",
    builderPreset: ["Fruit Tea", "Coconut", "Classic", "Strawberry"],
  },
  {
    id: "matcha",
    number: "02",
    label: "Matcha",
    image: "/assets/matcha.png",
    alt: "Iced matcha latte with ceremonial green tea swirl",
    ingredients: ["/assets/ing-matcha-powder.jpg", "/assets/ing-tea-leaves.jpg"],
    ingredientAlts: ["Ceremonial green matcha powder", "Fresh green tea leaves"],
    color: "#C8EF75",
    ink: "#8F183F",
    accent: "#9D8BFF",
    dotColor: "#F32D68",
    title: ["A Little", "Matcha", "Magic."],
    description: "Smooth, creamy and naturally uplifting.",
    builderPreset: ["Matcha", "Oat", "Classic", "Cream"],
  },
  {
    id: "coffee",
    number: "03",
    label: "Coffee",
    image: "/assets/caramel.png",
    alt: "Iced caramel coffee swirled with milk and caramel drizzle",
    ingredients: ["/assets/ing-coffee-beans.jpg", "/assets/ing-caramel.jpg"],
    ingredientAlts: ["Dark roasted coffee beans", "Golden liquid caramel drizzle"],
    color: "#FFB45E",
    ink: "#8F183F",
    accent: "#F32D68",
    dotColor: "#8F183F",
    title: ["But First,", "Coffee."],
    description: "Bold, chilled and always a good idea.",
    builderPreset: ["Coffee", "Whole", "Classic", "Cream"],
  },
  {
    id: "boba",
    number: "04",
    label: "Boba",
    image: "/assets/boba.png",
    alt: "Strawberry boba milk tea with fresh strawberries and tapioca pearls",
    ingredients: ["/assets/ing-tapioca.jpg", "/assets/ing-boba-strawberry.jpg"],
    ingredientAlts: ["Glossy dark tapioca pearls", "Fresh sliced strawberries"],
    color: "#FFE69A",
    ink: "#8F183F",
    accent: "#9D8BFF",
    dotColor: "#F32D68",
    title: ["Chew The", "Good Mood."],
    description: "Creamy, playful and full of little surprises.",
    builderPreset: ["Fruit Tea", "Oat", "Classic", "Boba"],
  },
];

const customOptions = [
  { label: "Choose your base", options: ["Matcha", "Coffee", "Fruit Tea"] },
  { label: "Pick your milk", options: ["Oat", "Whole", "Coconut"] },
  { label: "How sweet?", options: ["Light", "Classic", "Extra"] },
  { label: "Top it off", options: ["Boba", "Cream", "Strawberry"] },
];

function Arrow() {
  return (
    <span className="cta-arrow" aria-hidden="true">
      ↗
    </span>
  );
}

function handleMagneticMove(event: MouseEvent<HTMLElement>, strength = 6) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const offsetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2 * strength;
  const offsetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2 * strength;
  target.style.setProperty("--mx", `${offsetX.toFixed(2)}px`);
  target.style.setProperty("--my", `${offsetY.toFixed(2)}px`);
}

function handleMagneticLeave(event: MouseEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--mx", "0px");
  event.currentTarget.style.setProperty("--my", "0px");
}

function getPreviewVisual(selections: string[]) {
  const [base, , , topping] = selections;
  if (base === "Coffee") {
    return {
      image: "/assets/caramel.png",
      bg: "#FFB45E",
      title: "Custom Caramel Coffee",
    };
  }
  if (base === "Fruit Tea" && topping === "Strawberry") {
    return {
      image: "/assets/strawberry.jpg",
      bg: "#F32D68",
      title: "Custom Strawberry Sip",
    };
  }
  if (base === "Fruit Tea") {
    return {
      image: "/assets/boba.png",
      bg: "#9D8BFF",
      title: "Custom Strawberry Boba",
    };
  }
  return {
    image: "/assets/matcha.png",
    bg: "#C8EF75",
    title: "Custom Matcha Latte",
  };
}

function getBuildPrice(selections: string[]) {
  const [, milk, sweet, topping] = selections;
  let price = 7.0;
  if (milk === "Oat" || milk === "Coconut") price += 0.25;
  if (sweet === "Extra") price += 0.25;
  if (topping === "Boba" || topping === "Strawberry") price += 0.25;
  return price;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFlavour, setActiveFlavour] = useState(0);
  const [selections, setSelections] = useState<string[]>(["Matcha", "Oat", "Classic", "Boba"]);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const heroFlavour = heroFlavours[activeFlavour];
  const buildVisual = getPreviewVisual(selections);
  const buildPrice = getBuildPrice(selections);
  const totalItems = bag.reduce((sum, item) => sum + item.qty, 0);
  const bagSubtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        }),
      { threshold: 0.12 },
    );
    const elements = document.querySelectorAll(".reveal");
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let rafId = 0;

    const updateScrollProducts = () => {
      rafId = 0;
      const vh = window.innerHeight || 1;
      const targets = document.querySelectorAll<HTMLElement>("[data-scroll-product]");
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        const clamped = Math.max(-1, Math.min(1, centerOffset));
        const proximity = 1 - Math.min(1, Math.abs(clamped));
        el.style.setProperty("--scroll-shift", clamped.toFixed(3));
        el.style.setProperty("--scroll-scale", proximity.toFixed(3));
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollProducts);
      }
    };

    updateScrollProducts();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!justAdded) return;
    const timer = window.setTimeout(() => setJustAdded(false), 1600);
    return () => window.clearTimeout(timer);
  }, [justAdded]);

  const pickOption = (groupIndex: number, option: string) => {
    setSelections((current) => current.map((item, index) => (index === groupIndex ? option : item)));
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveFlavour((index + 1) % heroFlavours.length);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveFlavour((index - 1 + heroFlavours.length) % heroFlavours.length);
    }
  };

  const handleCustomizeDrink = (preset: [string, string, string, string]) => {
    setSelections([...preset]);
    document.getElementById("build")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleAddCustomDrink = () => {
    const summary = selections.join(" + ");
    const id = `${buildVisual.title}-${summary}`;
    setBag((current) => {
      const existing = current.find((item) => item.id === id);
      if (existing) {
        return current.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [
        ...current,
        {
          id,
          name: buildVisual.title,
          summary,
          image: buildVisual.image,
          color: buildVisual.bg,
          price: buildPrice,
          qty: 1,
        },
      ];
    });
    setOrderPlaced(false);
    setJustAdded(true);
  };

  const updateBagQty = (id: string, delta: number) => {
    setBag((current) =>
      current
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    );
  };

  const handleCheckout = () => {
    setOrderPlaced(true);
    setBag([]);
  };

  return (
    <main className="overflow-hidden bg-[#FFF1D6] text-[#8F183F]">
      <section
        id="home"
        className="hero relative min-h-dvh"
        style={
          {
            backgroundColor: heroFlavour.color,
            color: heroFlavour.ink,
            "--hero-accent": heroFlavour.accent,
          } as CSSProperties
        }
      >
        <header className="relative z-30 flex items-center justify-between px-5 py-5 md:px-10 lg:px-14">
          <a
            className="logo text-3xl font-extrabold tracking-[-0.12em]"
            href="#home"
            aria-label="Sip Club home"
          >
            SIP<span style={{ color: heroFlavour.dotColor }}>•</span>CLUB
          </a>

          <nav className="hidden items-center gap-9 text-sm font-bold uppercase tracking-[0.08em] md:flex">
            <a href="#home">Home</a>
            <a href="#drinks">The Drinks</a>
            <a href="#story">Our Story</a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            {totalItems > 0 && (
              <button
                type="button"
                onClick={() => setBagOpen(true)}
                className="cursor-pointer rounded-full bg-[#FFF1D6] px-5 py-3 text-sm font-extrabold uppercase text-[#8F183F] shadow-sm transition-transform hover:-translate-y-0.5"
              >
                Bag ({totalItems})
              </button>
            )}
            <a
              href="#build"
              onMouseMove={(e) => handleMagneticMove(e, 5)}
              onMouseLeave={handleMagneticLeave}
              className="magnetic-cta rounded-full bg-[#C8EF75] px-6 py-3 text-sm font-extrabold uppercase text-[#8F183F] hover:shadow-md"
            >
              Let&apos;s Sip <Arrow />
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            {totalItems > 0 && (
              <button
                type="button"
                onClick={() => setBagOpen(true)}
                className="cursor-pointer rounded-full bg-[#FFF1D6] px-4 py-2 text-xs font-extrabold uppercase text-[#8F183F]"
              >
                Bag ({totalItems})
              </button>
            )}
            <button
              type="button"
              className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-current text-xl"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              {menuOpen ? "×" : "≡"}
            </button>
          </div>

          {menuOpen && (
            <nav className="absolute left-4 right-4 top-20 flex flex-col gap-4 rounded-3xl bg-[#FFF1D6] p-6 text-xl font-extrabold uppercase text-[#8F183F] shadow-xl md:hidden">
              <a href="#home" onClick={() => setMenuOpen(false)}>
                Home
              </a>
              <a href="#drinks" onClick={() => setMenuOpen(false)}>
                The Drinks
              </a>
              <a href="#story" onClick={() => setMenuOpen(false)}>
                Our Story
              </a>
              <a href="#build" onClick={() => setMenuOpen(false)}>
                Let&apos;s Sip
              </a>
            </nav>
          )}
        </header>

        <div className="hero-layout relative z-10 grid min-h-[calc(100dvh-92px)] grid-cols-1 gap-7 px-5 pb-10 md:px-10 lg:grid-cols-[1.08fr_0.92fr] lg:px-14">
          <div className="hero-copy relative z-10 pt-4 lg:pt-0">
            <p className="mb-5 flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.22em]">
              <span className="h-px w-10 bg-current" /> Pick your mood. We&apos;ll bring the flavour.
            </p>
            <h1
              key={`title-${heroFlavour.id}`}
              className="hero-title max-w-5xl text-[15.5vw] font-extrabold uppercase leading-[0.78] tracking-[-0.075em] sm:text-[12.5vw] lg:text-[7.2vw]"
            >
              {heroFlavour.title.map((line) => (
                <span className="hero-title-mask" key={`${heroFlavour.id}-${line}`}>
                  <span className="hero-title-line">{line}</span>
                </span>
              ))}
            </h1>
            <p
              key={`description-${heroFlavour.id}`}
              className="hero-description mt-6 max-w-md text-base font-semibold leading-relaxed md:text-lg"
            >
              {heroFlavour.description}
            </p>
            <div
              className="hero-selectors mt-7 flex w-full max-w-[680px]"
              role="tablist"
              aria-label="Choose a hero flavour"
            >
              {heroFlavours.map((flavour, index) => (
                <button
                  key={flavour.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFlavour === index}
                  aria-controls="hero-drink-panel"
                  onClick={() => setActiveFlavour(index)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`hero-selector ${activeFlavour === index ? "is-active" : ""}`}
                >
                  <span>{flavour.number}</span>
                  <span>{flavour.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div
            id="hero-drink-panel"
            role="tabpanel"
            aria-label={`${heroFlavour.label} showcase`}
            className="hero-visual relative mx-auto h-[50vh] w-full max-w-[560px] lg:h-[76vh]"
          >
            <div className="hero-drink-entrance">
              <div className="hero-photo-float relative h-full w-full">
                {heroFlavours.map((flavour, index) => (
                  <img
                    key={flavour.id}
                    src={flavour.image}
                    alt={activeFlavour === index ? flavour.alt : ""}
                    aria-hidden={activeFlavour !== index}
                    className={`hero-drink-image ${activeFlavour === index ? "is-active" : ""}`}
                  />
                ))}

                <span className="hero-ingredient hero-ingredient-one" aria-hidden="true">
                  {heroFlavours.map((flavour, index) => (
                    <img
                      key={`${flavour.id}-ing-1`}
                      src={flavour.ingredients[0]}
                      alt=""
                      className={`hero-ingredient-img ${activeFlavour === index ? "is-active" : ""}`}
                    />
                  ))}
                </span>

                <span className="hero-ingredient hero-ingredient-two" aria-hidden="true">
                  {heroFlavours.map((flavour, index) => (
                    <img
                      key={`${flavour.id}-ing-2`}
                      src={flavour.ingredients[1]}
                      alt=""
                      className={`hero-ingredient-img ${activeFlavour === index ? "is-active" : ""}`}
                    />
                  ))}
                </span>
              </div>
            </div>
          </div>

          <div className="hero-cta-row flex items-center gap-6">
            <a
              className="round-cta flex size-24 shrink-0 items-center justify-center rounded-full bg-[#FFF1D6] text-center text-xs font-extrabold uppercase leading-tight text-[#8F183F] sm:size-28 sm:text-sm"
              href="#drinks"
              onMouseMove={(e) => handleMagneticMove(e, 7)}
              onMouseLeave={handleMagneticLeave}
            >
              <span>
                Taste
                <br />
                the joy <Arrow />
              </span>
            </a>
            <p className="hidden max-w-xs text-sm font-semibold leading-relaxed sm:block">
              Four moods. Four bold flavours. One very happy decision.
            </p>
          </div>
        </div>
      </section>

      <section id="drinks" className="px-5 py-24 md:px-10 md:py-36 lg:px-14">
        <div className="reveal mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">The drinks / 01—04</p>
            <h2 className="section-title mt-4 max-w-4xl">Meet your new favourite.</h2>
          </div>
          <p className="max-w-sm text-base font-semibold leading-relaxed">
            Made fresh, shaken loud, and designed to turn the most ordinary afternoon into something
            worth sipping.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {drinks.map((drink, index) => (
            <article
              key={drink.id}
              onClick={() => handleCustomizeDrink(drink.builderPreset)}
              className={`product-card reveal group relative min-h-[640px] overflow-hidden rounded-[2.25rem] p-6 md:p-9 ${
                index % 2 ? "md:translate-y-16" : ""
              }`}
              style={{
                backgroundColor: drink.color,
                transitionDelay: `${(index % 2) * 110}ms`,
              }}
            >
              <div className="relative z-10 flex items-start justify-between">
                <h3 className="whitespace-pre-line text-4xl font-extrabold uppercase leading-[0.86] tracking-[-0.06em] md:text-6xl">
                  {drink.name}
                </h3>
                <span className="rounded-full border border-current px-4 py-2 text-xs font-extrabold">
                  {drink.number}
                </span>
              </div>
              <img
                src={drink.image}
                alt={drink.name.replace("\n", " ")}
                data-scroll-product
                className="product-card-photo absolute inset-x-0 bottom-0 h-[76%] w-full object-cover object-center"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCustomizeDrink(drink.builderPreset);
                }}
                className="cta-pill absolute bottom-5 left-5 right-5 z-10 flex cursor-pointer items-center justify-between rounded-full bg-[#FFF1D6]/95 px-5 py-4 text-left text-sm font-extrabold text-[#8F183F] backdrop-blur transition-transform group-hover:-translate-y-1 md:left-8 md:right-8"
              >
                <span>{drink.detail}</span>
                <Arrow />
              </button>
            </article>
          ))}
        </div>
      </section>

      <section
        id="story"
        className="relative min-h-dvh overflow-hidden bg-[#C8EF75] px-5 py-24 md:px-10 md:py-32 lg:px-14"
      >
        <div className="reveal relative z-10">
          <p className="eyebrow">Flavour worlds / Matcha state of mind</p>
          <h2 className="flavour-title mt-5 max-w-6xl text-[17vw] font-extrabold uppercase leading-[0.78] tracking-[-0.08em] text-[#8F183F] md:text-[11vw]">
            Green
            <br />
            means
            <br />
            <span className="text-[#F32D68]">go.</span>
          </h2>
        </div>
        <div className="relative z-20 mt-10 ml-auto max-w-sm md:mr-[5vw] md:mt-0">
          <p className="text-xl font-bold leading-relaxed">
            Earthy, creamy, electric. Our matcha brings calm energy with a bright, modern twist.
          </p>
          <a
            href="#build"
            className="cta-pill mt-6 inline-flex items-center gap-3 border-b-2 border-current pb-2 text-sm font-extrabold uppercase tracking-widest"
          >
            Make it yours <Arrow />
          </a>
        </div>
        <img
          src="/assets/matcha.png"
          alt="Iced matcha latte"
          data-scroll-product
          className="float-image scroll-float-photo relative z-10 mx-auto mt-10 h-[52vh] w-[min(86vw,580px)] rotate-[4deg] rounded-t-[15rem] object-cover shadow-[0_30px_80px_rgba(52,89,0,0.28)] md:absolute md:bottom-[-8%] md:left-[42%] md:mt-0 md:h-[82vh] md:rotate-[5deg]"
        />
        <div className="pointer-events-none absolute -right-24 top-28 size-72 rounded-full border-[54px] border-[#9D8BFF] opacity-90" />
        <p className="relative z-20 mt-10 text-[10px] font-extrabold uppercase tracking-[0.3em] md:absolute md:bottom-5 md:left-10 md:mt-0">
          Ceremonial grade / blended daily / no shortcuts
        </p>
      </section>

      <section
        id="build"
        className="bg-[#9D8BFF] px-5 py-24 text-[#8F183F] md:px-10 md:py-32 lg:px-14"
      >
        <div className="reveal grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="eyebrow">Build your drink / Make it personal</p>
            <h2 className="section-title mt-4">Your sip. Your rules.</h2>
            <div
              className="relative mt-10 overflow-hidden rounded-[2.5rem] transition-colors duration-500"
              style={{ backgroundColor: buildVisual.bg }}
            >
              <img
                key={buildVisual.image}
                src={buildVisual.image}
                alt={buildVisual.title}
                className="aspect-[4/5] h-full w-full object-cover transition-all duration-500"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-3xl bg-[#FFF1D6] p-5 shadow-lg">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em]">
                  Your current creation
                </p>
                <p className="mt-2 text-lg font-extrabold">{selections.join(" + ")}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            {customOptions.map((group, groupIndex) => (
              <div key={group.label} className="border-t border-[#8F183F]/35 py-7 last:border-b">
                <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em]">
                  0{groupIndex + 1} / {group.label}
                </p>
                <div className="flex flex-wrap gap-3">
                  {group.options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => pickOption(groupIndex, option)}
                      className={`cursor-pointer rounded-full border-2 border-[#8F183F] px-5 py-3 text-sm font-extrabold transition-all ${
                        selections[groupIndex] === option
                          ? "bg-[#8F183F] text-[#FFF1D6]"
                          : "hover:-translate-y-1 hover:bg-[#FFF1D6]"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleAddCustomDrink}
                className="cta-pill flex flex-1 cursor-pointer items-center justify-between rounded-full bg-[#F32D68] px-7 py-5 text-lg font-extrabold uppercase text-[#FFF1D6] transition-transform hover:-translate-y-1"
              >
                <span>{justAdded ? "Added to your day ✓" : "Add to my day"}</span>
                <span>
                  ${buildPrice.toFixed(2)} <Arrow />
                </span>
              </button>
              {totalItems > 0 && (
                <button
                  type="button"
                  onClick={() => setBagOpen(true)}
                  className="cursor-pointer rounded-full bg-[#FFF1D6] px-7 py-5 text-sm font-extrabold uppercase text-[#8F183F] transition-transform hover:-translate-y-1"
                >
                  View Bag ({totalItems})
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="ending relative flex min-h-dvh flex-col justify-between overflow-hidden bg-[#8F183F] px-5 pb-6 pt-24 text-[#FFF1D6] md:px-10 md:pt-32 lg:px-14">
        <div className="reveal relative z-10">
          <p className="eyebrow text-[#FFB45E]">A small reminder</p>
          <h2 className="ending-title mt-5 max-w-[1300px] text-[18vw] font-extrabold uppercase leading-[0.76] tracking-[-0.08em] md:text-[12.2vw]">
            Life is too short for <span className="text-[#FFB45E]">boring drinks.</span>
          </h2>
        </div>
        <div className="pointer-events-none absolute -bottom-20 right-[7%] size-[36vw] min-h-80 min-w-80 rounded-full bg-[#F32D68]" />
        <div className="pointer-events-none absolute bottom-[12%] right-[12%] size-[18vw] min-h-40 min-w-40 rounded-full bg-[#C8EF75]" />
        <footer className="relative z-10 mt-24 grid gap-8 border-t border-[#FFF1D6]/35 pt-6 text-sm font-bold uppercase tracking-wider md:grid-cols-3 md:items-end">
          <a className="logo text-3xl font-extrabold tracking-[-0.12em]" href="#home">
            SIP<span className="text-[#C8EF75]">•</span>CLUB
          </a>
          <div className="flex flex-wrap gap-x-6 gap-y-3 md:justify-center">
            <a href="#drinks">Drinks</a>
            <a href="#story">Story</a>
            <a href="#build">Build yours</a>
          </div>
          <div className="flex gap-6 md:justify-end">
            <a href="#home">Instagram</a>
            <a href="#home">TikTok</a>
          </div>
        </footer>
      </section>

      {bagOpen && (
        <div
          className="drawer-backdrop fixed inset-0 z-50 flex justify-end bg-[#8F183F]/50 backdrop-blur-xs"
          onClick={() => setBagOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Your Sip Club bag"
        >
          <div
            className="drawer-panel flex h-full w-full max-w-md flex-col justify-between bg-[#FFF1D6] p-6 text-[#8F183F] shadow-2xl md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#8F183F]/20 pb-4">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em]">
                  Your Sip Bag ({totalItems})
                </p>
                <button
                  type="button"
                  onClick={() => setBagOpen(false)}
                  aria-label="Close bag"
                  className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#8F183F]/30 text-xl font-bold"
                >
                  ×
                </button>
              </div>

              {orderPlaced ? (
                <div className="mt-10 rounded-3xl bg-[#C8EF75] p-6">
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em]">
                    Shaking now
                  </p>
                  <h3 className="mt-2 text-3xl font-extrabold uppercase leading-none tracking-[-0.05em]">
                    Your happy sip is on the way.
                  </h3>
                  <p className="mt-3 text-sm font-semibold">
                    Thanks for stopping by SIP•CLUB. Freshly blended and chilled to order.
                  </p>
                </div>
              ) : bag.length === 0 ? (
                <p className="mt-10 text-base font-semibold">
                  Your bag is empty. Build a custom drink to add some mood to your day.
                </p>
              ) : (
                <ul className="mt-6 flex max-h-[60vh] flex-col gap-4 overflow-y-auto pr-1">
                  {bag.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-4 rounded-3xl bg-white/60 p-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="size-20 shrink-0 rounded-2xl object-cover"
                        style={{ backgroundColor: item.color }}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-extrabold uppercase">{item.name}</p>
                        <p className="mt-0.5 text-xs font-semibold opacity-80">{item.summary}</p>
                        <p className="mt-2 text-sm font-extrabold">
                          ${(item.price * item.qty).toFixed(2)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateBagQty(item.id, -1)}
                          aria-label={`Remove one ${item.name}`}
                          className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#8F183F]/40 font-extrabold"
                        >
                          −
                        </button>
                        <span className="w-4 text-center text-sm font-extrabold">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateBagQty(item.id, 1)}
                          aria-label={`Add one ${item.name}`}
                          className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#8F183F]/40 font-extrabold"
                        >
                          +
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {bag.length > 0 && (
              <div className="border-t border-[#8F183F]/20 pt-5">
                <div className="mb-4 flex items-center justify-between text-base font-extrabold uppercase">
                  <span>Subtotal</span>
                  <span>${bagSubtotal.toFixed(2)}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="flex w-full cursor-pointer items-center justify-between rounded-full bg-[#F32D68] px-6 py-4 text-sm font-extrabold uppercase text-[#FFF1D6] transition-transform hover:-translate-y-0.5"
                >
                  <span>Place Sip Order</span>
                  <Arrow />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
