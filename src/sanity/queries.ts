import { defineQuery } from 'next-sanity'

export const allCategoriesQuery = defineQuery(`
  *[_type == "category"] | order(order asc, title asc) {
    _id,
    title,
    "slug": slug.current,
    mediaType,
    description,
    order
  }
`)

export const allWorksQuery = defineQuery(`
  *[_type == "work"] | order(date desc, _createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    client,
    date,
    coverImage,
    "category": category->{title, mediaType, "slug": slug.current}
  }
`)

export const categoryBySlugQuery = defineQuery(`
  *[_type == "category" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    mediaType,
    description
  }
`)

export const worksByCategoryQuery = defineQuery(`
  *[_type == "work" && category->slug.current == $slug] | order(date desc, _createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    client,
    date,
    coverImage,
    description,
    videoUrl,
    "category": category->{title, mediaType, "slug": slug.current}
  }
`)

export const workBySlugQuery = defineQuery(`
  *[_type == "work" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    client,
    date,
    coverImage,
    description,
    gallery,
    videoUrl,
    "category": category->{title, mediaType, "slug": slug.current}
  }
`)

export const featuredWorksQuery = defineQuery(`
  *[_type == "work" && featured == true] | order(date desc) [0...6] {
    _id,
    title,
    "slug": slug.current,
    coverImage,
    "category": category->{title, mediaType, "slug": slug.current}
  }
`)
