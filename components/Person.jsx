import Image from "next/image";

/* One founder card. The picture is public/team/<photo or id>.webp; `photo: false` shows initials instead. */
export default function Person({ p, as: H = "h2", sizes, priority }) {
  return (
    <div className="person">
      {p.photo === false
        ? <span className="initials" aria-hidden="true">{p.name.split(" ").map((w) => w[0]).join("")}</span>
        : <Image src={`/team/${p.photo || p.id}.webp`} alt={`${p.name}, ${p.role} of Inzeedo`} width={720} height={900} sizes={sizes} priority={priority} />}
      <div><H>{p.name}</H><p>{p.role}</p></div>
    </div>
  );
}
