# Access Studio

An independent Next.js application for verifying that a Keycloak user from the `v3` realm can sign in to a second client.

## Local configuration

Set the following values in `.env.local` before running the application:

```dotenv
KEYCLOAK_ISSUER=https://keycloak.mars-test.link/realms/v3
KEYCLOAK_CLIENT_ID=<new-client-id>
KEYCLOAK_CLIENT_SECRET=<new-client-secret>
AUTH_SECRET=<unique-random-secret>
AUTH_TRUST_HOST=true
AUTH_URL=https://<new-test-domain>
```

The new Keycloak client must enable Standard Flow and register this redirect URI:

```text
https://<new-test-domain>/api/auth/callback/keycloak
```

Its Web Origin must be `https://<new-test-domain>`.
