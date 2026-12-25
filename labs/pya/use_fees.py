# pya/use_fees.py: import from a package (pyd4)
from pya.billing import fees                 # the module, used as fees.RATE
from pya.billing.fees import late_fee        # one name from the module

print(late_fee(400.0, 3))
print(fees.RATE)
print(fees.__name__)
