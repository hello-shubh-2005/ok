# 🚀 Interview.AI - Deployment Checklist

## Pre-Deployment

- [ ] Update version in package.json
- [ ] Run all tests: `npm test`
- [ ] Run linter: `npm run lint`
- [ ] Update README.md
- [ ] Review .env example files
- [ ] Check security vulnerabilities: `npm audit`
- [ ] Update CHANGELOG.md
- [ ] Create git tag: `git tag v1.0.0`

## Backend Deployment

### Heroku
```bash
heroku create interview-ai-server
heroku config:set MONGODB_URI=<uri>
heroku config:set JWT_SECRET=<secret>
heroku config:set GEMINI_API_KEY=<key>
git push heroku main