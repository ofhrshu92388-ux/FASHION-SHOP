/* Europe shared browser data store. Data is intentionally local to this browser. */
(function () {
  "use strict";

  const KEYS = {
    products: "europe_products",
    brands: "europe_brands",
    categories: "europe_categories",
    orders: "europe_orders",
    customers: "europe_customers",
    coupons: "europe_coupons",
    banners: "europe_banners",
    settings: "europe_settings",
    reviews: "europe_reviews",
    inventory: "europe_inventory"
  };
  const images = [
    "https://fashionmagazine.mblycdn.com/fm/resized/2025/06/w2400/Milano-m-str-S26-0368.jpg",
    "https://www.otaa.com/cdn/shop/files/photo_92.jpg?v=1782232463&width=1100",
    "https://www.otaa.com/cdn/shop/files/photo_150.jpg?v=1782232073&width=1100",
    "https://www.otaa.com/cdn/shop/files/hero-bf-c3.jpg?v=1793782610&width=2560",
    "https://www.otaa.com/cdn/shop/files/photo_1.jpg?v=1782235767&width=1100",
    "https://www.cdnensemble.xyz/pub/media/catalog/product/cache/391a5e1abf666a8c41861a6cd6227bf9/1/8/181024an41-1.jpg",
    "https://www.littletags.com/cdn/shop/files/winter-edit.jpg?v=1794463275&width=3600",
    "https://cdn.shopify.com/s/files/1/0182/8937/files/Walk-the-talk_tommy-ton-trunk-archive-0_large.jpg?v=1584599506"
  ];
  const legacyProducts = [
    ["Reid & Taylor","Wool Tailored Blazer","Outerwear",18999,24999,24,0,"Men"],
    ["Linen Club","Classic Linen Shirt","Shirts",3999,4999,20,1,"Men"],
    ["Calvin Klein","Essential Crew T-Shirt","T-Shirts",2499,2999,17,2,"Men"],
    ["Arvind","Slim Fit Chino Trousers","Trousers",4499,5999,25,3,"Men"],
    ["Tommy Hilfiger","Textured Cotton Shirt","Shirts",5799,6999,17,4,"Men"],
    ["Boss","Premium Wool Overcoat","Outerwear",32999,39999,18,5,"Men"],
    ["Ralph Lauren","Pique Polo T-Shirt","T-Shirts",6999,7999,13,6,"Men"],
    ["Vitale Barberis Canonico","Italian Wool Trousers","Trousers",14999,19999,25,7,"Men"],
    ["Siyaram's","Printed Resort Shirt","Shirts",2999,3999,25,2,"Men"],
    ["Hugo","Relaxed Hooded Sweatshirt","T-Shirts",7999,9999,20,5,"Men"],
    ["OCM","Double-Breasted Jacket","Outerwear",21999,27999,21,0,"Men"],
    ["Cadini","Tailored Formal Trousers","Trousers",6499,7999,19,3,"Men"],
    ["Mango","Satin Wrap Dress","Dresses",8499,9999,15,6,"Women"],
    ["Only","Printed Midi Dress","Dresses",3999,4999,20,7,"Women"],
    ["Vero Moda","Tailored Belted Blazer","Outerwear",8999,11999,25,0,"Women"],
    ["Tommy Hilfiger","Essential Cotton Shirt","Shirts",5999,6999,14,1,"Women"],
    ["United Colors","Printed Cotton Dress","Dresses",2499,2999,17,6,"Kids"],
    ["Tommy Hilfiger","Kids Polo T-Shirt","T-Shirts",2999,3499,14,2,"Kids"],
    ["Ralph Lauren","Classic Cotton Shirt","Shirts",4499,5499,18,1,"Kids"],
    ["Boss","Junior Puffer Jacket","Outerwear",7999,9999,20,5,"Kids"]
  ];
  const menuData = {
    Men: [["All That's New",["Clothing","Footwear","Accessories","Europe GLOBAL","Plus Size","Night & Loungewear","Grooming","Winter Wear"]],["Winter Wear",["Blazers & Waistcoats","Jackets & Coats","Sweaters & Cardigans","Sweatshirts & Hoodie"]],["Western Wear",["Jeans","Shirts","Shorts & 3/4ths","Suit Sets","Track Pants","Tracksuits","Trousers & Pants","Tshirts"]],["Footwear",["Boots","Casual Shoes","Flip Flops & Slippers","Formal Shoes","Sandals","Sneakers","Sports Shoes","Birkenstock"]],["Ethnic Wear",["Ethnic Jackets","Ethnic Suit Sets","Kurtas","Pyjamas & Churidars","Sherwani Sets","Stoles"]],["Accessories",["Backpacks","Belts","Caps & Hats","Luggage & Trolley Bags","Perfumes & Colognes","Socks","Sunglasses","Wallets","Watches"]],["Innerwear",["Boxers","Briefs","Pyjamas","Thermal Wear","Trunks"]],["Fashion Jewellery",["Bracelets & Kadas","Chains","Cufflinks & Tiepins","Earrings","Rings"]],["Gadgets",["Smart Wearables","Fitness Gadgets","Headphones","Speakers"]]],
    Women: [["All That's New",["Clothing","Footwear","Accessories","Europe GLOBAL","Curve Size","Night & Loungewear","Beauty","Athleisure","Winterwear"]],["Winterwear",["Blazers & Waistcoats","Jackets & Coats","Sweaters & Cardigans","Sweatshirts & Hoodies"]],["Western Wear",["Dresses","Jeans & Jeggings","Tops","Trousers & Pants","Tshirts","Track Pants","Shirts","Leggings","Co-Ord Sets"]],["Ethnic Wear",["Co-Ord Sets","Dresses & Gowns","Kurta Suit Sets","Kurta-Bottom Set","Kurtas","Kurtis & Tunics","Lehenga Choli Sets","Salwars & Churidars","Sarees"]],["Footwear",["Boots","Casual Shoes","Flip Flops & Slipper","Sandals","Sneakers","Sports Shoes","Birkenstock"]],["Accessories",["Backpacks","Belts","Caps & Hats","Clutches & Wristlets","Handbags","Shawls & Wraps","Socks & Stockings","Stoles & Scarves","Sunglasses","Wallets","Watches"]],["Lingerie & Innerwear",["Bras","Night & Lounge Wear Sets","Night Shirts & Nighties","Panties","Pyjamas & Shorts","Shapewear","Thermal Wear"]],["Jewellery",["Gold And Silver Idols & Coins","Gold And Diamond Jewellery","Silver Jewellery","Fashion Jewellery"]],["Gadgets",["Smart Wearables","Fitness Gadgets","Headphones","Speakers"]]],
    Kids: [["All That's New",["Clothing","Footwear","Accessories","Toys"]],["Shop By Age",["0-2 Years","3-5 Years","6-8 Years","9-12 Years","12 Years And Above"]],["Winterwear",["Jackets & Coats","Jackets & Shrugs","Sweaters & Cardigans","Sweatshirts & Hoodie","Sweatshirts & Jacket"]],["Boys",["Jeans","Shirts","Shorts & 3/4ths","Track Pants","Trousers & Pants","Tshirts"]],["Girls",["Dresses & Frocks","Jeans & Jeggings","Leggings","Tops & Tunics","Tshirts"]],["Infants",["2 Piece-Sets","Dungarees & Playsuit","Rompers & Onesies","Sets","Winterwear"]],["Footwear",["Shoes","Sneakers","Casual Shoes","Sandals","Flip Flops & Slipper","School Shoes"]],["Accessories",["Backpacks","Socks & Stockings","Baby Bed & Furniture","Creative & Educational","BathGroom & Diaper","Sport Games & Equipment"]],["Featured Brands",["ADIDAS KIDS","BUMZEE","GAP KIDS","HELLCAT","HOPSCOTCH","KUCHIPOO","MAX","POINT COVE","PSPEACHES","TRAMPOLINE","U.S. POLO ASSN."]],["Europe Exclusives",["INF FRENDZ","KB TEAM SPIRIT","KG FRENDZ","LEE COOPER","RIO GIRLS","YB DNMX","YOUSTA"]]]
  };
  const typeNames = [...new Set(legacyProducts.map(p => p[2]))];
  const categoryImages = {
    "Shirts": images[1], "T-Shirts": images[2], "Trousers": images[3],
    "Outerwear": images[4], "Dresses": images[6]
  };
  const seedProducts = legacyProducts.map((p, i) => {
    const stock = i === 2 ? 3 : i === 6 ? 0 : 8 + (i % 15);
    const smallStock = Math.floor(stock / 4), mediumStock = Math.floor(stock / 3);
    return {
    id: `prd_${String(i + 1).padStart(4, "0")}`, sku: `EUR-${String(i + 1).padStart(4, "0")}`,
    brand: p[0], name: p[1], type: p[2], category: p[2], audience: p[7],
    description: "", price: p[3], original: p[4], discount: p[5], image: images[p[6]],
    images: [images[p[6]]], stock, stockBySize: { S: smallStock, M: mediumStock, L: stock - smallStock - mediumStock },
    sizes: ["S","M","L","XL"], colors: [], status: "active",
    badges: i < 3 ? ["New Season"] : [], createdAt: new Date().toISOString()
    };
  });
  const brands = [...new Set(seedProducts.map(p => p.brand))].map((name, i) => ({
    id: `br_${i + 1}`, name, logo: "", description: "", status: "active"
  }));
  const categories = [
    ...["Men","Women","Kids"].map((name, i) => ({ id:`aud_${i+1}`, name, kind:"audience", audiences:[name], image: images[i] })),
    ...typeNames.map((name, i) => ({
      id:`cat_${i+1}`, name, kind:"type",
      audiences:[...new Set(seedProducts.filter(p => p.type === name).map(p => p.audience))],
      image: categoryImages[name] || images[i % images.length]
    })),
    ...Object.entries(menuData).flatMap(([audience, groups]) => groups.map(([name, links], i) => ({
      id:`menu_${audience.toLowerCase()}_${i+1}`, name, kind:"menu", audience, links
    })))
  ];
  const customers = [
    {id:"cus_001",name:"Aarav Mehta",email:"aarav@example.com",phone:"+91 98765 43210",status:"Active",address:"Mumbai, Maharashtra"},
    {id:"cus_002",name:"Diya Sharma",email:"diya@example.com",phone:"+91 98765 43211",status:"Active",address:"Delhi, India"},
    {id:"cus_003",name:"Kabir Rao",email:"kabir@example.com",phone:"+91 98765 43212",status:"Active",address:"Bengaluru, Karnataka"},
    {id:"cus_004",name:"Mira Kapoor",email:"mira@example.com",phone:"+91 98765 43213",status:"Active",address:"Pune, Maharashtra"},
    {id:"cus_005",name:"Ishaan Das",email:"ishaan@example.com",phone:"+91 98765 43214",status:"Active",address:"Kolkata, West Bengal"}
  ];
  const orders = Array.from({length:10}, (_, i) => {
    const product = seedProducts[(i * 3) % seedProducts.length], customer = customers[i % customers.length];
    const date = new Date(Date.now() - i * 86400000);
    return {
      id:`ORD-${String(1042-i).padStart(5,"0")}`, date:date.toISOString(),
      customerId:customer.id, customer:customer.name, email:customer.email,
      items:[{productId:product.id,name:product.name,qty:1,price:product.price}],
      total:product.price, paymentMethod:i % 2 ? "UPI" : "Card",
      paymentStatus:i % 4 === 0 ? "Pending" : "Paid",
      status:["Pending","Confirmed","Packed","Shipped","Delivered"][i % 5],
      address:customer.address, trackingNumber:""
    };
  });
  const banners = [
    {id:"ban_1",title:"Euro Style",subtitle:"Discover the new season",image:images[0],link:"category.html?category=Men",audience:"Men",order:1,active:true,placement:"home"},
    {id:"ban_2",title:"Couture",subtitle:"Modern silhouettes, timeless detail",image:images[3],link:"category.html?category=Women",audience:"Women",order:2,active:true,placement:"home"},
    {id:"ban_3",title:"Little Icons",subtitle:"Playful European kidswear",image:images[6],link:"category.html?category=Kids",audience:"Kids",order:3,active:true,placement:"home"},
    {id:"ban_4",title:"Men's Collection",subtitle:"Sharp tailoring and relaxed essentials.",image:images[0],link:"",audience:"Men",order:1,active:true,placement:"category"},
    {id:"ban_5",title:"Women's Collection",subtitle:"Modern silhouettes for every season.",image:images[7],link:"",audience:"Women",order:2,active:true,placement:"category"},
    {id:"ban_6",title:"Kids' Collection",subtitle:"Comfortable, playful European style.",image:images[6],link:"",audience:"Kids",order:3,active:true,placement:"category"}
  ];
  const reviews = seedProducts.slice(0,5).map((p,i)=>({
    id:`rev_${i+1}`,productId:p.id,product:p.name,customer:customers[i%customers.length].name,
    rating:5-(i%2),comment:"Beautiful quality and thoughtful finishing.",status:i===0?"Pending":"Approved",
    date:new Date(Date.now()-i*86400000).toISOString()
  }));

  function read(key) {
    try { return localStorage.getItem(key); }
    catch (error) { throw new Error(`Could not read browser storage: ${error.message}`); }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (error) { throw new Error(`Could not save ${key}: ${error.message}`); }
  }
  function seed(key, value) {
    if (read(key) === null) write(key, value);
  }
  function initialize() {
    seed(KEYS.products, seedProducts);
    seed(KEYS.brands, brands);
    seed(KEYS.categories, categories);
    seed(KEYS.orders, orders);
    seed(KEYS.customers, customers);
    seed(KEYS.coupons, []);
    seed(KEYS.banners, banners);
    seed(KEYS.reviews, reviews);
    seed(KEYS.inventory, []);
    seed(KEYS.settings, {
      storeName:"Europe", logo:"", email:"info@europe.example", phone:"",
      address:"India", currency:"INR", gst:5, lowStock:5,
      shipping:99, freeShippingLimit:2999, demoEmail:"of.hrshu92388@gmail.com",
      demoPassword:"1234", users:[{name:"Europe Admin",email:"of.hrshu92388@gmail.com",role:"Super Admin"}]
    });
    const rawSettings=read(KEYS.settings);
    if(rawSettings!==null){
      let settings;
      try{settings=JSON.parse(rawSettings);}
      catch(error){throw new Error(`Stored settings are invalid JSON: ${error.message}`);}
      if(settings.demoEmail==="admin@europe.com"&&settings.demoPassword==="Europe123!"){
        const oldEmail=settings.demoEmail;
        settings.demoEmail="of.hrshu92388@gmail.com";
        settings.demoPassword="1234";
        settings.users=(settings.users||[]).map(user=>user.email===oldEmail?{...user,email:settings.demoEmail}:user);
        write(KEYS.settings,settings);
      }
    }
  }
  function resolveKey(key) {
    if (Object.values(KEYS).includes(key)) return key;
    if (KEYS[key]) return KEYS[key];
    throw new Error(`Unknown Europe store collection: ${key}`);
  }
  function getAll(key) {
    const raw = read(resolveKey(key));
    if (raw === null) return [];
    try { return JSON.parse(raw); }
    catch (error) { throw new Error(`Stored ${key} data is invalid JSON: ${error.message}`); }
  }
  function getSettings() { return getAll("settings"); }
  function getById(key, id) {
    const storageKey=resolveKey(key);
    if(storageKey===KEYS.settings)return String(id)==="settings"?getSettings():null;
    return getAll(key).find(item => String(item.id) === String(id)) || null;
  }
  function save(key, records) { write(resolveKey(key), records); return records; }
  function add(key, record) {
    if(resolveKey(key)===KEYS.settings){const next={...getSettings(),...record};write(KEYS.settings,next);return next;}
    const records = getAll(key);
    const next = { ...record, id: record.id || nextId(key) };
    if (records.some(item => String(item.id) === String(next.id))) throw new Error(`An item with ID ${next.id} already exists.`);
    records.unshift(next);
    save(key, records);
    return next;
  }
  function update(key, id, patch) {
    if(resolveKey(key)===KEYS.settings){const next={...getSettings(),...patch};write(KEYS.settings,next);return next;}
    const records = getAll(key), index = records.findIndex(item => String(item.id) === String(id));
    if (index < 0) throw new Error(`Could not find ${key} item ${id}.`);
    records[index] = { ...records[index], ...patch, id: records[index].id };
    save(key, records);
    return records[index];
  }
  function remove(key, id) {
    if(resolveKey(key)===KEYS.settings){
      const settings=getSettings();
      if(!(id in settings))throw new Error(`Could not find settings value ${id}.`);
      delete settings[id];write(KEYS.settings,settings);return true;
    }
    const records = getAll(key), next = records.filter(item => String(item.id) !== String(id));
    if (records.length === next.length) throw new Error(`Could not find ${key} item ${id}.`);
    save(key, next);
    return true;
  }
  function nextId(key) {
    if(resolveKey(key)===KEYS.settings)return "settings";
    const prefix = ({products:"prd",brands:"br",categories:"cat",orders:"ORD",customers:"cus",coupons:"cpn",banners:"ban",reviews:"rev",inventory:"inv"})[key] || "item";
    const current = getAll(key).reduce((max, item) => {
      const n = Number(String(item.id).match(/(\d+)$/)?.[1] || 0);
      return Math.max(max, n);
    }, 0);
    return `${prefix}_${String(current + 1).padStart(4, "0")}`;
  }
  function reset() {
    Object.values(KEYS).forEach(key => {
      try { localStorage.removeItem(key); }
      catch (error) { throw new Error(`Could not reset ${key}: ${error.message}`); }
    });
    initialize();
  }
  initialize();
  window.EuropeStore = Object.freeze({ KEYS, getAll, getById, add, update, remove, nextId, save, getSettings, reset });
})();
