# Vivexa Tech Political Party Website Architecture

## Phase 1 Reference Findings

The BJP reference folder was reviewed only for information architecture and user experience patterns. The implementation should not reuse its code or visual design.

Observed structure and content patterns:

- Utility header with search, login, state/contact links, language support, and share actions.
- Main navigation centered around public discovery: events, media resources, party information, leadership, gallery, contact, and membership.
- Homepage hierarchy: large rotating hero banners, president/leader feature, party journey/history, inspiration/founders, leadership blocks, governance/issue highlights, join CTA, latest media/news, upcoming events, social stream, and a deep footer.
- Media content is grouped by type: press releases, speeches, interviews/articles, photo gallery, and video gallery.
- Leadership content is split into founders, prominent leaders, presidents, office bearers, committees, and state leadership.
- Footer repeats the main discovery structure with grouped links for party, leadership, media, organisation, join, contact, and social channels.

Target adaptation for Vivexa Tech:

- Keep the content hierarchy and discovery flow.
- Reduce complexity for a new production build by exposing concise public pages and a CMS-first admin panel.
- Make every public content block database-backed and editable from admin.
- Use a distinct modern design language: mobile-first, accessible, restrained, fast, and not a clone of the reference.

## Target Stack

- Next.js 15+ App Router with TypeScript.
- Tailwind CSS for styling.
- Framer Motion for small interaction and section reveal animations.
- Lucide React for icons.
- Next.js Route Handlers for API endpoints.
- MongoDB Atlas with Mongoose models.
- Cloudinary for all image assets.
- JWT authentication using HTTP-only cookies.
- Admin-only CMS routes protected by middleware.

The current project already has a Next.js App Router public prototype using Next.js 16, React 19, TypeScript, Tailwind 4, Framer Motion, and Lucide React. The next phases should evolve it instead of replacing it wholesale.

## Public Route Map

- `/` Home
- `/about-us`
- `/leadership`
- `/vision-mission`
- `/news-updates`
- `/news-updates/[slug]`
- `/events`
- `/events/[slug]`
- `/gallery`
- `/contact`
- `/join-party`

Home page CMS-backed sections:

- Active hero banners.
- Party president message.
- Vision section.
- Mission section.
- Leadership preview.
- Latest published news.
- Upcoming active events.
- Gallery preview.
- Join party CTA.
- Footer content and social links.

## Admin Route Map

- `/auth/login`
- `/admin`
- `/admin/hero-banners`
- `/admin/leaders`
- `/admin/gallery`
- `/admin/news`
- `/admin/events`
- `/admin/members`
- `/admin/contacts`
- `/admin/settings`

Admin UX principles:

- Use a sidebar layout on desktop and a compact drawer/header on mobile.
- Each content area should provide list, create, edit, delete, status toggles, and search/filter where relevant.
- Image fields upload to Cloudinary first, then persist Cloudinary metadata in MongoDB.
- Forms should share reusable controls, validation, loading states, and error states.

## Source Structure

```txt
src/
├── app/
│   ├── (public)/
│   ├── admin/
│   ├── api/
│   └── auth/
├── components/
│   ├── admin/
│   ├── layout/
│   ├── sections/
│   └── ui/
├── data/
├── hooks/
├── lib/
├── models/
├── services/
├── styles/
├── types/
└── utils/
```

Recommended additions:

- `src/lib/db.ts` MongoDB connection singleton.
- `src/lib/auth.ts` JWT sign/verify and cookie helpers.
- `src/lib/cloudinary.ts` Cloudinary SDK config.
- `src/lib/api-response.ts` shared API response helpers.
- `src/lib/validators.ts` shared request validation schemas.
- `src/services/*` data access functions used by pages and API routes.
- `src/models/*` Mongoose schemas.
- `src/types/cms.ts` shared DTOs and UI types.

## MongoDB Collections

### users

Admin users only.

Fields:

- `name`
- `email`
- `passwordHash`
- `role`: `admin`
- `isActive`
- `lastLoginAt`
- timestamps

### members

Join Party registrations.

Fields:

- `name`
- `email`
- `phone`
- `address`
- `state`
- `district`
- `assembly`
- `profession`
- `message`
- `status`: `new`, `reviewed`, `approved`, `rejected`
- timestamps

### leaders

Fields:

- `name`
- `designation`
- `biography`
- `photo`
- `category`: `president`, `founder`, `national`, `state`, `office-bearer`
- `sortOrder`
- `isActive`
- timestamps

### heroBanners

Fields:

- `heading`
- `subheading`
- `buttonText`
- `buttonHref`
- `image`
- `mobileImage`
- `isActive`
- `sortOrder`
- timestamps

### gallery

Fields:

- `title`
- `caption`
- `category`
- `image`
- `sortOrder`
- `isPublished`
- timestamps

### news

Fields:

- `title`
- `slug`
- `excerpt`
- `content`
- `category`: `press-release`, `speech`, `article`, `update`
- `featuredImage`
- `publishDate`
- `isPublished`
- `seoTitle`
- `seoDescription`
- timestamps

### events

Fields:

- `title`
- `slug`
- `description`
- `banner`
- `location`
- `eventDate`
- `isPublished`
- `seoTitle`
- `seoDescription`
- timestamps

### contacts

Fields:

- `name`
- `email`
- `phone`
- `subject`
- `message`
- `isRead`
- timestamps

### settings

Single document for website settings.

Fields:

- `partyName`
- `logo`
- `email`
- `phone`
- `address`
- `socialLinks`
- `footerContent`
- `presidentMessage`
- `vision`
- `mission`
- `seoDefaults`
- timestamps

## Cloudinary Asset Model

All image fields should store:

- `url`
- `secureUrl`
- `publicId`
- `width`
- `height`
- `format`
- `alt`

Folders:

- `hero-banners`
- `leaders`
- `gallery`
- `news`
- `events`
- `settings`

Delete operations should remove Cloudinary assets only after the MongoDB write succeeds or through a retry-safe cleanup path.

## API Boundary

Public endpoints:

- `GET /api/public/home`
- `GET /api/public/leaders`
- `GET /api/public/news`
- `GET /api/public/news/[slug]`
- `GET /api/public/events`
- `GET /api/public/events/[slug]`
- `GET /api/public/gallery`
- `POST /api/public/members`
- `POST /api/public/contacts`

Admin endpoints:

- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/admin/dashboard`
- CRUD under `/api/admin/hero-banners`
- CRUD under `/api/admin/leaders`
- CRUD under `/api/admin/gallery`
- CRUD under `/api/admin/news`
- CRUD under `/api/admin/events`
- CRUD/search/export under `/api/admin/members`
- CRUD/status under `/api/admin/contacts`
- `GET` and `PUT /api/admin/settings`
- `POST /api/admin/upload`

## Rendering Strategy

- Public pages should use server components and fetch through services directly where possible.
- Use `revalidatePath` after admin mutations so public pages reflect changes immediately.
- Use dynamic rendering for content that must update instantly after admin edits.
- Keep client components for interactive controls: sliders, mobile navigation, forms, filters, and admin tables.
- Use `next/image` with Cloudinary remote patterns configured in `next.config.ts`.

## Security

- JWT in HTTP-only, secure, same-site cookie.
- Password hashing with bcrypt.
- Middleware protects `/admin/*` and `/api/admin/*`.
- Validate all API payloads.
- Enforce admin role on every admin route.
- Restrict Cloudinary upload folders and accepted MIME types.
- Escape/render rich text safely.
- Rate-limit login, contact, and membership endpoints before production deployment.

## Phase Plan

1. Phase 1: Complete architecture and reference analysis.
2. Phase 2: Restructure the app into public, auth, admin, API, models, services, and lib boundaries.
3. Phase 3: Build the public website with CMS-ready components and static fallback data.
4. Phase 4: Add MongoDB connection, models, and seed/admin bootstrap support.
5. Phase 5: Add Cloudinary upload/delete service and image metadata handling.
6. Phase 6: Build the protected admin CMS with dashboard and all content managers.
7. Phase 7: Connect public pages to database-backed services and add revalidation after mutations.
8. Phase 8: Add SEO, performance checks, accessibility passes, deployment docs, and production environment validation.
