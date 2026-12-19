import Link from "next/link";

export default function NotFound() {
  return (
    <section>
      <h1>404 – Nie znaleziono strony</h1>
      <p>Strona pod tym adresem nie istnieje.</p>
      <Link href="/" className="btn btn-primary">Wróć na stronę główną</Link>
    </section>
  );
}
