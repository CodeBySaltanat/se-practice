"""Runs the common test cases T1-T11 (report section 5) against app.run and prints each result."""
from app import run

CASES = [
    ("T1", "normal", ("2", "3", "no"), "Total: 36000 KZT (no discount)"),
    ("T2", "normal", ("4", "2", "yes"), "Total: 68000 KZT (no discount)"),
    ("T3", "boundary", ("6", "1", "no"), "Total: 32400 KZT (discount 10%)"),
    ("T4", "boundary", ("5", "1", "no"), "Total: 30000 KZT (no discount)"),
    ("T5", "boundary", ("12", "10", "yes"), "Total: 918000 KZT (discount 10%)"),
    ("T6", "invalid", ("13", "2", "no"), "Error: participants must be a whole number from 1 to 12"),
    ("T7", "invalid", ("2.5", "2", "no"), "Error: participants must be a whole number from 1 to 12"),
    ("T8", "invalid", ("3", "0", "yes"), "Error: days must be a whole number from 1 to 10"),
    ("T9", "repeated", ("2", "3", "no"), "Total: 36000 KZT (no discount)"),
    ("T10", "error", ("", "2", "no"), "Error: participants must be a whole number from 1 to 12"),
    ("T11", "error", ("3", "2", "maybe"), "Error: rental must be yes or no"),
]

passed = 0
for cid, cat, args, expected in CASES:
    if cid == "T9":                      # repeated: the same request twice must give the same answer
        first, second = run(*args), run(*args)
        observed = first if first == second else "%s / then %s" % (first, second)
    else:
        observed = run(*args)
    verdict = "PASS" if observed == expected else "FAIL"
    passed += verdict == "PASS"
    print("%-4s %-9s %-22s -> %s   [%s]" % (cid, cat, ", ".join(repr(a) for a in args), observed, verdict))
print("%d/%d PASS" % (passed, len(CASES)))
