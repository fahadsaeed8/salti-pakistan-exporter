import Link from 'next/link'
import { posts } from '@/app/lib/content'

export default function BlogPage() {
  return (
    <div className="section-wrap py-12">
      <p className="eyebrow">Blog</p>
      <h1 className="mt-2 font-display text-5xl">Notes for salt buyers</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-salt-ink/70">
        Short guides on grain size, private label, lamp packing, and how to send a useful import
        inquiry.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <article key={post.slug} className="rounded-3xl bg-white p-6 shadow-salt">
            <p className="text-xs uppercase tracking-[0.18em] text-salt-rose">{post.date}</p>
            <h2 className="mt-3 font-display text-2xl">{post.title}</h2>
            <p className="mt-3 text-sm leading-7 text-salt-ink/70">{post.excerpt}</p>
            <Link href={`/blog/${post.slug}`} className="mt-4 inline-block text-sm font-semibold text-salt-rose">
              Read article →
            </Link>
          </article>
        ))}
      </div>
    </div>
  )
}
