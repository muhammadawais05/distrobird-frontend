# alto_frontend

Alto React app

## Handling NPM_TOKEN

When you clone this repository, there's supposed to be a file called `.npmrc`, if it's not there already. Create it in the app's home directory and paste this in

```
//registry.npmjs.org/:_authToken=${NPM_TOKEN}
```

If you're making use of ZSH, open your `.zshrc` file and add this line to it

If you're making use of BASH, you'll have to add that to `.bashrc`.

Ensure you restart your terminal, or start a new terminal session.

## NPM_TOKEN For Now Deployment

The file, `now.json` already contains the set-up for `NPM_TOKEN`
First, log in to **now** using your login details, to deploy to the team account, you need to switch over by running `now switch` and select the team.

Enter the command below to enter the secrets

Then deploy using `now`.

If you have issues you can check [here](https://zeit.co/docs/v2/build-step#securing-environment-variables-using-secrets) or [here](https://zeit.co/docs/configuration#build-env).

### Links about npm token

https://docs.npmjs.com/using-private-packages-in-a-ci-cd-workflow

https://docs.npmjs.com/about-authentication-tokens

### Useful Links

https://zeit.co/docs/v2/serverless-functions/env-and-secrets
https://zeit.co/blog/now-dev

### SameSite Cookie Issue on Chrome for localhost

https://support.siteimprove.com/hc/en-gb/articles/360007364778-Turning-off-Google-Chrome-SameSite-Cookie-Enforcement
