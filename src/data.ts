import cookedManty from './assets/images/cooked_manty_1783137871304.jpg';
import cookedPelmeni from './assets/images/cooked_halal_pelmeni_1783139146029.jpg';
import cookedSamsy from './assets/images/cooked_samsy_1783136713102.jpg';
import gourmetLagman from './assets/images/cooked_lagman_dish_1783139119948.jpg';
import cookedOromo from './assets/images/cooked_oromo_authentic_1783139102280.jpg';
import cookedCherryVareniki from './assets/images/cooked_cherry_vareniki_1783139129740.jpg';

import frozenMantyPack from './assets/images/frozen_manty_pack_1783137839217.jpg';
import frozenSamsyPack from './assets/images/frozen_samsy_pack_1783137846931.jpg';
import frozenPelmeniPack from './assets/images/frozen_manty_pack_1783137839217.jpg';
import frozenLagmanPack from './assets/images/frozen_lagman_pack_1783139111033.jpg';
import frozenVarenikiPack from './assets/images/frozen_vareniki_pack_1783139137701.jpg';

import { Product } from './types';

export const PRODUCTS: Product[] = [
  // --- PELMENI ---
  {
    id: 'pelmeni-beef',
    category: 'dumplings',
    nameEn: 'Gourmet Beef Pelmeni',
    nameRu: 'Пельмени с говядиной',
    descriptionEn: 'Classic Siberian-style dumplings stuffed with seasoned premium minced beef, wrapped in paper-thin delicate dough.',
    descriptionRu: 'Классические сибирские пельмени с начинкой из отборной говядины со специями в тончайшем тесте.',
    imageCooked: cookedPelmeni,
    imageFrozen: frozenPelmeniPack,
    priceRetailFrozen: 14.50,
    priceRetailCooked: 16.50,
    priceWholesaleFrozen: 9.80,
    priceWholesaleCooked: 11.50,
    minWholesaleQty: 5,
    packSizeRetail: '1 lb / ~45 pcs',
    packSizeWholesale: '5 lbs / ~225 pcs',
    ingredients: ['Premium Beef', 'Onion', 'Wheat Flour', 'Water', 'Black Pepper', 'Salt']
  },
  // --- MANTY ---
  {
    id: 'manty-beef',
    category: 'dumplings',
    nameEn: 'Traditional Beef Manty',
    nameRu: 'Манты с говядиной',
    descriptionEn: 'Authentic Central Asian steamed dumplings filled with hand-cut juicy beef, diced onions, and traditional spices.',
    descriptionRu: 'Традиционные паровые манты с сочной начинкой из рубленой говядины, лука и восточных специй.',
    imageCooked: cookedManty,
    imageFrozen: frozenMantyPack,
    priceRetailFrozen: 16.00,
    priceRetailCooked: 18.00,
    priceWholesaleFrozen: 11.00,
    priceWholesaleCooked: 12.80,
    minWholesaleQty: 5,
    packSizeRetail: '10 pcs / Pack',
    packSizeWholesale: '50 pcs / Box',
    ingredients: ['Juicy Beef', 'Onion', 'Beef Tallow (for juiciness)', 'Wheat Flour', 'Zira (Cumin)', 'Black Pepper', 'Salt']
  },
  {
    id: 'manty-pumpkin',
    category: 'dumplings',
    nameEn: 'Sweet Pumpkin Manty (Vegetarian)',
    nameRu: 'Манты с тыквой',
    descriptionEn: 'Delicate steamed dumplings filled with sweet pumpkin, caramelized onions, and a touch of black pepper. Perfect vegetarian choice.',
    descriptionRu: 'Нежные паровые манты с начинкой из сладкой тыквы, карамелизированного лука и ароматного черного перца.',
    imageCooked: cookedManty,
    imageFrozen: frozenMantyPack,
    priceRetailFrozen: 13.50,
    priceRetailCooked: 15.50,
    priceWholesaleFrozen: 9.00,
    priceWholesaleCooked: 10.50,
    minWholesaleQty: 5,
    packSizeRetail: '10 pcs / Pack',
    packSizeWholesale: '50 pcs / Box',
    ingredients: ['Sweet Pumpkin', 'Onions', 'Butter', 'Wheat Flour', 'Black Pepper', 'Salt']
  },
  {
    id: 'manty-mix',
    category: 'dumplings',
    nameEn: 'Beef & Potato Mix Manty',
    nameRu: 'Манты Ассорти (Говядина и Картошка)',
    descriptionEn: 'The perfect balance of tender minced beef and finely diced potatoes, steamed to lock in savory juices.',
    descriptionRu: 'Идеальный баланс нежного говяжьего фарша и мелко нарезанного картофеля, приготовленный на пару для сохранения сочности.',
    imageCooked: cookedManty,
    imageFrozen: frozenMantyPack,
    priceRetailFrozen: 15.00,
    priceRetailCooked: 17.00,
    priceWholesaleFrozen: 10.00,
    priceWholesaleCooked: 11.80,
    minWholesaleQty: 5,
    packSizeRetail: '10 pcs / Pack',
    packSizeWholesale: '50 pcs / Box',
    ingredients: ['Premium Beef', 'Diced Potatoes', 'Onion', 'Wheat Flour', 'Cumin', 'Spices']
  },
  // --- OROMO ---
  {
    id: 'oromo-beef-potato',
    category: 'oromo',
    nameEn: 'Classic Oromo Roll',
    nameRu: 'Оромо с говядиной и картофелем',
    descriptionEn: 'Traditional Kyrgyz rolled pie filled with finely sliced seasoned beef, potatoes, and onions, steamed to perfection.',
    descriptionRu: 'Традиционный рулет оромо с начинкой из сочной говядины, тонкого картофеля и лука, приготовленный на пару.',
    imageCooked: cookedOromo,
    imageFrozen: frozenMantyPack,
    priceRetailFrozen: 18.00,
    priceRetailCooked: 21.00,
    priceWholesaleFrozen: 12.50,
    priceWholesaleCooked: 14.50,
    minWholesaleQty: 3,
    packSizeRetail: '1 Large Roll (Serves 2-3)',
    packSizeWholesale: '5 Large Rolls / Box',
    ingredients: ['Minced Beef', 'Potatoes', 'Onion', 'Thin Rolled Dough', 'Butter', 'Black Pepper', 'Salt']
  },
  // --- SAMSY ---
  {
    id: 'samsy-beef',
    category: 'samsy',
    nameEn: 'Crispy Beef Samsy',
    nameRu: 'Самсы с говядиной',
    descriptionEn: 'Flaky, buttery puff pastry parcels baked with a savory minced beef and onion filling, topped with aromatic sesame seeds.',
    descriptionRu: 'Слоеные золотистые самсы с начинкой из сочной говядины с луком, посыпанные кунжутом.',
    imageCooked: cookedSamsy,
    imageFrozen: frozenSamsyPack,
    priceRetailFrozen: 15.50,
    priceRetailCooked: 18.50,
    priceWholesaleFrozen: 10.50,
    priceWholesaleCooked: 12.50,
    minWholesaleQty: 5,
    packSizeRetail: '4 Large pcs / Pack',
    packSizeWholesale: '20 Large pcs / Box',
    ingredients: ['Puff Pastry (Butter-layered)', 'Premium Beef', 'Onions', 'Sesame Seeds', 'Spices']
  },
  {
    id: 'samsy-chicken',
    category: 'samsy',
    nameEn: 'Tender Chicken Samsy',
    nameRu: 'Самсы с курицей',
    descriptionEn: 'Light puff pastry baked to golden perfection with a delicate spiced chicken breast and onion filling.',
    descriptionRu: 'Легкие слоеные самсы с начинкой из нежного куриного филе с луком и умеренными специями.',
    imageCooked: cookedSamsy,
    imageFrozen: frozenSamsyPack,
    priceRetailFrozen: 14.50,
    priceRetailCooked: 17.50,
    priceWholesaleFrozen: 9.80,
    priceWholesaleCooked: 11.80,
    minWholesaleQty: 5,
    packSizeRetail: '4 Large pcs / Pack',
    packSizeWholesale: '20 Large pcs / Box',
    ingredients: ['Puff Pastry', 'Chicken Breast', 'Onions', 'Spices', 'Sesame Seeds']
  },
  {
    id: 'samsy-pumpkin',
    category: 'samsy',
    nameEn: 'Sweet Pumpkin Samsy (Vegetarian)',
    nameRu: 'Самсы с тыквой',
    descriptionEn: 'Buttery flaky pastry filled with sweet pumpkin, caramelized onions, and black pepper. Golden baked perfection.',
    descriptionRu: 'Золотистая слоеная самса со сладкой тыквой, томленым луком и свежемолотым перцем.',
    imageCooked: cookedSamsy,
    imageFrozen: frozenSamsyPack,
    priceRetailFrozen: 13.00,
    priceRetailCooked: 16.00,
    priceWholesaleFrozen: 8.80,
    priceWholesaleCooked: 10.80,
    minWholesaleQty: 5,
    packSizeRetail: '4 Large pcs / Pack',
    packSizeWholesale: '20 Large pcs / Box',
    ingredients: ['Puff Pastry', 'Sweet Pumpkin', 'Onion', 'Spices', 'Sesame Seeds']
  },
  {
    id: 'samsy-mix',
    category: 'samsy',
    nameEn: 'Beef, Potato & Herb Mix Samsy',
    nameRu: 'Самсы Микс (Говядина и Картофель)',
    descriptionEn: 'A satisfying and rustic blend of seasoned beef, soft potatoes, and green herbs folded in flaky puff layers.',
    descriptionRu: 'Сытная и ароматная смесь сочной говядины, нежного картофеля и зелени в золотистом слоеном тесте.',
    imageCooked: cookedSamsy,
    imageFrozen: frozenSamsyPack,
    priceRetailFrozen: 15.00,
    priceRetailCooked: 18.00,
    priceWholesaleFrozen: 10.00,
    priceWholesaleCooked: 12.00,
    minWholesaleQty: 5,
    packSizeRetail: '4 Large pcs / Pack',
    packSizeWholesale: '20 Large pcs / Box',
    ingredients: ['Puff Pastry', 'Premium Beef', 'Diced Potatoes', 'Onions', 'Sesame Seeds', 'Herbs']
  },
  // --- EXTRA LUXURY PRODUCTS (EUROPEAN ADDITIONS) ---
  {
    id: 'vareniki-cherry',
    category: 'other',
    nameEn: 'Sweet Cherry Vareniki',
    nameRu: 'Вареники со сладкой вишней',
    descriptionEn: 'Exquisite European-style dumplings stuffed with whole ripe sweet sour cherries, dusted with vanilla sugar.',
    descriptionRu: 'Изысканные европейские вареники с начинкой из цельной спелой вишни, присыпанные ванильным сахаром.',
    imageCooked: cookedCherryVareniki,
    imageFrozen: frozenVarenikiPack,
    priceRetailFrozen: 13.90,
    priceRetailCooked: 15.90,
    priceWholesaleFrozen: 9.20,
    priceWholesaleCooked: 10.90,
    minWholesaleQty: 5,
    packSizeRetail: '1.2 lbs / ~35 pcs',
    packSizeWholesale: '6 lbs / ~175 pcs',
    ingredients: ['Whole Pitted Cherries', 'Cherry Juice', 'Sugar', 'Wheat Flour', 'Water', 'Vanilla']
  },
  {
    id: 'lagman-kit',
    category: 'other',
    nameEn: 'Hand-Pulled Lagman Meal Kit',
    nameRu: 'Набор для Лагмана (Лапша и Соус)',
    descriptionEn: 'A luxury meal kit featuring fresh-frozen hand-pulled long noodles and a rich beef, pepper, radish, and herb gravy kit.',
    descriptionRu: 'Премиум-набор для лагмана: свежезамороженная домашняя тянутая лапша и густой соус из говядины, перца, редьки и трав.',
    imageCooked: gourmetLagman,
    imageFrozen: frozenLagmanPack,
    priceRetailFrozen: 19.50,
    priceRetailCooked: 22.50,
    priceWholesaleFrozen: 13.80,
    priceWholesaleCooked: 15.80,
    minWholesaleQty: 3,
    packSizeRetail: '2 Portions / Kit',
    packSizeWholesale: '10 Portions / Box',
    ingredients: ['Hand-pulled Noodles', 'Premium Beef Slices', 'Bell Peppers', 'Chinese Radish', 'Celery', 'Garlic', 'Spices']
  }
];
