# portfolio
Personal portfolio site on AWS (S3 + CloudFront), built with Terraform and GitHub Actions


## Run it locally

Needs Node 24.

```sh
cd frontend
npm ci
npm start      # http://localhost:4200
```

Before pushing: `npm run lint`, `npm test` and `npm run build`.
