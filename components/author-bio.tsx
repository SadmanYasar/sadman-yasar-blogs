import { profileData } from 'data/profile';

export default function AuthorBio() {
  return (
    <section
      className="mt-12 pt-8 border-t border-white/10"
      aria-labelledby="author-bio-heading"
    >
      <h2 id="author-bio-heading" className="headingLg">
        About the author
      </h2>
      <p className="text-base leading-relaxed text-gray-300 break-words">
        {profileData.name} is a Computer Science graduate and full-stack
        developer. He writes about building web and mobile apps with stacks such
        as MERN, Flutter, GraphQL, Directus, n8n, and React Native. In his free
        time he contributes to open source, experiments with Three.js, and plays
        electric guitar.
      </p>
    </section>
  );
}
