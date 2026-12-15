
const restaurantConfig = {
  name: "Gully Food Court",
  whatsappNumber: "917569942791",
  currency: "₹"
};

// Creates menu items in the format used by the website
function createItems(category, items) {
  return items.map(([name, price]) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name,
    category,
    price,
    image: "",
    description: "",
    available: true
  }));
}

const categories = [
  "All",
  "Soups",
  "Rolls",
  "Veg Starters",
  "Non-Veg Starters",
  "Shawarmas",
  "Tandoori & Kababs",
  "Noodles",
  "Biryani",
  "Indian Curries",
  "Fried Rice"
];

const menuItems = [
  // SOUPS
  ...createItems("Soups", [
    ["Chicken Hot & Sour Soup", 70],
    ["Chicken Manchow Soup", 70],
    ["Veg Hot & Sour Soup", 50],
    ["Sweet Corn Soup", 50]
  ]),

  // ROLLS
  ...createItems("Rolls", [
    ["Chicken Roll", 70],
    ["Double Egg Chicken Roll", 80],
    ["Egg Roll", 50],
    ["Double Egg Roll", 60],
    ["Paneer Roll", 70],
    ["Mushroom Roll", 70]
  ]),

  // VEG STARTERS
  ...createItems("Veg Starters", [
    ["Chilli Panner", 180],
    ["Panner 65", 180],
    ["Panner Manchurian", 180],
    ["Panner Megistic", 220],
    ["Dragon Panner", 220],
    ["Chilli Mushroom", 180],
    ["Mushroom 65", 180],
    ["Mushroom Manchurian", 180],
    ["Chilli Babycorn", 180],
    ["Babycorn Manchurian", 180],
    ["Babycorn 65", 180],
    ["Veg Manchurian", 60]
  ]),

  // NON-VEG STARTERS
  ...createItems("Non-Veg Starters", [
    ["Chilli Chicken", 180],
    ["Chicken Manchuria", 180],
    ["Chicken 65", 180],
    ["Chicken Lollipop (6 pcs)", 180],
    ["Chicken 555", 200],
    ["Chilli Prawns", 200],
    ["Prawn 65", 180],
    ["Loose Prawns", 200],
    ["Pepper Prawns", 200],
    ["Apollo Fish", 220],
    ["Chilli Fish", 220],
    ["Chicken Megistic", 200],
    ["Dragon Chicken", 220],
    ["Pepper Chicken", 200],
    ["Chilli Egg", 150]
  ]),

  // SHAWARMA ROLLS
  ...createItems("Shawarmas", [
    ["Regular Chicken Shawarma", 110],
    ["Special Chicken Shawarma", 130],
    ["Peri-Peri Shawarma", 130],
    ["Chips Shawarma", 130],
    ["Cheese Shawarma", 140],
    ["Plate Shawarma", 130]
  ]),

  // TANDOORI & KABABS
  ...createItems("Tandoori & Kababs", [
    ["Arabian Tandoori (Half)", 210],
    ["Arabian Tandoori (Full)", 420],
    ["Hyderabadi Tandoori (Half)", 210],
    ["Hyderabadi Tandoori (Full)", 420],
    ["Malai Tandoori (Half)", 210],
    ["Malai Tandoori (Full)", 420],
    ["Pepper Tandoori (Half)", 210],
    ["Pepper Tandoori (Full)", 420],

    ["Kalmi Joint (1 Pc)", 80],
    ["Kalmi Joint (2 Pcs)", 150],
    ["Kalmi Joint (3 Pcs)", 230],
    ["Kalmi Joint (4 Pcs)", 300],

    ["Tandoori Joint (1 Pc)", 80],
    ["Tandoori Joint (2 Pcs)", 150],
    ["Tandoori Joint (3 Pcs)", 230],
    ["Tandoori Joint (4 Pcs)", 300],

    ["Afghani Leg (1 Pc)", 110],
    ["Afghani Leg (2 Pcs)", 220],

    ["Arabian Wings (5 Pcs)", 160],
    ["Tandoori Wings (5 Pcs)", 160],

    ["Chicken Hyderabadi Kabab (6 Pcs)", 160],
    ["Chicken Arabian Kabab (6 Pcs)", 160],
    ["Chicken Afghani Kabab (6 Pcs)", 160],
    ["Chicken Malai Kabab (5 Pcs)", 160],
    ["Chicken Pepper Kabab (5 Pcs)", 160],

    ["Paneer Kabab", 200],
    ["Mushroom Kabab", 180]
  ]),

  // NOODLES
  ...createItems("Noodles", [
    ["Chicken Noodles", 100],
    ["Double Egg Chicken Noodles", 110],
    ["Egg Noodles", 70],
    ["Double Egg Noodles", 80],
    ["Veg Noodles", 50],
    ["Paneer Noodles", 100],
    ["Mushroom Noodles", 100],
    ["Veg Manchurian Noodles", 100]
  ]),

  // BIRYANI
  ...createItems("Biryani", [
    ["Chicken Dum Biryani", 140],
    ["Chicken Fry Biryani", 150],
    ["Chicken Lollipop Biryani", 220],
    ["Chicken 65 Biryani", 220],
    ["Chicken Mughlai Biryani", 230],
    ["Special Chicken Biryani", 250],
    ["Prawns Biryani", 220],
    ["Fish Biryani", 220]
  ]),

  // INDIAN CURRIES
  ...createItems("Indian Curries", [
    ["Chicken Butter Masala", 200],
    ["Chicken Mughalai Curry", 220],
    ["Chicken B/L Curry", 200],
    ["Tandoori Chicken Masala", 280],
    ["Chicken Tikka Masala", 220],
    ["Kalmi Masala", 220],
    ["Prawns Curry", 220],
    ["Fish Curry", 220],

    ["Panner Curry", 200],
    ["Panner Butter Masala", 200],
    ["Kaju Panner", 250],
    ["Mutton Panner", 220],
    ["Mushroom Curry", 200],
    ["Kaju Mushroom", 250],
    ["Mutton Mushroom", 220],
    ["Mixed Veg Curry", 250]
  ]),

  // FRIED RICE
  ...createItems("Fried Rice", [
    ["Chicken Fried Rice", 140],
    ["Double Egg Chicken Fried Rice", 150],
    ["Egg Fried Rice", 110],
    ["Double Egg Fried Rice", 120],
    ["Special Chicken Fried Rice", 220],
    ["Veg Fried Rice", 100],
    ["Panner Fried Rice", 140],
    ["Mushroom Fried Rice", 140],
    ["Babycorn Fried Rice", 140]
  ])
];
