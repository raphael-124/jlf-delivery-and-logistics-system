// Centralized Store and Product Catalog Database for JLF Logistics System

export const INITIAL_STORES = [
  {
    id: 'mama_cass',
    name: 'Mama Cass Kitchen',
    rating: '4.8',
    type: 'Nigerian • 20-30 mins',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCU-ElGMBxTELM7EYxFWJH1SZlKcX4_xPd3ly6cQ-C74_PfAXrP1tpT4B-QGk3Hdeozbv3ict0mOyzqYYYkozbvrS5b48LHeJjyCx4iSS_CxBxGJtG9WZTXKyrqFbUC9KVAWc3akGvONWZPWN6i_6e0jcsoRTk21O1EC9m4n85uX-XeGmbikAmb7cp5hjKfTONhInBv8lJdLP45-ZdoBZeMe0ZTdEmiYPZ3WOrcOIDm9zU8a_PzYUY4FtfQjlvzGY45zf8G7fE_LIa-',
    categories: ['food', 'popular']
  },
  {
    id: 'shoprite',
    name: 'Shoprite Osogbo',
    rating: '4.5',
    type: 'Groceries • 45-55 mins',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMFpBaZL_Ovxs9su9TNOIrQOmTT6ejeYr6zyjP5YPZP6UnUGI9PPrMrCc04SAtiqyfdgu51RiUI6zbpTrFquX2Jg5NXZAbO7fQvDhbSPWGML-aiiDp1q7xEFP9KLfKFwhlo2IiW-tusAkMvHUR3D-y_6-qK0kI4yxZwpTxFrNmB5EswH3r-xxF8KzHnRrlznhDD2Zzu0rz9WKHhTB5BM2kEy6KoKV0AfwOJVVn4T58GNpWdoMpyfbOysVAujZouh_tgtQC5FCzYssG',
    categories: ['groceries', 'popular']
  },
  {
    id: 'pizza_house',
    name: 'Pizza House',
    rating: '4.9',
    type: 'Italian • 15-25 mins',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQNEdWP_-6MmdnTUtt4NwarCaOdF7JZ2sYZMTOncJ8DsWG_YlLQzuMJOQn4Zneafd1ZQ5UhwtWZ7xF76yvbI31RLCCtJ2DiYNugk8ZJVq23zR4n9ldZRDH5wChrerAvMkk0LfCpFTlJ83rL6enOicGcwpP1HP9qI2B1UjZjEEnCCRGLBbqwWfpOSPuVuV0I7kU-vhx5plF7F6j9H8qEWertMI84Z49X10FcTy_bpvDfosr29VtfW3kRh8442Bs3OkZMz8FjYhNix4Q',
    categories: ['food', 'popular']
  }
];

export const INITIAL_MENU_ITEMS = {
  mama_cass: [
    {
      id: 'jollof',
      name: 'Signature Jollof Rice',
      description: 'Authentic firewood smoked jollof rice served with spicy grilled chicken and plantain.',
      price: 4500,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDequoRLhjG0njs67HCrZffFuwFon6pr5LxuCzEdVJeoHYVez8QtNer-WQpCqzmAUWc7ou1AJZxKO-eXSTVZZ_YsJEsbIQr8iizs730RkMEZzJXORqWIUNTknRfX0OEjQ4NZPNa-zERDxI2J8hZU-bJnePIv0J33Wfs-v3MuiCGYFuzyFJK3lKQsEE9FDdrpoWVn4v9q6lBd48_c80vGc5-TGN9sahG4Sfg4zIK8NOu06flqWnqSLcfq2-FRzJL_1f1qLjyJXSiQ9ta'
    },
    {
      id: 'egusi',
      name: 'Special Egusi Soup',
      description: 'Rich melon seed soup with choice of goat meat or stockfish. Served with soft pounded yam.',
      price: 5200,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYxPjDmh4iiyxg_yJQyYaIntClrhwycN8CIsXY4zjr_qPeAclyCvTcef-2fTarM_IKs6k2tuU9XwY9DuQU2kNdDmITmy9S6xWgzRUvjVaJ-DWt904fb7I69xYFWySkDbEqy2N6UpZofRBVJDbV7Pfj_XOj3A2j-aDr0tD6rsimgrDYdsMgwwtHW7PQeD7mPQOWV0M1eH0-9qFLNsQ0PkCUJsqTVXY-RoARyOgS9__R5tn5RSgbqUD6WATWFB7eeSCzAHbJB55o3bYn'
    },
    {
      id: 'snails',
      name: 'Peppered Snails',
      description: 'Large forest snails slow-cooked in a spicy habanero and onion sauce.',
      price: 6800,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQCrpZQyUz4XM-JudPZ68bXidi0UL1aZl5J0KUtku408pXFmLQGXIL-nV6I1_0NP-soZGaIkhM8Xw5qIvxLOi6bHEu5xYEYwy-K3oIbnPfAGER-KEUErHknxsMh7kGtR_rIcGgnIVWVWfMGYZc7cvr7mDVgAB-JXmZqZe2B2nKCedDxZJdVJdXZV8QdPolVlXuKJRk47JVUrchQ3mObV3V2mkzaqy8aYqWj267k8RnaTpGzrbmWoFqqQKhmKFt9kudoyW6A-9Xlkl8'
    },
    {
      id: 'zobo',
      name: 'Artisanal Zobo',
      description: 'Chilled hibiscus tea infused with ginger, cloves, and natural honey.',
      price: 1200,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6-JlBlU3zFGXP5BYN1C_gY4HdOTZL5esKvT5h-tjtpKQ9y2Wpgsy44Mz_Kx7QXyVPrOwJTia-UhV-Yt_3iHmDXa5izgAKopuNRM9RCbVeq4W1CWvOJPMMiZAAuNJQBI8qU-wIaKP9zsXudbSwvY7ZUwuJewONm9jd2UMg-RvGhzLIarE-gYzeyuKZcy07QOc5sPtTeAfbhpYt_SStLPKnFrm4_1ONiZjAWTXaroda96CT4AXhtFWy_EeQ64VefHpQDhLn3X7qqp0i'
    }
  ],
  shoprite: [
    {
      id: 'flour',
      name: 'Golden Penny Flour (2kg)',
      description: 'High quality baking flour ideal for cakes, breads, and pastries.',
      price: 2800,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCU-ElGMBxTELM7EYxFWJH1SZlKcX4_xPd3ly6cQ-C74_PfAXrP1tpT4B-QGk3Hdeozbv3ict0mOyzqYYYkozbvrS5b48LHeJjyCx4iSS_CxBxGJtG9WZTXKyrqFbUC9KVAWc3akGvONWZPWN6i_6e0jcsoRTk21O1EC9m4n85uX-XeGmbikAmb7cp5hjKfTONhInBv8lJdLP45-ZdoBZeMe0ZTdEmiYPZ3WOrcOIDm9zU8a_PzYUY4FtfQjlvzGY45zf8G7fE_LIa-'
    },
    {
      id: 'milk',
      name: 'Peak Milk Powder (400g)',
      description: 'Rich, creamy instant full cream milk powder fortified with vitamins.',
      price: 3400,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMFpBaZL_Ovxs9su9TNOIrQOmTT6ejeYr6zyjP5YPZP6UnUGI9PPrMrCc04SAtiqyfdgu51RiUI6zbpTrFquX2Jg5NXZAbO7fQvDhbSPWGML-aiiDp1q7xEFP9KLfKFwhlo2IiW-tusAkMvHUR3D-y_6-qK0kI4yxZwpTxFrNmB5EswH3r-xxF8KzHnRrlznhDD2Zzu0rz9WKHhTB5BM2kEy6KoKV0AfwOJVVn4T58GNpWdoMpyfbOysVAujZouh_tgtQC5FCzYssG'
    },
    {
      id: 'sugar',
      name: 'Dangote Refined Sugar (1kg)',
      description: 'Pure white granulated sugar for household use and sweetening beverages.',
      price: 1800,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6-JlBlU3zFGXP5BYN1C_gY4HdOTZL5esKvT5h-tjtpKQ9y2Wpgsy44Mz_Kx7QXyVPrOwJTia-UhV-Yt_3iHmDXa5izgAKopuNRM9RCbVeq4W1CWvOJPMMiZAAuNJQBI8qU-wIaKP9zsXudbSwvY7ZUwuJewONm9jd2UMg-RvGhzLIarE-gYzeyuKZcy07QOc5sPtTeAfbhpYt_SStLPKnFrm4_1ONiZjAWTXaroda96CT4AXhtFWy_EeQ64VefHpQDhLn3X7qqp0i'
    }
  ],
  pizza_house: [
    {
      id: 'pepperoni',
      name: 'Pepperoni Pizza Feast',
      description: 'Loaded with spicy beef pepperoni, mozzarella cheese, and rich marinara sauce.',
      price: 7500,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQNEdWP_-6MmdnTUtt4NwarCaOdF7JZ2sYZMTOncJ8DsWG_YlLQzuMJOQn4Zneafd1ZQ5UhwtWZ7xF76yvbI31RLCCtJ2DiYNugk8ZJVq23zR4n9ldZRDH5wChrerAvMkk0LfCpFTlJ83rL6enOicGcwpP1HP9qI2B1UjZjEEnCCRGLBbqwWfpOSPuVuV0I7kU-vhx5plF7F6j9H8qEWertMI84Z49X10FcTy_bpvDfosr29VtfW3kRh8442Bs3OkZMz8FjYhNix4Q'
    },
    {
      id: 'breadsticks',
      name: 'Garlic Butter Breadsticks',
      description: 'Baked breadsticks brushed with melted garlic butter, served with a warm cheese dip.',
      price: 2200,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqzTlzrHqmvEyjRap20E7OaMhTb1vcNrcfRQE9NXjCmVORJ8bK3HVtaAOYMm8U7NYotTUsUaTvFcrn91gwuwPTahPNb-gcKNPAmxd8dOZh9OscQi4AbIrrEXSjJYAUHoZSkwh8eQuJ6uvNqexLaY9tKCLmOY5ULRjX6gqpwCs7JPFanCKHcjS6jspnB5WpYDkNeiEJXFZhdfae1H0zo9wNrEOLmOMho_LNQIs2EojtrwFwjJKsC9kiG76-w30qR3RGVuC7Cj_e1Y-b'
    }
  ]
};
