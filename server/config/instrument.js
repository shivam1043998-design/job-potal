// Import with `import * as Sentry from "@sentry/node"` if you are using ESM
import * as Sentry from "@sentry/node"

Sentry.init({
  dsn: "https://11f8aa89c412e30a9fe34696228f67d3@o4511627567169536.ingest.us.sentry.io/4511627592794112",

  integrations : [
    
    Sentry.mongooseIntegration()
  ],
 
  dataCollection: {
    // To disable sending user data and HTTP bodies, uncomment the lines below. For more info visit:
    // https://docs.sentry.io/platforms/javascript/guides/node/configuration/options/#dataCollection
    // userInfo: false,
    // httpBodies: [],
  },
});