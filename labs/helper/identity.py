# helper/identity.py
"""Verified identity for the helper (w13d9). A request carries a signed ID token; the app trusts nothing else.
Local simulation: a test identity provider signs tokens with HMAC-SHA256 (HS256) and a key in this process, so it
runs offline with no account. A hosted app gets tokens from a real provider (OIDC) and checks them with the
provider's public keys (RS256 or ES256, from its JWKS address). The checks below are the same in both cases:
signature, issuer, audience, expiry, then the (issuer, subject) mapping to one user of the app.
Never map a user from an email or a display name: those can change, and two providers can issue the same one.
"""
import base64
import hashlib
import hmac
import json
import os
import time

ISSUER = os.getenv("HELPER_ISSUER", "https://id.test.local")       # the only issuer this app accepts
AUDIENCE = os.getenv("HELPER_AUDIENCE", "billpay-helper")           # tokens made for another app are refused
LEEWAY_S = 30                                                       # clock skew allowed on exp and iat
FRESH_S = 5 * 60                                                    # money actions need a sign-in this recent
_TEST_KEY = os.getenv("HELPER_TEST_IDP_KEY", "local-test-key-not-a-secret").encode()


class Unverified(PermissionError):
    """The token failed a check. The message names the check, never the token."""


def _b64(data):
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()


def _unb64(text):
    return base64.urlsafe_b64decode(text + "=" * (-len(text) % 4))


def issue(sub, iss=ISSUER, aud=AUDIENCE, ttl=600, auth_age=0, key=_TEST_KEY, now=None):
    """The test identity provider: a signed token for subject `sub`. For tests and the local demo only."""
    now = time.time() if now is None else now
    head = _b64(json.dumps({"alg": "HS256", "typ": "JWT"}).encode())
    body = _b64(json.dumps({"iss": iss, "sub": sub, "aud": aud, "iat": int(now), "exp": int(now + ttl),
                            "auth_time": int(now - auth_age)}).encode())
    sig = _b64(hmac.new(key, f"{head}.{body}".encode(), hashlib.sha256).digest())
    return f"{head}.{body}.{sig}"


def verify(token, now=None, key=_TEST_KEY):
    """Return the claims of a valid token, or raise Unverified. Every check fails closed."""
    now = time.time() if now is None else now
    try:
        head, body, sig = token.split(".")
        header, claims = json.loads(_unb64(head)), json.loads(_unb64(body))
    except (ValueError, AttributeError):
        raise Unverified("malformed token") from None
    if header.get("alg") != "HS256":                     # never let the token choose its own algorithm ("none")
        raise Unverified("unexpected algorithm")
    want = _b64(hmac.new(key, f"{head}.{body}".encode(), hashlib.sha256).digest())
    if not hmac.compare_digest(sig, want):
        raise Unverified("bad signature")
    if claims.get("iss") != ISSUER:
        raise Unverified("wrong issuer")
    if claims.get("aud") != AUDIENCE:
        raise Unverified("wrong audience")
    if not isinstance(claims.get("exp"), (int, float)) or now > claims["exp"] + LEEWAY_S:
        raise Unverified("expired")
    if claims.get("iat", 0) > now + LEEWAY_S:
        raise Unverified("issued in the future")
    if not claims.get("sub"):
        raise Unverified("no subject")
    return claims


def user_for(conn, claims):
    """Map (issuer, subject) to the app's user id with the identities table. An unknown pair is refused."""
    row = conn.execute("SELECT user_id FROM identities WHERE issuer = ? AND subject = ?",
                       (claims["iss"], claims["sub"])).fetchone()
    if row is None:
        raise Unverified("no account for this identity")
    return row[0]


def fresh(claims, now=None):
    now = time.time() if now is None else now
    return now - claims.get("auth_time", 0) <= FRESH_S
