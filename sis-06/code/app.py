"""Alatau Trips - trip fee calculator.

    python app.py <participants> <days> <rental yes|no>
    python app.py            (asks for the three values)
"""
import sys

from logic import trip_fee
from output import format_result
from validate import MAX_DAYS, MAX_PARTICIPANTS, validate


def run(participants, days, rental):
    """The whole feature: raw inputs in, one line of text out."""
    values, error = validate(participants, days, rental)
    if error:
        return error
    total, discount = trip_fee(*values)
    return format_result(total, discount)


def main(argv):
    if len(argv) == 3:
        args = argv
    elif len(argv) == 0:
        args = [input("Participants (1-%d): " % MAX_PARTICIPANTS), input("Days (1-%d): " % MAX_DAYS),
                input("Equipment rental (yes/no): ")]
    else:
        print("Usage: python app.py <participants> <days> <rental yes|no>")
        return 2
    message = run(*args)
    print(message)
    return 1 if message.startswith("Error") else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
