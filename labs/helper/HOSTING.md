# Hosting notes: Bill-pay helper (protected)

What the local simulation proves, and what only a hosted run can prove. Update this file after each hosted test.

## Proved locally (helper/protected_check.py, 10 of 10)

- A user cannot list, approve or deny what belongs to another user.
- A user id in the request body changes nothing: the id comes from the token mapping.
- An expired, forged or foreign token changes nothing: wrong issuer, wrong audience or bad signature.
- An approval needs a sign-in from the last 5 minutes.
- A second approval of one request pays nothing: one request, one payment.
- The state survives a restart: a request made before the restart can be approved after it.

## Not tested yet (needs the hosted run)

| Behaviour | Why the simulation cannot show it | How to test it when hosted |
|---|---|---|
| Real provider keys | The test provider signs with HS256 and one local key. | Verify RS256 or ES256 tokens with the provider's JWKS keys. Rotate a key, and check that old tokens fail after the switch. |
| Clock skew | One process, one clock. | Compare the instance clock with the provider. Keep the leeway at 30 s. |
| Storage on the host | Cloud Run keeps files in memory, and they go when the instance stops. | Mount a volume or use Cloud SQL. Restart the service, then approve a request made before it. |
| Two instances at once | One process writes the SQLite file. | Set max instances to 2, approve one request from both, and count the payments. |
| Sign-out and revoked access | Test tokens live until they expire. | Remove a user from the identities table, and check that the next request fails. |
| HTTPS and the token in transit | No network in the simulation. | Call the service over HTTPS only, and check that the logs never hold the token. |
