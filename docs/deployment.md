# Deployment Checklist

## Environment

Copy `.env.example` to the deployment platform and configure:

- `MONGODB_URI`
- `JWT_SECRET`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `NEXT_PUBLIC_SITE_URL`
- `MSG91_AUTH_KEY`
- `MSG91_OTP_TEMPLATE_ID`
- `TWILIO_ACCOUNT_SID`
- `TWILIO_AUTH_TOKEN`
- `TWILIO_VERIFY_SERVICE_SID`

On first successful admin login, the app creates an admin user from `ADMIN_EMAIL` and `ADMIN_PASSWORD` if that user does not already exist.

## MongoDB Atlas

- Create a database for the site.
- Allow the deployment platform IP range or use Atlas network access appropriate for the host.
- Use a least-privilege database user for production.

## Cloudinary

The CMS uploads images to:

- `hero-banners`
- `leaders`
- `gallery`
- `news`
- `events`
- `settings`

Store Cloudinary URLs and public IDs in MongoDB. Direct image URLs can be used during local development.

## Mobile OTP

Join Party registration requires mobile OTP verification before member creation.
MSG91 is used when `MSG91_AUTH_KEY` and `MSG91_OTP_TEMPLATE_ID` are configured.
If MSG91 is unavailable or not configured, Twilio Verify is used when all Twilio variables are present.
OTP records, attempts, expiry, and verification status are stored in MongoDB.

## Verification

Run before deployment:

```bash
npm run typecheck
npm run build
```

## Production Notes

- Use HTTPS so the admin JWT cookie is secure.
- Rotate `JWT_SECRET` if credentials are exposed.
- Configure rate limiting for login, contact, and membership APIs at the hosting edge or middleware layer.
- Configure MongoDB backups.
- Review `npm audit` output before final launch and upgrade affected packages when compatible fixes are available.
