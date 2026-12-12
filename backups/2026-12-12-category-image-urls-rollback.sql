-- Rollback for the 2026-12-12 category image swap.
-- Run this to put the original third-party image URLs back.
BEGIN;
UPDATE recipe_categories SET image_url = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYXvX6nKR7HHXbk4YxXeieo6nANi_C5GhGABbtHkrxGpbg5qe9P8Yb6UFG&s=10' WHERE id = 24;
UPDATE recipe_categories SET image_url = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVsRAcZTshVtKbZCZrdrQxnJyPozDyrob95-2w2Rg2HiV7PIfZam5cV1I&s=10' WHERE id = 25;
UPDATE recipe_categories SET image_url = 'https://www.unileverfoodsolutions.com.ph/dam/global-ufs/mcos/sea/philippines/acm/recipe/2023/kare-kare-paella-with-lechon-kawali/kare-kare-paella-with-lechon-kawali-preview.jpg' WHERE id = 33;
UPDATE recipe_categories SET image_url = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA2RXeeYjzw3OUmu0VByVZ8Eme_cBX4vxU28Wtqp6a0kDRHqpOMm6yPy_n&s=10' WHERE id = 39;
UPDATE recipe_categories SET image_url = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcCYPC6xGMb6Fj3vVAC4KbNTXydOfwoeccoO-dqu17hg&s=10' WHERE id = 41;
UPDATE recipe_categories SET image_url = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjIy44C_PXakbosUyGEaw3_P3ZOxq0UL_b8j78E04EO4ZaLRvothlbeM2f&s=10' WHERE id = 55;
UPDATE recipe_categories SET image_url = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxuiwsEtVQ1mpWlWPAxwHfsA6dFzyZNlPOWM4DEVDybSmJgCB9_qvDXYE&s=10' WHERE id = 68;
UPDATE recipe_categories SET image_url = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJKSgjRPPFDueGN3GMs-dJs9oa635ZP-wCW4v4ynLaK35uRld0MPJ0vNJq&s=10' WHERE id = 74;
UPDATE recipe_categories SET image_url = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoHLJqJyANlwg2bOET0NBJ45GQ_f6Lx0irakW5-xxWz5ZEkG98s9RdCDI&s=10' WHERE id = 77;
UPDATE recipe_categories SET image_url = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyY2kA4wr7FG1oHvGzpXraQnGCSCotsaFKLMyu8Sha9EbpWxfc8uhPSBg&s=10' WHERE id = 95;
UPDATE recipe_categories SET image_url = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq-Aotw0ma35aWYdx6e0Mu0D0ImH07P3-kzZPTzIcQ7H-91qs4qip0ENT1&s=10' WHERE id = 98;
UPDATE recipe_categories SET image_url = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmmxHKR9iWDai1l7tNv2kxj0gWBPTY66jPPDk-lPtusGYBFjU5SX78NMM&s=10' WHERE id = 105;
UPDATE recipe_categories SET image_url = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEFsV4UnBaGInIoMZFP1FRhg9RAhyTo2tcxCS3A29q9-DVbz5pSePiTcU&s=10' WHERE id = 124;
UPDATE recipe_categories SET image_url = 'https://www.wholesomeyum.com/wp-content/uploads/2022/12/wholesomeyum-Sugar-Free-Dessert-Sex-In-A-Pan-47.jpg' WHERE id = 133;
UPDATE recipe_categories SET image_url = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTxR8ebyFGWpI4ok_MB-qeXqAvS-JJrvNoSkZ75bd4_yuOwF7ezp9ZfQgp&s=10' WHERE id = 142;
COMMIT;
