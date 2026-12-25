def generate_snowflake(crystals):
    return "\n".join(line + line[::-1] for line in crystals.split("\n"))
