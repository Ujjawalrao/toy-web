# Production Deployment Checklist

## Pre-Deployment Verification

### Code Quality
- [ ] All console.log() statements removed from production code
- [ ] No hardcoded API URLs or credentials
- [ ] No unused imports or dead code
- [ ] Consistent code formatting
- [ ] ESLint passing without errors

### Security
- [ ] Environment variables properly configured
- [ ] Sensitive data not exposed in client code
- [ ] CORS headers configured correctly
- [ ] No XSS vulnerabilities
- [ ] CSRF protection implemented if needed

### Performance
- [ ] Bundle size analyzed and optimized
- [ ] Code splitting implemented
- [ ] Images optimized and compressed
- [ ] Lazy loading configured
- [ ] No N+1 API calls
- [ ] Caching strategy implemented

### Testing
- [ ] All routes tested and working
- [ ] Forms validated and tested
- [ ] Error scenarios handled
- [ ] Mobile responsiveness verified
- [ ] Cross-browser testing completed
- [ ] Accessibility audit passed

### Configuration
- [ ] .env.production configured
- [ ] API endpoints pointing to production
- [ ] Error tracking configured (e.g., Sentry)
- [ ] Analytics configured (e.g., Google Analytics)
- [ ] Monitoring setup

### Build
- [ ] Build completes successfully: `npm run build`
- [ ] No build warnings or errors
- [ ] dist/ folder generated correctly
- [ ] Source maps disabled
- [ ] Assets properly minified

## Deployment Checklist

### Pre-Deployment
- [ ] Database migrations completed
- [ ] Backup created
- [ ] Deployment slots/staging tested
- [ ] Rollback plan documented

### During Deployment
- [ ] Deployment logs monitored
- [ ] Zero downtime migration
- [ ] Health checks passing
- [ ] All services up and running

### Post-Deployment
- [ ] Homepage loads correctly
- [ ] Navigation works properly
- [ ] Sign in process functional
- [ ] Cart and wishlist working
- [ ] API calls successful
- [ ] No JavaScript errors in console
- [ ] Images loading correctly
- [ ] Responsive design verified

### Monitoring
- [ ] Error tracking active and monitoring
- [ ] Analytics tracking correctly
- [ ] Performance metrics within acceptable range
- [ ] Database connections healthy
- [ ] API response times normal
- [ ] No memory leaks detected

## Performance Benchmarks

Target metrics:
- First Contentful Paint (FCP): < 1.5s
- Largest Contentful Paint (LCP): < 2.5s
- Cumulative Layout Shift (CLS): < 0.1
- First Input Delay (FID): < 100ms
- Lighthouse Score: > 90

## Rollback Procedure

1. Stop current deployment
2. Revert to previous stable version
3. Verify all systems operational
4. Notify stakeholders
5. Post-mortem analysis

## Post-Launch Support

- [ ] Monitor error logs for 24 hours
- [ ] Check user feedback and support tickets
- [ ] Verify analytics data accuracy
- [ ] Document any issues encountered
- [ ] Plan fixes for identified issues

## Documentation

- [ ] Deployment guide updated
- [ ] API documentation current
- [ ] Environment variables documented
- [ ] Known issues logged
- [ ] Team trained on new features
