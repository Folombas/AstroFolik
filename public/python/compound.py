def compound_interest(principal, monthly, rate, years):
    """Сложный процент с ежемесячными взносами."""
    p = float(principal)
    m = float(monthly)
    r = float(rate) / 100 / 12
    n = int(years) * 12
    if r == 0:
        total = p + m * n
    else:
        total = p * (1 + r) ** n + m * (((1 + r) ** n - 1) / r)
    return round(total, 2)
