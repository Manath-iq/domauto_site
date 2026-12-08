import "@fontsource-variable/golos-text";
import "./style.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  createIcons,
  MapPin,
  Phone,
  Menu,
  ArrowUpRight,
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  Plus,
  CarFront,
  Heart,
  Search,
  ChevronRight,
  LayoutGrid,
  FlaskConical,
  Lightbulb,
  Wrench,
  Sparkles,
  Armchair,
  Bell,
  ShoppingBag,
  Store,
  Snowflake,
} from "lucide";

// Lucide's circle-gauge doubles as a restrained automotive motif.
import { CircleGauge } from "lucide";
createIcons({
  icons: {
    MapPin,
    Phone,
    Menu,
    ArrowUpRight,
    ArrowDown,
    ArrowDownRight,
    ArrowRight,
    ArrowUp,
    Plus,
    CarFront,
    Heart,
    Search,
    ChevronRight,
    LayoutGrid,
    FlaskConical,
    Lightbulb,
    Wrench,
    Sparkles,
    Armchair,
    Bell,
    ShoppingBag,
    Store,
    Snowflake,
    SteeringWheel: CircleGauge,
  },
});

const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");

function closeMenu({ restoreFocus = false } = {}) {
  mobileMenu.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Открыть меню");
  if (restoreFocus) menuToggle.focus();
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  mobileMenu.hidden = isOpen;
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Открыть меню" : "Закрыть меню",
  );
});
mobileMenu.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;
  closeMenu();
  const hash = link.getAttribute("href");
  if (hash.startsWith("#")) {
    const target = document.querySelector(hash);
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !mobileMenu.hidden)
    closeMenu({ restoreFocus: true });
});
window.matchMedia("(min-width: 761px)").addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});

// HTML contains the verified bot URL so navigation also works without JavaScript.
async function configureCatalog() {
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}site-config.json`);
    if (!response.ok) return;
    const config = await response.json();
    if (!config.telegramCatalogUrl) return;
    const url = new URL(config.telegramCatalogUrl);
    if (
      url.protocol !== "https:" ||
      url.hostname !== "t.me" ||
      url.pathname === "/"
    )
      return;
    document.querySelectorAll("[data-catalog-link]").forEach((link) => {
      link.href = url.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
    document.querySelector("[data-catalog-label]").textContent =
      "Открыть каталог в Telegram";
    document.querySelector("[data-catalog-note]").textContent =
      "Откроется в Telegram. Без установки отдельного приложения.";
  } catch {
    // Network and invalid config failures preserve the verified HTML link.
  }
}
configureCatalog();
document.querySelector("#year").textContent = new Date().getFullYear();

gsap.registerPlugin(ScrollTrigger);
const motion = gsap.matchMedia();
motion.add("(prefers-reduced-motion: no-preference)", () => {
  // One brief introductory sequence; content remains visible if JavaScript fails.
  gsap
    .timeline({ defaults: { ease: "power3.out" } })
    .from(".hero-topline", { opacity: 0, y: 8, duration: 0.4 })
    .from("h1 > span", { opacity: 0, y: 26, duration: 0.7, stagger: 0.09 }, 0.1)
    .from(".hero-intro", { opacity: 0, y: 14, duration: 0.6 }, 0.28)
    .from(".hero-photo", { opacity: 0, y: 22, duration: 0.8 }, 0.35);

  gsap.utils.toArray("[data-reveal]").forEach((element) => {
    gsap.from(element, {
      opacity: 0,
      y: 22,
      duration: 0.65,
      ease: "power3.out",
      scrollTrigger: { trigger: element, start: "top 94%", once: true },
    });
  });

  // The phone gently straightens as the catalog enters, without pinning the page.
  gsap.fromTo(
    ".phone",
    { rotation: 9, y: 30 },
    {
      rotation: -3,
      y: -15,
      ease: "none",
      scrollTrigger: {
        trigger: ".phone-stage",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    },
  );
  document.fonts.ready.then(() => ScrollTrigger.refresh());
});
