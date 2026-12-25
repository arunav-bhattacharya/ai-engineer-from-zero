# pya/settings.py: read settings from environment variables (pyd4)
import os

API_URL = os.getenv("PAYMENTS_API_URL", "http://127.0.0.1:8765")   # default when unset
TIMEOUT = float(os.getenv("PAYMENTS_TIMEOUT", "5"))                 # values are always text
DEBUG = os.getenv("DEBUG", "false").lower() in ("1", "true", "yes")

print(f"API_URL={API_URL} TIMEOUT={TIMEOUT} DEBUG={DEBUG}")
print("REGION set?", "REGION" in os.environ)
print(os.environ["REGION"])        # KeyError when REGION is not set
