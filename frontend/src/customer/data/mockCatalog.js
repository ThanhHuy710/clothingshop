const image = (name) => `/images/pijama/${name}`

export const mockCategories = [
  {
    id: 1,
    categoryCode: 'DM-000001',
    name: 'Pijama Cotton',
    slug: 'pijama-cotton',
    description: 'Cotton mềm nhẹ, thoáng mát cho những ngày ở nhà thật dễ chịu.',
    imageUrl: image('cotton-pink.svg'),
  },
  {
    id: 2,
    categoryCode: 'DM-000002',
    name: 'Pijama Satin',
    slug: 'pijama-satin',
    description: 'Satin rũ mượt, nhẹ nhàng và thanh lịch cho buổi tối thư giãn.',
    imageUrl: image('satin-cream.svg'),
  },
  {
    id: 3,
    categoryCode: 'DM-000003',
    name: 'Bộ mặc nhà ngắn tay',
    slug: 'bo-mac-nha-ngan-tay',
    description: 'Những bộ ngắn tay linh hoạt, thoải mái trong ngày nắng.',
    imageUrl: image('short-sage.svg'),
  },
  {
    id: 4,
    categoryCode: 'DM-000004',
    name: 'Bộ mặc nhà dài tay',
    slug: 'bo-mac-nha-dai-tay',
    description: 'Thiết kế dài tay ấm áp cho buổi tối và những ngày se lạnh.',
    imageUrl: image('long-navy.svg'),
  },
]

export const mockColors = [
  { id: 1, name: 'Hồng phấn', code: '#E9A6B2', colorCode: 'PINK' },
  { id: 2, name: 'Xanh sớm mai', code: '#A8C7D8', colorCode: 'BLUE' },
  { id: 3, name: 'Kem sữa', code: '#E9DCC9', colorCode: 'CREAM' },
  { id: 4, name: 'Nâu cà phê', code: '#8B6251', colorCode: 'COFFEE' },
  { id: 5, name: 'Tím lavender', code: '#B8A9C9', colorCode: 'LAVENDER' },
  { id: 6, name: 'Xanh navy', code: '#273B59', colorCode: 'NAVY' },
]

export const mockSizes = [
  { id: 1, name: 'S', sortOrder: 1, sizeCode: 'S' },
  { id: 2, name: 'M', sortOrder: 2, sizeCode: 'M' },
  { id: 3, name: 'L', sortOrder: 3, sizeCode: 'L' },
  { id: 4, name: 'XL', sortOrder: 4, sizeCode: 'XL' },
  { id: 5, name: 'XXL', sortOrder: 5, sizeCode: 'XXL' },
]

const productSeeds = [
  [101, 1, 'Pijama Cotton Mây Hồng', 'pijama-cotton-may-hong', 'Bộ pijama cotton mềm nhẹ với sắc hồng phấn dịu mắt, phù hợp cho những buổi tối nghỉ ngơi.', 'FEMALE', true, '2026-09-30T08:30:00', ['cotton-pink.svg', 'cotton-pink.svg'], [[1, 1, 329000, 12], [1, 2, 339000, 8], [2, 2, 329000, 0]]],
  [102, 1, 'Pijama Cotton Sớm Mai', 'pijama-cotton-som-mai', 'Chất cotton thoáng khí, phom suông dễ mặc với màu xanh sớm mai tươi mát.', 'FEMALE', false, '2026-09-28T08:30:00', ['cotton-blue.svg', 'cotton-blue.svg'], [[2, 1, 299000, 10], [2, 2, 309000, 14], [3, 3, 309000, 5]]],
  [103, 1, 'Pijama Cotton Gạo Rang', 'pijama-cotton-gao-rang', 'Sắc kem sữa nền nã và bề mặt cotton tự nhiên cho cảm giác nhẹ tênh cả ngày.', 'UNISEX', false, '2026-09-26T08:30:00', ['cotton-cream.svg', 'cotton-cream.svg'], [[3, 1, 319000, 9], [3, 2, 329000, 11], [4, 3, 329000, 3]]],
  [104, 1, 'Pijama Cotton Cà Phê Sữa', 'pijama-cotton-ca-phe-sua', 'Bộ mặc nhà màu nâu cà phê ấm áp, đường may gọn gàng và dễ phối.', 'MALE', false, '2026-09-24T08:30:00', ['cotton-brown.svg', 'cotton-brown.svg'], [[4, 2, 349000, 7], [4, 3, 359000, 10], [6, 4, 369000, 0]]],
  [105, 1, 'Pijama Cotton Hoa Nhí', 'pijama-cotton-hoa-nhi', 'Họa tiết nhỏ tinh tế trên nền tím lavender, mềm mại mà vẫn trẻ trung.', 'FEMALE', true, '2026-09-22T08:30:00', ['cotton-lilac.svg', 'cotton-lilac.svg'], [[5, 1, 339000, 16], [5, 2, 349000, 13], [1, 3, 349000, 4]]],
  [106, 1, 'Pijama Cotton Xanh Đêm', 'pijama-cotton-xanh-dem', 'Thiết kế cotton xanh navy tối giản, hợp cho cả nam và nữ yêu sự tinh gọn.', 'UNISEX', false, '2026-09-20T08:30:00', ['cotton-navy.svg', 'cotton-navy.svg'], [[6, 2, 329000, 6], [6, 3, 339000, 8], [2, 4, 349000, 2]]],

  [107, 2, 'Pijama Satin Ánh Champagne', 'pijama-satin-anh-champagne', 'Satin rũ mượt trong sắc champagne sang nhẹ, dành cho những tối thư thả.', 'FEMALE', true, '2026-09-18T08:30:00', ['satin-cream.svg', 'satin-cream.svg'], [[3, 1, 489000, 8], [3, 2, 499000, 12], [1, 3, 509000, 2]]],
  [108, 2, 'Pijama Satin Rượu Vang', 'pijama-satin-ruou-vang', 'Màu rượu vang trầm cùng chất satin mát tay, tạo cảm giác chỉn chu tại nhà.', 'FEMALE', false, '2026-09-16T08:30:00', ['satin-burgundy.svg', 'satin-burgundy.svg'], [[4, 1, 529000, 4], [4, 2, 539000, 9], [5, 3, 549000, 0]]],
  [109, 2, 'Pijama Satin Xanh Cổ Vịt', 'pijama-satin-xanh-co-vit', 'Bộ satin xanh cổ vịt thanh lịch với đường viền tương phản tinh tế.', 'UNISEX', true, '2026-09-14T08:30:00', ['satin-teal.svg', 'satin-teal.svg'], [[2, 1, 519000, 10], [2, 2, 529000, 7], [6, 3, 539000, 5]]],
  [110, 2, 'Pijama Satin Đen Tối Giản', 'pijama-satin-den-toi-gian', 'Satin đen cổ điển, phom thoải mái và phù hợp cho những ai thích vẻ tối giản.', 'MALE', false, '2026-09-12T08:30:00', ['satin-black.svg', 'satin-black.svg'], [[6, 2, 549000, 6], [6, 3, 559000, 6], [4, 4, 569000, 1]]],
  [111, 2, 'Pijama Satin Hồng Đào', 'pijama-satin-hong-dao', 'Sắc hồng đào nhẹ nhàng, bề mặt bóng vừa phải và không gây cảm giác bí.', 'FEMALE', false, '2026-09-10T08:30:00', ['satin-peach.svg', 'satin-peach.svg'], [[1, 1, 499000, 11], [1, 2, 509000, 10], [3, 3, 519000, 3]]],
  [112, 2, 'Pijama Satin Navy Đường Viền', 'pijama-satin-navy-duong-vien', 'Satin navy mạnh mẽ với đường viền kem giúp tổng thể cân bằng và hiện đại.', 'MALE', false, '2026-09-08T08:30:00', ['satin-navy.svg', 'satin-navy.svg'], [[6, 2, 559000, 3], [6, 3, 569000, 8], [3, 4, 579000, 0]]],

  [113, 3, 'Bộ Ngắn Tay Lá Sage', 'bo-ngan-tay-la-sage', 'Bộ ngắn tay mát nhẹ với sắc sage dịu, thích hợp cho mùa hè và ngày nghỉ.', 'UNISEX', true, '2026-09-06T08:30:00', ['short-sage.svg', 'short-sage.svg'], [[2, 1, 249000, 20], [2, 2, 259000, 18], [3, 3, 269000, 7]]],
  [114, 3, 'Bộ Ngắn Tay Lavender', 'bo-ngan-tay-lavender', 'Phom áo rộng vừa phải, quần ngắn mềm và màu lavender nữ tính.', 'FEMALE', false, '2026-09-04T08:30:00', ['short-lilac.svg', 'short-lilac.svg'], [[5, 1, 239000, 12], [5, 2, 249000, 15], [1, 3, 259000, 5]]],
  [115, 3, 'Bộ Ngắn Tay Gạch Nung', 'bo-ngan-tay-gach-nung', 'Sắc terracotta ấm áp, chất vải nhẹ và dễ chăm sóc cho sinh hoạt hàng ngày.', 'MALE', false, '2026-09-02T08:30:00', ['short-terracotta.svg', 'short-terracotta.svg'], [[4, 2, 269000, 9], [4, 3, 279000, 6], [6, 4, 289000, 0]]],
  [116, 3, 'Bộ Ngắn Tay Mây Xanh', 'bo-ngan-tay-may-xanh', 'Màu xanh mây trong trẻo, thiết kế đơn giản cho những ngày cần thật thoải mái.', 'UNISEX', false, '2026-08-30T08:30:00', ['short-blue.svg', 'short-blue.svg'], [[2, 1, 229000, 18], [2, 2, 239000, 16], [3, 3, 249000, 4]]],
  [117, 3, 'Bộ Ngắn Tay Vàng Nắng', 'bo-ngan-tay-vang-nang', 'Bộ ngắn tay màu vàng bơ tươi sáng, tạo cảm giác vui vẻ và nhẹ nhàng.', 'FEMALE', false, '2026-08-28T08:30:00', ['short-yellow.svg', 'short-yellow.svg'], [[3, 1, 239000, 13], [3, 2, 249000, 10], [1, 3, 259000, 2]]],
  [118, 3, 'Bộ Ngắn Tay Than Mềm', 'bo-ngan-tay-than-mem', 'Màu than trung tính, bề mặt vải mềm và form dễ mặc trong mọi hoàn cảnh.', 'MALE', true, '2026-08-26T08:30:00', ['short-charcoal.svg', 'short-charcoal.svg'], [[6, 2, 259000, 8], [6, 3, 269000, 10], [4, 4, 279000, 1]]],

  [119, 4, 'Bộ Dài Tay Navy Đêm', 'bo-dai-tay-navy-dem', 'Bộ dài tay navy ấm áp, phù hợp cho phòng máy lạnh và những tối mát trời.', 'MALE', true, '2026-08-24T08:30:00', ['long-navy.svg', 'long-navy.svg'], [[6, 2, 389000, 8], [6, 3, 399000, 11], [2, 4, 409000, 4]]],
  [120, 4, 'Bộ Dài Tay Cát Beige', 'bo-dai-tay-cat-beige', 'Sắc beige thanh lịch với chất vải mềm, giữ phom đẹp sau nhiều lần giặt.', 'UNISEX', false, '2026-08-22T08:30:00', ['long-beige.svg', 'long-beige.svg'], [[3, 1, 379000, 7], [3, 2, 389000, 9], [4, 3, 399000, 0]]],
  [121, 4, 'Bộ Dài Tay Hồng Rose', 'bo-dai-tay-hong-rose', 'Màu rose dịu và thiết kế kín đáo, dành cho những ngày muốn nghỉ ngơi thật chậm.', 'FEMALE', false, '2026-08-20T08:30:00', ['long-rose.svg', 'long-rose.svg'], [[1, 1, 369000, 9], [1, 2, 379000, 12], [5, 3, 389000, 3]]],
  [122, 4, 'Bộ Dài Tay Xanh Rừng', 'bo-dai-tay-xanh-rung', 'Màu xanh rừng trầm, phom rộng vừa và đường may tối giản cho cả nhà.', 'UNISEX', false, '2026-08-18T08:30:00', ['long-forest.svg', 'long-forest.svg'], [[2, 2, 399000, 5], [2, 3, 409000, 8], [6, 4, 419000, 0]]],
  [123, 4, 'Bộ Dài Tay Tím Mận', 'bo-dai-tay-tim-man', 'Tím mận sâu màu với chất liệu mịn, tạo cảm giác ấm áp và nữ tính.', 'FEMALE', true, '2026-08-16T08:30:00', ['long-plum.svg', 'long-plum.svg'], [[5, 1, 409000, 6], [5, 2, 419000, 10], [4, 3, 429000, 2]]],
  [124, 4, 'Bộ Dài Tay Cát Nâu', 'bo-dai-tay-cat-nau', 'Màu cát nâu tự nhiên, dễ phối và phù hợp cho những buổi tối thư giãn.', 'UNISEX', false, '2026-08-14T08:30:00', ['long-sand.svg', 'long-sand.svg'], [[4, 2, 389000, 8], [4, 3, 399000, 6], [3, 4, 409000, 1]]],
]

const makeProduct = ([id, categoryId, name, slug, description, gender, bestSeller, createdAt, imageNames, variantSpecs]) => {
  const variants = variantSpecs.map(([colorId, sizeId, price, quantity], index) => ({
    id: id * 100 + index + 1,
    productId: id,
    colorId,
    colorName: mockColors.find((color) => color.id === colorId)?.name,
    sizeId,
    sizeName: mockSizes.find((size) => size.id === sizeId)?.name,
    sku: `SP-${String(id).padStart(6, '0')}-${mockColors.find((color) => color.id === colorId)?.colorCode}-${mockSizes.find((size) => size.id === sizeId)?.sizeCode}`,
    price,
    quantity,
    createdAt,
    updatedAt: createdAt,
  }))

  const imageDetails = imageNames.map((fileName, index) => ({
    id: id * 10 + index + 1,
    productId: id,
    colorId: variants[0].colorId,
    imageUrl: image(fileName),
    publicId: `mock/product-${id}-${index + 1}`,
    isPrimary: index === 0,
    sortOrder: index,
  }))

  return {
    id,
    productCode: `SP-${String(id).padStart(6, '0')}`,
    categoryId,
    categoryName: mockCategories.find((category) => category.id === categoryId)?.name,
    name,
    slug,
    description,
    gender,
    status: 'ACTIVE',
    createdAt,
    updatedAt: createdAt,
    bestSeller,
    price: Math.min(...variants.map((variant) => variant.price)),
    images: imageDetails.map((detail) => detail.imageUrl),
    variants,
    imageDetails,
  }
}

export const mockProducts = productSeeds.map(makeProduct)

export const mockCatalogData = {
  products: mockProducts,
  categories: mockCategories,
  colors: mockColors,
  sizes: mockSizes,
}
