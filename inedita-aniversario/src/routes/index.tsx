import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Sparkles,
  Clock3,
  Wine,
  Music2,
  CakeSlice,
  BookOpen,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookIllustration } from "@/components/book-illustration";
import { metadata } from "@/components/anniversary-shell";
import { PROMOTIONS, PROMOTION_TERMS } from "@/lib/promotions";
export const Route = createFileRoute("/")({
  head: () =>
    metadata(
      "Un aniversario entre libros",
      "El sábado 13 de noviembre de 2027 celebramos Inédita librería. Descuentos, brindis, pastel y música. Confirma tu asistencia por franja.",
    ),
  component: Index,
});
function Index() {
  return (
    <main>
      <section className="home-hero">
        <span className="eyebrow celebration-label">
          <Sparkles /> UN ANIVERSARIO ENTRE LIBROS
        </span>
        <div className="hero-layout">
          <div className="hero-copy">
            <h1>
              Inédita está
              <br />
              de <em>celebración.</em>
            </h1>
            <p>
              Otra vuelta al sol, cientos de historias y una comunidad que sigue creciendo.
              Celebremos lo que más nos une: los libros.
            </p>
            <div className="hero-date">
              <div className="date-tile">
                <small>NOV</small>
                <strong>13</strong>
              </div>
              <div>
                <p>Sábado 13 de noviembre de 2027</p>
                <span>16:00 a 20:00 h · Ciudad de México</span>
              </div>
            </div>
            <div className="hero-actions">
              <Button asChild>
                <Link to="/confirmacion">
                  Confirmar asistencia <ArrowRight />
                </Link>
              </Button>
              <small>Entrada libre · Cupo limitado</small>
            </div>
          </div>
          <div className="hero-art">
            <div className="anniversary-stamp">
              <small>LECTURAS &</small>
              <strong>encuentros</strong>
              <small>DESDE EL CORAZÓN</small>
            </div>
            <BookIllustration />
            <p className="art-caption">Un nuevo capítulo merece un buen festejo.</p>
          </div>
        </div>
      </section>
      <div className="story-strip">
        <span>Libros que acompañan</span>
        <Sparkles />
        <span>Historias que conectan</span>
        <Sparkles />
        <span>Una tarde para celebrar</span>
      </div>
      <section className="content-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EL PROGRAMA</span>
            <h2>Dos momentos, un mismo festejo.</h2>
          </div>
          <p>
            Elige la franja que mejor te quede.
            <br />
            Nosotros ponemos los libros y la celebración.
          </p>
        </div>
        <div className="program-grid">
          <article className="library-card">
            <div className="card-topline">
              <span>FICHA 01 · PRIMERA FRANJA</span>
              <Wine />
            </div>
            <h3>Libros y brindis</h3>
            <div className="time">
              <Clock3 />
              16:00 — 18:00 h
            </div>
            <p>
              Encuentra tu próxima lectura entre descuentos especiales y bebidas de cortesía. Una
              tarde para hojear sin prisa y conversar entre estantes.
            </p>
            <div className="program-card-foot">
              <BookOpen /> Descuentos en libros <span>·</span>
              <Wine /> Bebidas de cortesía
            </div>
          </article>
          <article className="library-card">
            <div className="card-topline">
              <span>FICHA 02 · SEGUNDA FRANJA</span>
              <CakeSlice />
            </div>
            <h3>Pastel y nuevas historias</h3>
            <div className="time">
              <Clock3 />
              18:00 — 20:00 h
            </div>
            <p>
              A las 18:00 partimos el pastel y brindamos por las historias que vienen. Quédate a
              disfrutar de la música y de un encuentro con otros lectores.
            </p>
            <div className="program-card-foot">
              <CakeSlice /> Pastel a las 18:00 <span>·</span>
              <Music2 /> Música y compañía
            </div>
          </article>
        </div>
      </section>
      <section className="promotions-section">
        <div className="content-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">REGALOS PARA TU ESTANTERÍA</span>
              <h2>Más libros, más motivos.</h2>
            </div>
            <p>
              Promociones de aniversario para seguir
              <br />
              llenando tu vida de buenas lecturas.
            </p>
          </div>
          <div className="promotions-grid">
            {PROMOTIONS.map(({ name, discount, Icon }) => (
              <div className="promo-item" key={name}>
                <Icon />
                <strong>
                  {discount}
                  <span>%</span>
                </strong>
                <p>{name}</p>
              </div>
            ))}
          </div>
          <p className="promo-note">{PROMOTION_TERMS}</p>
        </div>
      </section>
      <section className="closing-section">
        <Heart />
        <h2>Tu lugar en esta historia.</h2>
        <p>Ven por un libro. Quédate por la compañía.</p>
        <Button asChild>
          <Link to="/confirmacion">
            Confirmar asistencia <ArrowRight />
          </Link>
        </Button>
      </section>
    </main>
  );
}

