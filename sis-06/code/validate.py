"""Input validation for the Alatau Trips fee calculator. Returns (values, error)."""
import re

MAX_PARTICIPANTS = 12
MAX_DAYS = 10


def _whole_number(text, low, high):
    """The text as an int in [low, high], or None. Only the digits 0-9 count: "1_2", "+3" and "\uff15" are rejected."""
    text = str(text).strip()
    if not re.fullmatch(r"[0-9]+", text):
        return None
    try:
        value = int(text)
    except ValueError:              # more digits than Python converts (Python 3.11+ limit)
        return None
    if low <= value <= high:
        return value
    return None


def validate(participants, days, rental):
    """Check the three raw inputs. Returns ((participants, days, rental_bool), None) or (None, message)."""
    p = _whole_number(participants, 1, MAX_PARTICIPANTS)
    if p is None:
        return None, "Error: participants must be a whole number from 1 to %d" % MAX_PARTICIPANTS
    d = _whole_number(days, 1, MAX_DAYS)
    if d is None:
        return None, "Error: days must be a whole number from 1 to %d" % MAX_DAYS
    r = str(rental).strip().lower()
    if r not in ("yes", "no"):
        return None, "Error: rental must be yes or no"
    return (p, d, r == "yes"), None
