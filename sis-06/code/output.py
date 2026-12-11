"""User-facing output: one line of text."""


def format_result(total, discount):
    return "Total: %d KZT (%s)" % (total, "discount 10%" if discount else "no discount")
