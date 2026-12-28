# OASIS Web4 Website

The official website for OASIS - The Universal Web4/Web5 Infrastructure.

## Live Site

🌐 **Production**: https://www.oasisweb4.com

## Tech Stack

- Static HTML/CSS/JavaScript
- Deployed on Vercel
- Domain: oasisweb4.com

## Project Structure

```
.
├── index.html          # Main homepage
├── styles.css          # Global styles
├── script.js           # JavaScript functionality
├── resources.html     # Resources page
├── products/          # Product detail pages
│   ├── identity.html
│   ├── data.html
│   ├── nfts.html
│   ├── smart-contracts.html
│   ├── bridges.html
│   └── infrastructure.html
├── logos/             # Ecosystem partner logos
├── oasis-logo.png     # OASIS logo
└── vercel.json        # Vercel deployment configuration
```

## Development

1. Clone the repository
2. Open `index.html` in a browser or use a local server
3. Make changes to HTML, CSS, or JavaScript files
4. Test locally before deploying

## Deployment

The site is automatically deployed to Vercel when changes are pushed to the main branch.

### Manual Deployment

```bash
vercel --prod
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Test locally
4. Submit a pull request

## Links

- **Documentation**: https://oasis-web4.gitbook.io/oasis-web4-docs/
- **API Docs**: http://api.oasisweb4.com/swagger/index.html
- **GitHub**: https://github.com/NextGenSoftwareUK/OASIS

## Which WEB4 server the site signs in to

`oasisweb4.com` and `oasisweb4.one` use live, `dev.*` hosts use dev. Every other copy (previews, staging, self-hosted) calls its own address, and localhost uses its local node. To point a copy somewhere else, set `OASIS_WEB4_SETTING` at the top of `web4-address.js`. Nothing falls back to live.
