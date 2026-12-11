"""User-facing output: one line of text."""
from logic import DISCOUNT_PERCENT


def format_result(total, discount):
    """One line for a total in KZT and whether the group discount was applied."""
    return "Total: %d KZT (%s)" % (total, "discount %d%%" % DISCOUNT_PERCENT if discount else "no discount")
