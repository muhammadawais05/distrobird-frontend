// TODO https://nextjs.org/blog/next-9-4#new-environment-variables-support  figure out how to set env on deploy
// TODO figure out cross env variables

const CREDS = {
  ipapi: "alazoTEM9kh3LU8RfaeIU9MarfqChLaml4DXY2lQ86kqRT7HLw",
  appName: "Distrobird",
  tenantName: {
    "localhost:3000": "Distrobird",
    "distrobird.dev": "Distrobird",
    "www.distrobird.dev": "Distrobird"
  },
  platFormStripePercent: 2.9,
  platformStripeFee: 30,
  platformTaxRate: 6,
  aws_assets_url: "https://distrobird-assets.s3.amazonaws.com", // PLS REMEMBER TO UPDATE THIS IN alto_frontend/components/css/thirdParty/intl-tel-input.js
  froala: "AVB8B-21B3B1E3F3D2F1ua2BD1IMNBUMRWAd1AYMSTRBUZYA-9H3E2J2A4C6B3D2B5A1H2==",
  stripeMinAmount: 0.5,
  stripeMaxAmount: 999999.99,
  stripeStandardConnectUrl: "https://connect.stripe.com/oauth/authorize",
  stripeExpressConnectUrl: "https://connect.stripe.com/express/oauth/authorize",
  development: {
    telnyx: {
      "localhost:3000": {
        outbound_number: "18022948702"
      }
    },
    plaid: {
      "localhost:3000": {
        public_key: "34f7df5566202f534e22147ddbdc95"
      }
    },
    stripe: {
      "localhost:3000": {
        client_id: "ca_3p20NvE1aexHzBEEduzif1gw6g8a874y",
        publishable_key: "pk_test_hQV92i1Ip5Blrrvh7ivixlRY"
      }
    },
    pubNub: {
      client_id: "ca_FBNoLmgMkFETPM6kQXoKjozHEaU16GuG",
      publishKey: "pub-c-93f26fcd-aab1-47b4-b8b4-6bb358383d76",
      subscribeKey: "sub-c-ee26570a-90a4-11e9-882a-5a9c8da9cc13",
      publishable_key: "pk_test_YoYJnOVlKOZ6O7Atx3fozoEJ00dRwmynKn"
    },
    nylas: {
      url: "https://api.nylas.com/oauth/authorize",
      credentials: {
        response_type: "code",
        client_id: "cs4oj3stifs2bpkx54jbsj8lz",
        scopes: "email.modify, email.read_only, email.send, email.drafts, calendar, contacts"
      }
    },
    google: {
      credentials: {
        client_id: "940032571916-tp6onn2dcut77flb1tsuhigst3d4b2is.apps.googleusercontent.com",
        maps_api_key: "AIzaSyDkTc7JWaT0SAHh3RE8qcggBJD_ngQ2Dj8"
      }
    },
    microsoft: {
      credentials: {
        client_id: "502e04ea-2534-4bd0-9971-70c46e93d5ba"
      }
    },
    ghost: {
      url: "https://edwin.ghost.io",
      key: "185664724f62c58457a5cb5ad1",
      custom_domain: "https://blog.taiwo.blog/"
    },
    origins: ["https://www.distrobird.dev", "https://localhost:3000"]
  },

  staging: {
    plaid: {
      "www.distrobird.dev": {
        public_key: "34f7df5566202f534e22147ddbdc95"
      }
    },
    stripe: {
      "www.distrobird.dev": {
        client_id: "ca_HsM0J8oMjP2roVnjTB8mAcUfUUyfgXfV",
        publishable_key:
          "pk_test_51GsrkSE82YTfIYBcU42qvr0V6zflC5K3FvvbgSR33vq6VQeMq2MIOoYiRi2vCv5CiLkKySQLmlcXPBJBjmKXr8Di004fbKANfG"
      }
    },
    pubNub: {
      client_id: "ca_FBNoLmgMkFETPM6kQXoKjozHEaU16GuG",
      publishKey: "pub-c-93f26fcd-aab1-47b4-b8b4-6bb358383d76",
      subscribeKey: "sub-c-ee26570a-90a4-11e9-882a-5a9c8da9cc13",
      publishable_key: "pk_test_YoYJnOVlKOZ6O7Atx3fozoEJ00dRwmynKn"
    },
    nylas: {
      url: "https://api.nylas.com/oauth/authorize",
      credentials: {
        response_type: "code",
        client_id: "cs4oj3stifs2bpkx54jbsj8lz",
        scopes: "email.modify, email.read_only, email.send, email.drafts, calendar, contacts"
      }
    },
    google: {
      credentials: {
        client_id: "940032571916-tp6onn2dcut77flb1tsuhigst3d4b2is.apps.googleusercontent.com",
        maps_api_key: "AIzaSyDkTc7JWaT0SAHh3RE8qcggBJD_ngQ2Dj8"
      }
    },
    microsoft: {
      credentials: {
        client_id: "502e04ea-2534-4bd0-9971-70c46e93d5ba"
      }
    },
    ghost: {
      url: "https://edwin.ghost.io",
      key: "185664724f62c58457a5cb5ad1",
      custom_domain: "https://blog.taiwo.blog/"
    },
    origins: ["https://www.distrobird.dev", "https://localhost:3000"]
  }
};

export default CREDS;
