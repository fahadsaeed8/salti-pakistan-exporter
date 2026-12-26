import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPost, posts } from '@/app/lib/content'

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug)
  if (!post) notFound()

  return (
    <article className="section-wrap py-12">
      <p className="eyebrow">{post.date}</p>
      <h1 className="mt-2 max-w-3xl font-display text-5xl">{post.title}</h1>
      <div className="mt-8 max-w-3xl space-y-4 text-sm leading-7 text-salt-ink/75">
        {post.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <Link href="/blog" className="btn-outline mt-8">
        Back to blog
      </Link>
    </article>
  )
}
