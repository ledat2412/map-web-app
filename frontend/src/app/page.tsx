import Link from "next/link";

const sections = [
  {
    title: "Auth",
    description: "Login va register flow cho nguoi dung."
  },
  {
    title: "Map",
    description: "Khu vuc hien thi ban do, marker va overlay."
  },
  {
    title: "Orders",
    description: "Quan ly don hang va theo doi trang thai."
  },
  {
    title: "Profile",
    description: "Thong tin ca nhan va cai dat tai khoan."
  }
];

export default function HomePage() {
  return (
    <main className="shell">
      <section className="hero">
        <span className="eyebrow">Map Web App</span>
        <h1>Frontend starter da san sang chay.</h1>
        <p>
          Repo nay truoc do chi co khung thu muc rong. Bay gio frontend da co bo
          khung Next.js toi thieu de ban co the cai dependency va bat dau phat
          trien.
        </p>
        <nav className="nav">
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
          <Link href="/map">Map</Link>
          <Link href="/orders">Orders</Link>
          <Link href="/profile">Profile</Link>
        </nav>
      </section>

      <section className="grid">
        {sections.map((section) => (
          <article className="card" key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
