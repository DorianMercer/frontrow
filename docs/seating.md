# Seating

Reserved venues store a `seats` grid (section / row / number). `allocate` scans each
row of a section for the first run of N seats with consecutive numbers that are open,
so a party is always seated together (best-available). General-admission tiers use a
simple counted oversell guard instead.
