-- Seed from RA-HOLIDAY.GIFT-PRODUCTSv2.xlsx
-- All colors in-stock; bags store OS under the hood (no size UI).
-- v2 dropped the Description column — descriptions are NULL.
-- Patagonia has no spec sheet (size_chart_url NULL).

TRUNCATE ra_holidaygift_products CASCADE;

INSERT INTO ra_holidaygift_products (
  name, description, sku, item_number, image_url, available_sizes, colors, size_chart_url, sort_order, active
) VALUES (
  'The North Face® Fall Line Backpack',
  NULL,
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
  NULL,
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
  NULL,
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
  NULL,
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
