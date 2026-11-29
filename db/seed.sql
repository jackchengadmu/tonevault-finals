insert into products (sku, name, category, price, stock, image_url) values
  ('TV-FEN-65S', '1965 Fender Stratocaster — Olympic White', 'Solid Body', 485000.00, 1, 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=1200&q=82'),
  ('TV-GIB-59L', '1959 Gibson Les Paul Standard — Cherry Sunburst', 'Solid Body', 2850000.00, 1, 'https://images.unsplash.com/photo-1514649923863-ceaf2794ba05?auto=format&fit=crop&w=1200&q=82'),
  ('TV-FEN-72T', '1972 Fender Telecaster — Olympic White', 'Solid Body', 265000.00, 3, 'https://images.unsplash.com/photo-1508183578693-95d001c0c289?auto=format&fit=crop&w=1200&q=82'),
  ('TV-GIB-64E', '1964 Gibson ES-335 — Cherry', 'Semi-Hollow', 195000.00, 1, 'https://images.unsplash.com/photo-1556449895-a33c9dba33dd?auto=format&fit=crop&w=1200&q=82'),
  ('TV-PRS-16C', '2016 PRS Custom 24 — Cobalt Blue', 'Solid Body', 168000.00, 2, 'https://images.unsplash.com/photo-1550291659-44e8d0e8a4b5?auto=format&fit=crop&w=1200&q=82'),
  ('TV-FEN-68J', '1968 Fender Jazzmaster — Aquamarine Blue', 'Solid Body', 325000.00, 4, 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=82'),
  ('TV-FEN-54S', '1954 Fender Stratocaster — Sunburst', 'Solid Body', 3450000.00, 1, 'https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?auto=format&fit=crop&w=1200&q=82'),
  ('TV-GIB-61S', '1961 Gibson SG Standard — Cherry', 'Solid Body', 420000.00, 0, 'https://images.unsplash.com/photo-1516925043377-52c8fb5c4c1e?auto=format&fit=crop&w=1200&q=82')
on conflict (sku) do update set
  name = excluded.name,
  category = excluded.category,
  price = excluded.price,
  stock = excluded.stock,
  image_url = excluded.image_url;
