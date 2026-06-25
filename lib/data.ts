export const restaurant = {
  name: "Masoom's Café",
  tagline: "Sweet and Savory",
  address1: "Metro Station, Bosan Rd, Osmanabad Gulgasht Colony, Multan",
  address2: "Shopping Arcade DHA, Multan",
  phone1: "0300 0274844",
  phone2: "0333 0274744",
  email: "masoomscafemultan@gmail.com",
  hours: "10:00 AM – 2:00 AM",
  instagram: "https://instagram.com/masoomscafemultan",
  facebook: "https://facebook.com/Masooms.mux",
}

export type CartItem = { id: number; name: string; price: number; quantity: number }

export const featured = [
  { id:1, name:"Mushroom Steak", tag:"Most Loved", price:"Rs 1,299", priceNum:1299, description:"Tender chicken steak topped with creamy mushroom sauce — Multan's favourite", imgQuery:"mushroom cream sauce chicken steak" },
  { id:2, name:"Lotus Cheesecake", tag:"Must Try", price:"Rs 699", priceNum:699, description:"Creamy decadent cheesecake with lotus biscoff topping", imgQuery:"lotus biscoff cheesecake slice" },
  { id:3, name:"Sicilian Pizza", tag:"Top Rated", price:"Rs 999", priceNum:999, description:"Well-balanced flavours on a soft yet crispy stone-baked crust", imgQuery:"sicilian pizza crispy" },
  { id:4, name:"Cappuccino", tag:"Café Classic", price:"Rs 549", priceNum:549, description:"Rich, creamy coffee topped with velvety froth — perfect any time", imgQuery:"cappuccino coffee art latte" },
]

export const menuCategories = [
  {
    category: "Appetizers", emoji: "🍗",
    items: [
      { id:101, name:"Aleezy Buffalo Wings", price:"Rs 759", priceNum:759, description:"Spicy buffalo wings tossed in a rich sauce", imgQuery:"buffalo wings spicy sauce" },
      { id:102, name:"Dynamite Shrimps", price:"Rs 799", priceNum:799, description:"Succulent shrimp in a spicy sauce with fries", imgQuery:"dynamite shrimp spicy" },
      { id:103, name:"Dynamite Wings", price:"Rs 759", priceNum:759, description:"Crispy wings in a fiery sauce, bold flavour", imgQuery:"crispy chicken wings fiery" },
      { id:104, name:"Finger Chicken", price:"Rs 749", priceNum:749, description:"Crispy chicken strips with fries and garlic mayo", imgQuery:"chicken strips crispy golden" },
      { id:105, name:"Fish & Chips", price:"Rs 949", priceNum:949, description:"Battered fish with crispy fries and tartar sauce", imgQuery:"fish and chips tartar" },
      { id:106, name:"Fried Prawns", price:"Rs 949", priceNum:949, description:"Crispy fried prawns with golden fries and tartar", imgQuery:"fried prawns golden crispy" },
      { id:107, name:"Pizza Loaded Fries", price:"Rs 999", priceNum:999, description:"Fries topped with cheese, pepperoni, and pizza sauce", imgQuery:"loaded pizza fries cheese" },
      { id:108, name:"Sea Basket", price:"Rs 999", priceNum:999, description:"Mixed crispy seafood with tangy mushroom sauce", imgQuery:"seafood basket fried" },
      { id:109, name:"Stuffed Chicken Tenderloins", price:"Rs 999", priceNum:999, description:"Chicken filled with jalapeño cheese, herbs and fries", imgQuery:"stuffed chicken tenderloin jalapeno" },
      { id:110, name:"Critter Crunch", price:"Rs 529", priceNum:529, description:"Crispy fried bites with tangy garlic mayo", imgQuery:"crispy chicken bites garlic mayo" },
    ]
  },
  {
    category: "Steaks", emoji: "🥩",
    items: [
      { id:201, name:"Mushroom Steak", price:"Rs 1,299", priceNum:1299, description:"Tender steak with creamy mushroom sauce", imgQuery:"mushroom chicken steak cream sauce" },
      { id:202, name:"Napoleon Chicken Steak", price:"Rs 1,199", priceNum:1199, description:"Signature crumbed chicken steak, a café classic", imgQuery:"crumbed chicken steak restaurant" },
      { id:203, name:"Mozzarella Beef Steak", price:"Rs 1,499", priceNum:1499, description:"Juicy beef steak topped with melted mozzarella", imgQuery:"mozzarella beef steak melted" },
      { id:204, name:"Twin Steak", price:"Rs 1,599", priceNum:1599, description:"Two steaks — double the indulgence", imgQuery:"twin chicken steak plate" },
      { id:205, name:"Grilled Chicken Steak", price:"Rs 1,099", priceNum:1099, description:"Perfectly grilled chicken with creamy sauce and sides", imgQuery:"grilled chicken steak creamy" },
      { id:206, name:"Black Pepper Steak", price:"Rs 1,299", priceNum:1299, description:"Bold black pepper sauce over a tender steak", imgQuery:"black pepper chicken steak" },
    ]
  },
  {
    category: "Pizza & Pasta", emoji: "🍕",
    items: [
      { id:301, name:"Sicilian Pizza", price:"Rs 999", priceNum:999, description:"Classic Sicilian with balanced toppings", imgQuery:"sicilian pizza slice restaurant" },
      { id:302, name:"BBQ Chicken Pizza", price:"Rs 1,099", priceNum:1099, description:"Smoky BBQ chicken with mozzarella", imgQuery:"bbq chicken pizza" },
      { id:303, name:"Pepperoni Pizza", price:"Rs 1,099", priceNum:1099, description:"Loaded with pepperoni and stretchy cheese", imgQuery:"pepperoni pizza loaded" },
      { id:304, name:"Alfredo Pasta", price:"Rs 849", priceNum:849, description:"Rich creamy Alfredo sauce with fettuccine", imgQuery:"alfredo pasta creamy fettuccine" },
      { id:305, name:"Penne Arrabbiata", price:"Rs 799", priceNum:799, description:"Spicy tomato penne — simple and satisfying", imgQuery:"penne arrabbiata spicy tomato" },
      { id:306, name:"Lasagna", price:"Rs 999", priceNum:999, description:"Classic layered lasagna with béchamel", imgQuery:"lasagna baked cheese" },
    ]
  },
  {
    category: "Burgers & Sandwiches", emoji: "🍔",
    items: [
      { id:401, name:"Classic Beef Burger", price:"Rs 749", priceNum:749, description:"Juicy beef patty with fresh toppings and fries", imgQuery:"classic beef burger fries" },
      { id:402, name:"Zinger Burger", price:"Rs 699", priceNum:699, description:"Crispy zinger chicken burger with spicy mayo", imgQuery:"zinger chicken burger crispy" },
      { id:403, name:"Club Sandwich", price:"Rs 649", priceNum:649, description:"Triple-decker toasted club with fries", imgQuery:"club sandwich triple decker" },
      { id:404, name:"Chicken Tikka Sandwich", price:"Rs 699", priceNum:699, description:"Tikka marinated chicken in a toasted sandwich", imgQuery:"chicken tikka sandwich toasted" },
      { id:405, name:"Beef Burger Deluxe", price:"Rs 899", priceNum:899, description:"Loaded deluxe beef burger with special sauce", imgQuery:"deluxe beef burger loaded" },
    ]
  },
  {
    category: "Chinese", emoji: "🥢",
    items: [
      { id:501, name:"Chicken Manchurian", price:"Rs 849", priceNum:849, description:"Chicken in a spicy tangy Manchurian gravy", imgQuery:"chicken manchurian gravy" },
      { id:502, name:"Chicken Chowmein", price:"Rs 649", priceNum:649, description:"Stir-fried noodles with chicken and vegetables", imgQuery:"chicken chow mein noodles" },
      { id:503, name:"Fried Rice", price:"Rs 599", priceNum:599, description:"Wok-tossed rice with egg, chicken and veg", imgQuery:"fried rice egg chicken" },
      { id:504, name:"Spring Rolls", price:"Rs 449", priceNum:449, description:"Crispy golden spring rolls with sweet chilli", imgQuery:"spring rolls crispy golden" },
    ]
  },
  {
    category: "Desserts", emoji: "🍰",
    items: [
      { id:601, name:"Lotus Cheesecake", price:"Rs 699", priceNum:699, description:"Creamy cheesecake with lotus biscoff topping", imgQuery:"lotus biscoff cheesecake" },
      { id:602, name:"Chocolate Fudge Cake", price:"Rs 549", priceNum:549, description:"Soft, sinking chocolate fudge — pure indulgence", imgQuery:"chocolate fudge cake slice" },
      { id:603, name:"Red Velvet Cake", price:"Rs 549", priceNum:549, description:"Classic red velvet with cream cheese frosting", imgQuery:"red velvet cake slice" },
      { id:604, name:"Brownie", price:"Rs 449", priceNum:449, description:"Fudgy warm brownie — often served with ice cream", imgQuery:"chocolate brownie warm fudgy" },
      { id:605, name:"Choco Lava Cake", price:"Rs 499", priceNum:499, description:"Warm molten centre chocolate cake", imgQuery:"molten lava chocolate cake" },
      { id:606, name:"Tiramisu", price:"Rs 599", priceNum:599, description:"Classic Italian tiramisu with mascarpone", imgQuery:"tiramisu coffee dessert" },
    ]
  },
  {
    category: "Coffee & Hot Drinks", emoji: "☕",
    items: [
      { id:701, name:"Cappuccino", price:"Rs 549", priceNum:549, description:"Rich espresso with creamy frothy milk", imgQuery:"cappuccino coffee art cup" },
      { id:702, name:"Café Latte", price:"Rs 549", priceNum:549, description:"Smooth espresso with velvety steamed milk", imgQuery:"cafe latte art steamed milk" },
      { id:703, name:"Flavored Latte", price:"Rs 549", priceNum:549, description:"Latte with your choice of flavour", imgQuery:"flavored latte vanilla caramel" },
      { id:704, name:"Hot Chocolate", price:"Rs 549", priceNum:549, description:"Rich cocoa with steamed milk and whipped cream", imgQuery:"hot chocolate whipped cream mug" },
      { id:705, name:"Americano", price:"Rs 399", priceNum:399, description:"Bold espresso with hot water", imgQuery:"americano coffee black cup" },
      { id:706, name:"Green Tea", price:"Rs 249", priceNum:249, description:"Soothing cup of premium green tea", imgQuery:"green tea cup soothing" },
    ]
  },
  {
    category: "Cold Beverages", emoji: "🥤",
    items: [
      { id:801, name:"Chocolate Shake", price:"Rs 499", priceNum:499, description:"Decadent chocolate shake with rich chocolate syrup", imgQuery:"chocolate milkshake thick" },
      { id:802, name:"Caramel Cold Coffee", price:"Rs 549", priceNum:549, description:"Sweet creamy cold coffee with caramel drizzle", imgQuery:"caramel cold coffee iced" },
      { id:803, name:"Hazelnut Cold Coffee", price:"Rs 549", priceNum:549, description:"Cold coffee infused with rich hazelnut", imgQuery:"hazelnut cold coffee iced" },
      { id:804, name:"Mango Shake", price:"Rs 499", priceNum:499, description:"Thick creamy mango milkshake", imgQuery:"mango milkshake thick creamy" },
      { id:805, name:"Iced Latte", price:"Rs 499", priceNum:499, description:"Classic latte served chilled over ice", imgQuery:"iced latte glass cold" },
      { id:806, name:"Kit-Kat Shake", price:"Rs 549", priceNum:549, description:"Indulgent Kit-Kat blended shake", imgQuery:"kitkat milkshake dessert drink" },
    ]
  },
  {
    category: "Mocktails", emoji: "🍹",
    items: [
      { id:901, name:"Blue Lagoon", price:"Rs 499", priceNum:499, description:"Refreshing blue curacao mocktail with citrus", imgQuery:"blue lagoon mocktail cocktail" },
      { id:902, name:"Strawberry Lemonade", price:"Rs 449", priceNum:449, description:"Fresh strawberry and lemon blend", imgQuery:"strawberry lemonade pink drink" },
      { id:903, name:"Passion Fruit Mocktail", price:"Rs 499", priceNum:499, description:"Tropical passion fruit mocktail", imgQuery:"passion fruit mocktail tropical" },
      { id:904, name:"Virgin Mojito", price:"Rs 449", priceNum:449, description:"Minty lime mocktail — cool and refreshing", imgQuery:"virgin mojito mint lime" },
    ]
  },
  {
    category: "Soups & Salads", emoji: "🥗",
    items: [
      { id:1001, name:"Chicken Corn Soup", price:"Rs 499", priceNum:499, description:"Creamy soup with chicken and sweet corn", imgQuery:"chicken corn soup bowl" },
      { id:1002, name:"Hot & Sour Soup", price:"Rs 499", priceNum:499, description:"Spicy tangy broth with vegetables", imgQuery:"hot sour soup bowl" },
      { id:1003, name:"Caesar Salad", price:"Rs 649", priceNum:649, description:"Crisp romaine with caesar dressing and croutons", imgQuery:"caesar salad romaine croutons" },
      { id:1004, name:"Coleslaw", price:"Rs 299", priceNum:299, description:"Fresh creamy coleslaw side", imgQuery:"creamy coleslaw side dish" },
    ]
  },
]
