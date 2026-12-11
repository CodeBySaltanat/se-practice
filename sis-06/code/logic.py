"""Core logic: the trip fee. Fictional prices in KZT."""

BASE_PER_PERSON_DAY = 6000
RENTAL_PER_PERSON_DAY = 2500
GROUP_SIZE_FOR_DISCOUNT = 6
DISCOUNT_PERCENT = 10


def trip_fee(participants, days, rental):
    """Returns (total_kzt, discount_applied) for already validated inputs."""
    per_day = BASE_PER_PERSON_DAY + (RENTAL_PER_PERSON_DAY if rental else 0)
    total = participants * days * per_day
    discount = participants >= GROUP_SIZE_FOR_DISCOUNT
    if discount:
        total = total * (100 - DISCOUNT_PERCENT) // 100
    return total, discount
