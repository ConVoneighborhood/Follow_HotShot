-- Store: adult toys category (shown only inside the 18+ / signed-in site).
alter type public.product_category add value if not exists 'adult_toy';
