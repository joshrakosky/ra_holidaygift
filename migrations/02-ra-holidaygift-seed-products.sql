-- Seed from RA-HOLIDAY.GIFT-PRODUCTS.xlsx
-- All colors in-stock; bags store OS under the hood (no size UI).
-- Patagonia has no spec sheet (size_chart_url NULL).
-- OGIO description currently matches TNF in the sheet — update when corrected.

TRUNCATE ra_holidaygift_products CASCADE;

INSERT INTO ra_holidaygift_products (
  name, description, sku, item_number, image_url, available_sizes, colors, size_chart_url, sort_order, active
) VALUES (
  'The North Face® Fall Line Backpack',
  'When headed to work or school, this streamlined 28-liter backpack can carry your must-have laptop and gear. It can also organize and protect other electronics, snacks, water and maybe a fleece—meeting your entire daily carrying needs.',
  'NF0A3KX7',
  'NF0A3KX7',
  '/images/RA_NF0A3KX7_COSMIC.BLUE-ASPHALT.GREY.jpg',
  ARRAY['OS'],
  '[
    {"name":"Cosmic Blue-Asphalt Grey","image_url":"/images/RA_NF0A3KX7_COSMIC.BLUE-ASPHALT.GREY.jpg","sizes":{"OS":"available"}},
    {"name":"TNF Black","image_url":"/images/RA_NF0A3KX7_TNF.BLACK.jpg","sizes":{"OS":"available"}},
    {"name":"TNF Black Heather","image_url":"/images/RA_NF0A3KX7_TNF.BLACK.HEATHER.jpg","sizes":{"OS":"available"}}
  ]'::JSONB,
  'https://www.sanmar.com/p/9166_CsmcBlAsG/specSheetMeasurements',
  1,
  TRUE
);

INSERT INTO ra_holidaygift_products (
  name, description, sku, item_number, image_url, available_sizes, colors, size_chart_url, sort_order, active
) VALUES (
  'OGIO® Ultimate Travel Pack',
  'When headed to work or school, this streamlined 28-liter backpack can carry your must-have laptop and gear. It can also organize and protect other electronics, snacks, water and maybe a fleece—meeting your entire daily carrying needs.',
  '91023',
  '91023',
  '/images/RA_91023_BLACKTOP.jpg',
  ARRAY['OS'],
  '[
    {"name":"Blacktop","image_url":"/images/RA_91023_BLACKTOP.jpg","sizes":{"OS":"available"}},
    {"name":"Storm Grey","image_url":"/images/RA_91023_STORM.GREY.jpg","sizes":{"OS":"available"}}
  ]'::JSONB,
  'https://www.sanmar.com/p/46796_Blacktop/specSheetMeasurements',
  2,
  TRUE
);

INSERT INTO ra_holidaygift_products (
  name, description, sku, item_number, image_url, available_sizes, colors, size_chart_url, sort_order, active
) VALUES (
  'Under Armour 32L No Weigh Playmaker Backpack',
  'Storm Technology delivers an element-battling, highly water-resistant and stain-resistant finish. Soft-line laptop sleeve holds up to 16" laptop. LEVELED™ strap system and Molle lops on front panel.',
  '6013319',
  '6013319',
  '/images/RA_6013319_BLACK-SILVER.jpg',
  ARRAY['OS'],
  '[
    {"name":"Black-Silver","image_url":"/images/RA_6013319_BLACK-SILVER.jpg","sizes":{"OS":"available"}},
    {"name":"Castlerock-Black-White","image_url":"/images/RA_6013319_CASTLEOCK-BLACK-WHITE.jpg","sizes":{"OS":"available"}},
    {"name":"Midnight Navy-Silver","image_url":"/images/RA_6013319_MIDNIGHT.NAVY-SILVER.jpg","sizes":{"OS":"available"}},
    {"name":"Red-Silver","image_url":"/images/RA_6013319_RED-SILVER.jpg","sizes":{"OS":"available"}},
    {"name":"Royal-Silver","image_url":"/images/RA_6013319_ROYAL-SILVER.jpg","sizes":{"OS":"available"}}
  ]'::JSONB,
  'https://www.ssactivewear.com/ShopNow/ItemSpecSheet.aspx?ID=16671&ColorID=138044&LanguageCode=en',
  3,
  TRUE
);

INSERT INTO ra_holidaygift_products (
  name, description, sku, item_number, image_url, available_sizes, colors, size_chart_url, sort_order, active
) VALUES (
  'Patagonia 22L Fieldsmith Linked Pack',
  'With inspiration from our climbing Linked Pack, the 22L Fieldsmith Linked Pack has mini haul handles, an easy-open cinch top for quick access to your gear, and an internal 15 laptop sleeve. Water-resistant, durable organic cotton canvas with a lightweight lining and hidden zippered pocket for all your can''t-lose items.',
  '48553',
  '48553',
  '/images/RA_48553_BLACK.jpg',
  ARRAY['OS'],
  '[
    {"name":"Black","image_url":"/images/RA_48553_BLACK.jpg","sizes":{"OS":"available"}},
    {"name":"Smolder Blue","image_url":"/images/RA_48553_SMOLDER.BLUE.jpg","sizes":{"OS":"available"}}
  ]'::JSONB,
  NULL,
  4,
  TRUE
);
