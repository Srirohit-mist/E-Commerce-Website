import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client safely
let ai = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("Gemini AI client successfully active on server.");
  } catch (err) {
    console.warn("Could not load Gemini API Client:", err);
  }
}

// Ensure database folder and products JSON file exist
const DATA_DIR = path.join(process.cwd(), "data");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");

// Generate deterministic real consumer products to fill exactly 800 items (100 per category)
function createSciFiCatalog() {
  console.log(
    "Starting procedural retail product directory compilation... (800 target items)",
  );
  const baseProducts = [
    // Electronics: 10 items (Earpods, Phones, Laptops)
    {
      title: "Apple AirPods Pro 2nd Gen Wireless Earpods",
      brand: "Apple",
      category: "Electronics",
      description:
        "MagSafe charging case, USB-C capability, 2x more Active Noise Cancelling efficiency compared to predecessor, personalized immersive spatial audio, adaptive auditory pass-through, and up to 6 hours of high-fidelity listening time.",
      price: 24900,
      imageUrl:
        "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800&auto=format&fit=crop&q=80",
      tags: [
        "earpods",
        "apple",
        "airpods",
        "audio",
        "wireless",
        "anc",
        "electronics",
      ],
    },
    {
      title: "Sony WF-1000XM5 Truly Wireless Earpods",
      brand: "Sony",
      category: "Electronics",
      description:
        "Cutting-edge dynamic driver, custom integrated V2 processor, and multi-sensor noise canceling. Bone conduction sensors and AI noise isolation, delivering the absolute clearest wireless call quality.",
      price: 23990,
      imageUrl:
        "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80",
      tags: [
        "earpods",
        "sony",
        "earbuds",
        "audio",
        "wireless",
        "anc",
        "electronics",
      ],
    },
    {
      title: "Samsung Galaxy Buds2 Pro Active Earpods",
      brand: "Samsung",
      category: "Electronics",
      description:
        "Revolutionary spatialized audio ear capsules with custom sound calibration. High-end comfort tips, customized fit bands, and up to 24 hours of total battery runtime with charging case.",
      price: 19990,
      imageUrl:
        "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=800&auto=format&fit=crop&q=80",
      tags: [
        "earpods",
        "samsung",
        "earbuds",
        "audio",
        "wireless",
        "anc",
        "electronics",
      ],
    },
    {
      title: "OnePlus Buds Pro 2 Atmospheric Earpods",
      brand: "OnePlus",
      category: "Electronics",
      description:
        "MelodyBoost dual co-axial drivers created with Dynaudio. Integrated real-time smart spatial acoustics, hi-res audio streaming, and ultra-low 48ms latency gaming response module.",
      price: 11999,
      imageUrl:
        "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=800&auto=format&fit=crop&q=80",
      images: [
        "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1631857455684-a54a2f03665f?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1588449668365-d15e397f6787?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1627989380654-22d73be1432f?w=800&auto=format&fit=crop&q=80",
      ],
      tags: [
        "earpods",
        "oneplus",
        "earbuds",
        "audio",
        "wireless",
        "electronics",
      ],
    },
    {
      title: "iPhone 15 Pro Max Titanium Smartphone",
      brand: "Apple",
      category: "Electronics",
      description:
        "Featuring a strong and lightweight aerospace-grade titanium design with textured matte-glass back. Powered by the groundbreaking A17 Pro chip, custom Pro camera system with 5x telephoto optical zoom.",
      price: 159900,
      imageUrl:
        "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&auto=format&fit=crop&q=80",
      tags: [
        "phones",
        "iphone",
        "apple",
        "mobile",
        "smartphone",
        "ios",
        "electronics",
      ],
    },
    {
      title: "Samsung Galaxy S24 Ultra Flagship Smartphone",
      brand: "Samsung",
      category: "Electronics",
      description:
        "Premium Android smartphone with Titanium exterior and integrated S-Pen. Powered by Snapdragon 8 Gen 3, revolutionary Galaxy AI tools, and 200MP camera system with advanced 100x Zoom.",
      price: 129999,
      imageUrl:
        "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&auto=format&fit=crop&q=80",
      tags: [
        "phones",
        "samsung",
        "galaxy",
        "mobile",
        "smartphone",
        "android",
        "electronics",
      ],
    },
    {
      title: "Google Pixel 8 Pro Intelligent Camera Phone",
      brand: "Google",
      category: "Electronics",
      description:
        "The advanced phone engineered by Google. Powered by Google Tensor G3, full pro camera system with Best Take, Audio Magic Eraser, and up to 7 years of direct OS updates and security patches.",
      price: 106999,
      imageUrl:
        "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80",
      tags: [
        "phones",
        "google",
        "pixel",
        "mobile",
        "smartphone",
        "android",
        "camera",
        "electronics",
      ],
    },
    {
      title: "OnePlus 12 Ultra Fluid AMOLED Smartphone",
      brand: "OnePlus",
      category: "Electronics",
      description:
        "Elite 4th-Gen Hasselblad camera system. Powered by Snapdragon 8 Gen 3 with 16GB LPDDR5X RAM, incredible 100W SuperVOOC rapid charging, and buttery smooth 120Hz 2K screen alignment.",
      price: 64999,
      imageUrl:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80",
      tags: [
        "phones",
        "oneplus",
        "mobile",
        "smartphone",
        "android",
        "electronics",
      ],
    },
    {
      title: "Apple MacBook Pro 14 Silicon Laptop",
      brand: "Apple",
      category: "Electronics",
      description:
        "Powerhouse notebook built on state-of-the-art M3 Max chip. High-contrast Liquid Retina XDR display with up to 22 hours of battery life, dual fan cooling system, and studio-quality 1080p webcam setup.",
      price: 249900,
      imageUrl:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80",
      tags: [
        "laptops",
        "macbook",
        "apple",
        "computer",
        "notebook",
        "electronics",
      ],
    },
    {
      title: "ASUS ROG Zephyrus G14 Gaming Laptop",
      brand: "ASUS",
      category: "Electronics",
      description:
        "Ultraportable 14-inch gaming laptop with Ryzen 9 processor and NVIDIA GeForce RTX 4070. Boasts a 120Hz ROG Nebula OLED display, advanced vapor chamber thermal design, and subtle customizable backlighting.",
      price: 189990,
      imageUrl:
        "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&auto=format&fit=crop&q=80",
      tags: [
        "laptops",
        "asus",
        "rog",
        "gaming",
        "laptop",
        "rtx",
        "electronics",
      ],
    },

    // Fashion: 10 items (Clothes, Bags)
    {
      title: "Levi's Original Denim Trucker Jacket",
      brand: "Levi's",
      category: "Fashion",
      description:
        "The original jean jacket since 1967. Durable 100% cotton structure featuring front button closure, classic dual chest pockets, and standard waist adjusters for the timeless street style.",
      price: 4599,
      imageUrl:
        "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&auto=format&fit=crop&q=80",
      tags: ["clothes", "jacket", "levis", "denim", "jean", "fashion"],
    },
    {
      title: "Nike Windrunner Outerwear Jacket",
      brand: "Nike",
      category: "Fashion",
      description:
        "Defeat light showers and wind gusts in Nike's signature Windrunner silhouette. Boasts breathable lightweight woven materials, classic chevron front lines, and water-repellent finishing details.",
      price: 6999,
      imageUrl:
        "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&auto=format&fit=crop&q=80",
      tags: [
        "clothes",
        "nike",
        "jacket",
        "windbreaker",
        "sportswear",
        "fashion",
      ],
    },
    {
      title: "Adidas Originals French Terry Hoodie",
      brand: "Adidas",
      category: "Fashion",
      description:
        "Iconic pullover sweatshirt crafted with heavy-duty French terry fleece. Features a drawstring adjustable hood, roomy kangaroo pouch, and the big bold Adidas logo screen-printed upfront.",
      price: 5499,
      imageUrl:
        "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&auto=format&fit=crop&q=80",
      tags: ["clothes", "adidas", "hoodie", "sweatshirt", "fleece", "fashion"],
    },
    {
      title: "Tommy Hilfiger Organic Cotton Polo Shirt",
      brand: "Tommy Hilfiger",
      category: "Fashion",
      description:
        "Slim fit standard polo shirt woven with pure certified organic cotton. Features classic two-button placket, embroidered signature flag on the chest, and ribbed cuffs for high-end casual style.",
      price: 3999,
      imageUrl:
        "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800&auto=format&fit=crop&q=80",
      tags: ["clothes", "polo", "tommy", "shirt", "casual", "fashion"],
    },
    {
      title: "Levi's 511 Slim Fit Men's Blue Jeans",
      brand: "Levi's",
      category: "Fashion",
      description:
        "The classic modern slim-fit jeans with room to move. Cut close to the body, these jeans are a great alternative to skinny jeans, featuring 5-pocket styling and signature leather patch.",
      price: 2999,
      imageUrl:
        "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&auto=format&fit=crop&q=80",
      tags: ["clothes", "jeans", "levis", "denim", "pants", "fashion"],
    },
    {
      title: "Zara Double-Breasted Camel Wool Coat",
      brand: "Zara",
      category: "Fashion",
      description:
        "Exquisite double-breasted wool-blend coat featuring a lapel collar, long sleeves, front flap pockets, and button fastenings. Adds a class-apart sophistication to any winter ensemble.",
      price: 8990,
      imageUrl:
        "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80",
      tags: ["clothes", "wool", "coat", "jacket", "trench", "zara", "fashion"],
    },
    {
      title: "Bellroy Classic Water-Resistant Daily Backpack 20L",
      brand: "Bellroy",
      category: "Fashion",
      description:
        "An urban daily companion built for modern commuters. Integrated protective laptop sleeve up to 15 inches, custom contoured shoulder straps, hidden top access zip pocket, and water-resistant technical backing fabrics.",
      price: 14500,
      imageUrl:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80",
      tags: [
        "bags",
        "backpack",
        "bellroy",
        "commute",
        "travel",
        "rucksack",
        "fashion",
      ],
    },
    {
      title: "Peak Design Everyday Camera Messenger Bag 13L",
      brand: "Peak Design",
      category: "Fashion",
      description:
        "Award-winning daily messenger bag designed for photographers, travelers, and tech creators. Configurable FlexFold dividers, weatherproof 400D nylon outer shell, and MagLatch hardware system.",
      price: 21900,
      imageUrl:
        "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=800&auto=format&fit=crop&q=80",
      tags: ["bags", "peakdesign", "messenger", "camera", "tech", "fashion"],
    },
    {
      title: "Herschel Heritage Mountie Travel Backpack",
      brand: "Herschel",
      category: "Fashion",
      description:
        "Signature mountaineer silhouette with modernized functional details. Internal signature red-striped liner fabric, custom magnetic strap closures with metal pin clips, and front pocket organizer.",
      price: 9999,
      imageUrl:
        "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80",
      tags: ["bags", "herschel", "backpack", "travel", "hiking", "fashion"],
    },
    {
      title: "Samsonite Omni Expandable Suitcase Case",
      brand: "Samsonite",
      category: "Fashion",
      description:
        "Scratch-resistant polycarbonate luggage designed to endure the roughest travels. Full 360 spinner wheel bearings, integrated TSA secure combination locks, and expandable zipper tracks.",
      price: 11500,
      imageUrl:
        "https://images.unsplash.com/photo-1560072810-1cffb09faf0f?w=800&auto=format&fit=crop&q=80",
      tags: ["bags", "samsonite", "luggage", "travel", "suitcase", "fashion"],
    },

    // Gaming: 10 items
    {
      title: "Sony PlayStation 5 PS5 Slim Console",
      brand: "Sony",
      category: "Gaming",
      description:
        "Next-generation slim console loaded with immersive ultra-high-speed SSD data storage, integrated 4K Blu-ray drive, custom 3D Tempest audio, and responsive DualSense haptic controllers.",
      price: 54990,
      imageUrl:
        "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&auto=format&fit=crop&q=80",
      tags: ["gaming", "sony", "playstation", "ps5", "console", "game"],
    },
    {
      title: "Nintendo Switch OLED Model Handheld",
      brand: "Nintendo",
      category: "Gaming",
      description:
        "Beautiful 7-inch OLED panel with deep blacks and vibrant colors. Featuring a wide adjustable kickstand, stable dock with wired LAN port, and ergonomic drift-free Joy-Con controllers.",
      price: 32500,
      imageUrl:
        "https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=800&auto=format&fit=crop&q=80",
      tags: ["gaming", "nintendo", "switch", "handheld", "console", "game"],
    },
    {
      title: "Steam Deck OLED Handheld Gaming PC",
      brand: "Valve",
      category: "Gaming",
      description:
        "A real high-end PC gaming deck in your palms. Integrated beautiful HDR OLED display, custom AMD APU, complete console controls, and SteamOS dashboard to play PC game libraries.",
      price: 59999,
      imageUrl:
        "https://images.unsplash.com/photo-1627856013091-fed6e4e30025?w=800&auto=format&fit=crop&q=80",
      tags: ["gaming", "steamdeck", "valve", "handheld", "console", "pc"],
    },
    {
      title: "Xbox Series X Custom Carbon Console",
      brand: "Microsoft",
      category: "Gaming",
      description:
        "The fastest, most powerful Xbox console ever. Enjoy true 4K gaming at up to 120 FPS, backed by 12 teraflops of raw processing speed and custom 1TB NVMe high performance SSD.",
      price: 49990,
      imageUrl:
        "https://images.unsplash.com/photo-1605901309584-818e25960a8f?w=800&auto=format&fit=crop&q=80",
      tags: ["gaming", "xbox", "microsoft", "console", "game"],
    },
    {
      title: "Razer DeathAdder V3 Pro Wireless Mouse",
      brand: "Razer",
      category: "Gaming",
      description:
        "Ultra-lightweight ergonomic wireless gaming mouse. Armed with Razer Focus Pro 30K Optical Sensor and 3rd Generation Optical Switches with zero double-click issues.",
      price: 12999,
      imageUrl:
        "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80",
      tags: ["gaming", "razer", "mouse", "wireless", "accessory"],
    },
    {
      title: "SteelSeries Apex Pro Mechanical Keyboard",
      brand: "SteelSeries",
      category: "Gaming",
      description:
        "The world's fastest mechanical keyboard featuring adjustable OmniPoint 2.0 switches. Custom RGB illumination, integrated OLED smart display, and durable aircraft-grade aluminum alloy body.",
      price: 18999,
      imageUrl:
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80",
      tags: ["gaming", "steelseries", "keyboard", "mechanical", "rgb"],
    },
    {
      title: "ASUS ROG Swift 27-inch 240Hz Monitor",
      brand: "ASUS",
      category: "Gaming",
      description:
        "State-of-the-art 27-inch WQHD gaming monitor with blazingly fast 240Hz refresh rate and 1ms response time. Features ASUS Extreme Low Motion Blur and G-SYNC compatibility.",
      price: 45990,
      imageUrl:
        "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80",
      tags: ["gaming", "asus", "monitor", "display", "240hz"],
    },
    {
      title: "HyperX Cloud Alpha Wireless Headset",
      brand: "HyperX",
      category: "Gaming",
      description:
        "First wireless gaming headset with staggering, massive up to 300 hours of battery life. Dual chamber drivers deliver highly detailed audio separation for tactical advantage.",
      price: 14999,
      imageUrl:
        "https://images.unsplash.com/photo-1544256718-3bcf237f3974?w=800&auto=format&fit=crop&q=80",
      tags: ["gaming", "hyperx", "headset", "audio", "wireless"],
    },
    {
      title: "Secretlab TITAN Evo Gaming Chair",
      brand: "Secretlab",
      category: "Gaming",
      description:
        "Award-winning ergonomic gaming chair fitted with proprietary Pebble seat base and integrated 4-way L-ADAPT lumbar support. Wrapped in premium leatherette upholstery.",
      price: 39990,
      imageUrl:
        "https://images.unsplash.com/photo-1598550476439-6847785fce6e?w=800&auto=format&fit=crop&q=80",
      tags: ["gaming", "chair", "secretlab", "ergonomic", "furniture"],
    },
    {
      title: "Elgato Stream Deck MK.2 Control Pad",
      brand: "Elgato",
      category: "Gaming",
      description:
        "Streamline your setup with 15 customizable LCD keys to trigger infinite actions. Perfect for live broadcasters, video editors, and power users seeking single-touch digital workflows.",
      price: 12499,
      imageUrl:
        "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800&auto=format&fit=crop&q=80",
      tags: ["gaming", "elgato", "streamdeck", "controller", "accessory"],
    },

    // Smart Home: 10 items
    {
      title: "Amazon Echo Dot 5th Gen Alexa Speaker",
      brand: "Amazon",
      category: "Smart Home",
      description:
        "Smart compact speaker with Alexa voice assistant. Detailed LED clock display, vibrant sound acoustics with deeper bass response, and integrated motion and temperature sensors.",
      price: 5499,
      imageUrl:
        "https://images.unsplash.com/photo-1543512214-318c7553f230?w=800&auto=format&fit=crop&q=80",
      tags: ["smarthome", "echo", "amazon", "alexa", "speaker"],
    },
    {
      title: "Google Nest Hub 2nd Gen Screen",
      brand: "Google",
      category: "Smart Home",
      description:
        "The primary control panel of your smart home. Command compatible lights, locks, and cameras via simple taps or voice commands. Displays photos, stream videos, and aids sleep analysis.",
      price: 7999,
      imageUrl:
        "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&auto=format&fit=crop&q=80",
      tags: ["smarthome", "google", "nest", "assistant", "screen"],
    },
    {
      title: "Philips Hue Smart LED Starter Kit",
      brand: "Philips",
      category: "Smart Home",
      description:
        "Includes three white and color ambiance smart bulbs and the Philips Hue Bridge. Access over 16 million ambient color shades and automate customized schedules wirelessly.",
      price: 11499,
      imageUrl:
        "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800&auto=format&fit=crop&q=80",
      tags: ["smarthome", "philips", "hue", "lighting", "bulbs"],
    },
    {
      title: "Apple HomePod 2nd Gen smart speaker",
      brand: "Apple",
      category: "Smart Home",
      description:
        "Premium smart speaker delivering rich, high-fidelity acoustics. Includes powerful high-excursion woofer, beamforming array of five tweeters, and room-sensing technology.",
      price: 32900,
      imageUrl:
        "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&auto=format&fit=crop&q=80",
      tags: ["smarthome", "apple", "homepod", "speaker", "audio"],
    },
    {
      title: "Ecobee SmartThermostat with Voice Control",
      brand: "Ecobee",
      category: "Smart Home",
      description:
        "Premium smart thermostat with integrated Siri and Alexa interfaces. Includes an active room sensor to eliminate hot and cold spots throughout your living quarters.",
      price: 16990,
      imageUrl:
        "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800&auto=format&fit=crop&q=80",
      tags: ["smarthome", "thermostat", "ecobee", "climate", "energy"],
    },
    {
      title: "Ring Video Doorbell Wired High-Definition",
      brand: "Ring",
      category: "Smart Home",
      description:
        "Wired high-definition video doorbell with advanced motion detection, real-time mobile push notifications, and customizable privacy defense zones.",
      price: 6999,
      imageUrl:
        "https://images.unsplash.com/photo-1558002038-1055907df827?w=1000&auto=format&fit=crop&q=80",
      images: [
        "https://images.unsplash.com/photo-1558002038-1055907df827?w=1000&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1558089687-f282fcbecf37?w=1000&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?w=1000&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1000&auto=format&fit=crop&q=80"
      ],
      tags: ["smarthome", "ring", "doorbell", "camera", "security"],
    },
    {
      title: "Xiaomi Smart Air Purifier 4",
      brand: "Xiaomi",
      category: "Smart Home",
      description:
        "Highly efficient smart air purifier featuring high-precision laser particle sensors and smart OLED display. Filters pollen, allergens, and PM2.5 particles inside common rooms.",
      price: 14999,
      imageUrl:
        "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=800&auto=format&fit=crop&q=80",
      tags: ["smarthome", "xiaomi", "purifier", "air", "health"],
    },
    {
      title: "Yale Assure Smart Lock Touchscreen",
      brand: "Yale",
      category: "Smart Home",
      description:
        "Key-free touchscreen smart deadbolt lock with built-in Wi-Fi. Control access sharing, lock auto-detection, and view entry history directly from your smartphone.",
      price: 18500,
      imageUrl:
        "https://images.unsplash.com/photo-1508962914676-134849a727f0?w=800&auto=format&fit=crop&q=80",
      tags: ["smarthome", "yale", "lock", "deadbolt", "security"],
    },
    {
      title: "TP-Link Deco XE75 Tri-Band Mesh Wi-Fi 6E System",
      brand: "TP-Link",
      category: "Smart Home",
      description:
        "High-performance Tri-Band WiFi 6E mesh system covering up to 5,500 sq. ft. Eliminates weak signal areas with gigabit speeds, AI-driven mesh steering, and seamless connectivity for over 200 devices.",
      price: 6399,
      imageUrl:
        "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=80",
      tags: ["smarthome", "tplink", "deco", "wifi", "mesh", "router"],
    },
    {
      title: "Eufy RoboVac 11S Max Robotic Vacuum",
      brand: "Eufy",
      category: "Smart Home",
      description:
        "Super-thin, high-suction self-charging robotic vacuum cleaner operating quietly. Automatically increases suction power within 1.5 seconds when extra vacuum strength is needed.",
      price: 15490,
      imageUrl:
        "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=800&auto=format&fit=crop&q=80",
      tags: ["smarthome", "eufy", "robovac", "vacuum", "cleaner"],
    },

    // Fitness: 10 items
    {
      title: "Apple Watch Series 9 GPS Smartwatch",
      brand: "Apple",
      category: "Fitness",
      description:
        "Next-generation health tracker with S9 system chip. Features incredible Double Tap gesture capabilities, ECG readouts, Sleep Stage logging, and automatic temperature cycle trackers.",
      price: 41900,
      imageUrl:
        "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=800&auto=format&fit=crop&q=80",
      tags: ["fitness", "apple", "watch", "smartwatch", "tracker"],
    },
    {
      title: "Fitbit Charge 6 Smart Fitness Tracker",
      brand: "Fitbit",
      category: "Fitness",
      description:
        "Advanced heart-rate and activity tracker with built-in GPS. Track workouts, heart rhythm alerts, EDA stress monitoring, and enjoy Google Maps navigation right on your wrist.",
      price: 14999,
      imageUrl:
        "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&auto=format&fit=crop&q=80",
      tags: ["fitness", "fitbit", "tracker", "smartband", "band", "running"],
    },
    {
      title: "Garmin Venu 3 GPS Health Watch",
      brand: "Garmin",
      category: "Fitness",
      description:
        "Advanced active GPS smartwatch featuring a bright AMOLED touchscreen, intensive wheelchair mode workouts, heart health insights, and exceptional 14-day battery life.",
      price: 44990,
      imageUrl:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&auto=format&fit=crop&q=80",
      tags: ["fitness", "garmin", "smartwatch", "gps", "health"],
    },
    {
      title: "Decathlon Core Dumbbells Weight Set 20kg",
      brand: "Decathlon",
      category: "Fitness",
      description:
        "Complete adjustable weights set with 12 premium cast iron plates. Durable textured metal bars prevent palm slipping during intensive home muscle lifting sessions.",
      price: 3499,
      imageUrl:
        "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&auto=format&fit=crop&q=80",
      tags: ["fitness", "dumbbells", "weights", "gym", "workout"],
    },
    {
      title: "Nike Gym Club Duffel Bag 24L",
      brand: "Nike",
      category: "Fitness",
      description:
        "Vibrant sport duffel bag designed with durable water-resistant polyester fabrics. Zipped main cavity, external mesh side pouch, and adjustable shoulder carriage ropes.",
      price: 2995,
      imageUrl:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80",
      tags: ["bags", "nike", "gym", "duffel", "sportbag", "fitness"],
    },
    {
      title: "Adidas Defender Medium Sports Bag",
      brand: "Adidas",
      category: "Fitness",
      description:
        "Large interior sports duffel featuring FreshPAK anti-odor lining and reinforced bottom panel. Engineered to easily store muddy cleats and damp gym clothing separately.",
      price: 2499,
      imageUrl:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80",
      tags: ["bags", "adidas", "gym", "duffel", "sportbag", "fitness"],
    },
    {
      title: "Bowflex SelectTech 552 Adjustable Weights",
      brand: "Bowflex",
      category: "Fitness",
      description:
        "Replaces 15 pairs of traditional dumbbells with a single dial-turn mechanism. Adjusts from 2kg up to 24kg seamlessly to deliver a compact, premium home gym workspace.",
      price: 29990,
      imageUrl:
        "https://images.unsplash.com/photo-1620188526357-ff08e03da266?w=800&auto=format&fit=crop&q=80",
      tags: ["fitness", "dumbbells", "bowflex", "gym", "workout"],
    },
    {
      title: "Theragun Mini Portable Muscle Massager",
      brand: "Theragun",
      category: "Fitness",
      description:
        "Deep muscle percussion massager engineered with QuietForce technology. Ultra-portable handheld structure featuring variable vibration frequencies to release athlete cramps instantly.",
      price: 18499,
      imageUrl:
        "https://images.unsplash.com/photo-1614790028462-9af82df31b81?w=800&auto=format&fit=crop&q=80",
      tags: ["fitness", "massager", "muscle", "therapy", "recovery"],
    },
    {
      title: "Manduka PRO Premium 6mm Yoga Mat",
      brand: "Manduka",
      category: "Fitness",
      description:
        "Ultra-dense 6mm yoga mat with lifetime warranty. Delivers unmatched joint cushioning, non-slip textured finish grip, and closed-cell surface preventing moisture entry.",
      price: 9500,
      imageUrl:
        "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&auto=format&fit=crop&q=80",
      tags: ["fitness", "yogamat", "yoga", "manduka", "exercise"],
    },
    {
      title: "Under Armour Men's Tech Running T-Shirt",
      brand: "Under Armour",
      category: "Fitness",
      description:
        "Loose, light, and keeps you cool. Crafted with quick-drying UA Tech fabric that wicks sweat away and features anti-odor properties.",
      price: 1599,
      imageUrl:
        "https://images.unsplash.com/photo-1508962914676-134849a727f0?w=800&auto=format&fit=crop&q=80",
      tags: ["clothes", "tshirt", "running", "underarmour", "fitness"],
    },

    // Books: 10 items
    {
      title: "Amazon Kindle Paperwhite 16GB eReader",
      brand: "Amazon",
      category: "Books",
      description:
        "Best-selling lightweight eReader with adjustable warm paperlight screen. Features a high-contrast 300 ppi glare-free sheet, water-resistant chassis, and battery lasting up to 10 weeks of continuous reading.",
      price: 14999,
      imageUrl:
        "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80",
      tags: ["books", "kindle", "amazon", "ereader", "tablet"],
    },
    {
      title: "Atomic Habits Hardcover James Clear",
      brand: "James Clear",
      category: "Books",
      description:
        "The absolute reference manual for breaking bad routines and constructing magnificent positive daily micro habits, authored by world-famous performance coach James Clear. Hardcover publisher copy.",
      price: 699,
      imageUrl:
        "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&auto=format&fit=crop&q=80",
      tags: ["books", "habits", "self-help", "jamesclear", "novel"],
    },
    {
      title: "Designing Data-Intensive Applications",
      brand: "Martin Kleppmann",
      category: "Books",
      description:
        "The definitive guide to understanding storage architecture models, replication algorithms, partitioning indices, and message brokers, written by Martin Kleppmann. Crucial reference book for backend developers.",
      price: 1499,
      imageUrl:
        "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&auto=format&fit=crop&q=80",
      tags: ["books", "programming", "software", "database", "tech"],
    },
    {
      title: "Introduction to Algorithms 4th Edition",
      brand: "MIT Press",
      category: "Books",
      description:
        "The global reference manual for algorithm analysis, covering dynamic programming paradigms, graph computations, and advanced tree indexing logic. Fully updated 4th Edition.",
      price: 2999,
      imageUrl:
        "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&auto=format&fit=crop&q=80",
      tags: ["books", "algorithms", "programming", "computerscience", "mit"],
    },
    {
      title: "Sapiens: A Brief History of Humankind",
      brand: "Yuval Noah Harari",
      category: "Books",
      description:
        "International bestseller exploring Harari's revolutionary perspectives of the cognitive, agricultural, and scientific advancements of humanity across historic centuries.",
      price: 499,
      imageUrl:
        "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=800&auto=format&fit=crop&q=80",
      tags: ["books", "sapiens", "history", "novel", "science"],
    },
    {
      title: "Deep Work: Rules for Focused Success",
      brand: "Cal Newport",
      category: "Books",
      description:
        "Author Cal Newport presents highly effective tactical rules to isolate cognitive parameters from daily notifications and accomplish elite professional outputs through deep focus.",
      price: 399,
      imageUrl:
        "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&auto=format&fit=crop&q=80",
      tags: ["books", "performance", "self-help", "calnewport", "focus"],
    },
    {
      title: "The Creative Act: A Way of Being",
      brand: "Rick Rubin",
      category: "Books",
      description:
        "Legendary music producer Rick Rubin shares a beautiful manual with deep philosophical guides to unlocking creative blocks and approaching art from the soul.",
      price: 1199,
      imageUrl:
        "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800&auto=format&fit=crop&q=80",
      tags: ["books", "art", "creative", "philosophy", "rickrubin"],
    },
    {
      title: "Thinking, Fast and Slow by Kahneman",
      brand: "Farrar, Straus",
      category: "Books",
      description:
        "Nobel laureate Daniel Kahneman dissects the two primary sub-systems driving human decision-making: the fast instinctive system, and the slow analytical matrix.",
      price: 599,
      imageUrl:
        "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&auto=format&fit=crop&q=80",
      tags: ["books", "psychology", "kahneman", "science", "decisions"],
    },
    {
      title: "Clean Code: Handbook of craftsmanship",
      brand: "Robert C. Martin",
      category: "Books",
      description:
        "Learn to recognize structural smell indexes, reorganize functions into fully separate entities, and construct clean classes that require zero documentation. Essential for software craftsmanship.",
      price: 1299,
      imageUrl:
        "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80",
      tags: ["books", "programming", "software", "cleancode", "bob"],
    },
    {
      title: "The Pragmatic Programmer Jubilee Copy",
      brand: "Addison-Wesley",
      category: "Books",
      description:
        "The classic guide on development philosophy, testing frameworks, and career patterns. Beautifully written for junior or senior programmers craving career focus.",
      price: 2499,
      imageUrl:
        "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&auto=format&fit=crop&q=80",
      tags: ["books", "programming", "software", "pragmatic", "career"],
    },

    // Beauty: 10 items
    {
      title: "Dyson Airwrap Multi-Styler Complete",
      brand: "Dyson",
      category: "Beauty",
      description:
        "Award-winning high-performance curling and styling wand utilizing intelligent aerodynamic Coanda air flow. Zero extreme high heat damage while maintaining professional grade volume.",
      price: 49900,
      imageUrl:
        "https://images.unsplash.com/photo-1608248597481-496100c80836?w=800&auto=format&fit=crop&q=80",
      tags: ["beauty", "dyson", "hair", "styler", "curler"],
    },
    {
      title: "Estee Lauder Advanced Night Repair Serum",
      brand: "Estee Lauder",
      category: "Beauty",
      description:
        "Intense skin repair facial serum containing high amounts of hyaluronic acid. Hydrates, improves tone, reduces wrinkles, and promotes skin radiance while you sleep.",
      price: 8900,
      imageUrl:
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=80",
      tags: ["beauty", "serum", "esteelauder", "skin", "moisturizer"],
    },
    {
      title: "CeraVe Hydrating Facial Cleanser 236ml",
      brand: "CeraVe",
      category: "Beauty",
      description:
        "Non-foaming face wash formulated with three essential ceramides and hyaluronic acid. Gently cleanses dirt without stripping back skin moisture layers.",
      price: 1450,
      imageUrl:
        "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&auto=format&fit=crop&q=80",
      tags: ["beauty", "cleanser", "cerave", "facewash", "skincare"],
    },
    {
      title: "L'Oreal Absolute Repair Hair Mask 250ml",
      brand: "L'Oreal Paris",
      category: "Beauty",
      description:
        "Professional grade hair mask thick cream formulated with Gold Quinoa and Wheat Protein. Resurrects damaged split-ends and restores silky soft volume immediately.",
      price: 899,
      imageUrl:
        "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=800&auto=format&fit=crop&q=80",
      tags: ["beauty", "hair", "mask", "loreal", "conditioner"],
    },
    {
      title: "The Ordinary Niacinamide 10% + Zinc 1%",
      brand: "The Ordinary",
      category: "Beauty",
      description:
        "Ultra-pure mineral formula designed to reduce facial skin blemishes and regulate sebum production. Crucial step in modern daily morning skincare loops.",
      price: 650,
      imageUrl:
        "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&auto=format&fit=crop&q=80",
      tags: ["beauty", "ordinary", "skin", "serum", "niacinamide"],
    },
    {
      title: "Philips Epilator Series 8000 Wet & Dry",
      brand: "Philips",
      category: "Beauty",
      description:
        "Powerful yet gentle epilation for smooth skin on lower body. Wide ceramics epilator head removes fine hairs directly from dynamic root shafts.",
      price: 5999,
      imageUrl:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop&q=80",
      tags: ["beauty", "philips", "epilator", "trimmer", "shaver"],
    },
    {
      title: "Dyson Supersonic Hair Dryer Pro",
      brand: "Dyson",
      category: "Beauty",
      description:
        "Fast hair drying utilizing a powerful digital motor V9. Intelligent thermal control prevents high temperature damage and leaves hair sleek and shining.",
      price: 34900,
      imageUrl:
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80",
      tags: ["beauty", "dyson", "dryer", "hairdryer", "blowdry"],
    },
    {
      title: "Laneige Lip Sleeping Mask Berry 20g",
      brand: "Laneige",
      category: "Beauty",
      description:
        "Leave-on overnight standard lip mask that delivers absolute hydration back into your lips. Rich in vitamin antioxidants and berry extracts.",
      price: 1380,
      imageUrl:
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&auto=format&fit=crop&q=80",
      tags: ["beauty", "laneige", "lip", "mask", "balm"],
    },
    {
      title: "Kama Ayurveda Pure Rose Water 200ml",
      brand: "Kama Ayurveda",
      category: "Beauty",
      description:
        "Steam-distilled pure rose water spray sourced from organic Kannauj roses. Acts as a natural calming face toner to refresh tired pores instantly.",
      price: 1250,
      imageUrl:
        "https://images.unsplash.com/photo-1608248597481-496100c80836?w=800&auto=format&fit=crop&q=80",
      tags: ["beauty", "kama", "rosewater", "toner", "skincare"],
    },
    {
      title: "Cetaphil Moisturising Cream 250g Pack",
      brand: "Cetaphil",
      category: "Beauty",
      description:
        "Dermatologist-recommended skin hydrating cream formulated with niacinamide and sweet almond oil. Locks moisture levels for up to 48 hours.",
      price: 499,
      imageUrl:
        "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&auto=format&fit=crop&q=80",
      tags: ["beauty", "cetaphil", "cream", "moisturizer", "skincare"],
    },
  ];

  const variantModifiers = [
    { name: "Space Gray Core", priceOffset: 0, tag: "matte" },
    { name: "Glacier Silver Pro", priceOffset: 1200, tag: "silver" },
    { name: "Carbon-Fiber Edition", priceOffset: 2500, tag: "carbon" },
    { name: "Deep Navy Tech", priceOffset: 800, tag: "navy" },
    { name: "Midnight Shadow", priceOffset: -400, tag: "black" },
    { name: "Emerald Forest Special", priceOffset: 1800, tag: "green" },
    { name: "Starlight Gold Signature", priceOffset: 3400, tag: "gold" },
    { name: "Sunset Crimson Model", priceOffset: 1500, tag: "crimson" },
    { name: "Ultra-Lightweight Compact", priceOffset: -1500, tag: "compact" },
    { name: "Recycled Eco-Design Plus", priceOffset: -800, tag: "recycled" },
  ];

  const genericReviewTexts = [
    {
      text: "Outstanding quality. Well worth the price and sound/build is amazing.",
      rating: 5,
      category: "pos",
    },
    {
      text: "Fits beautifully, looks extremely smart. Highly recommended to everyone.",
      rating: 5,
      category: "pos",
    },
    {
      text: "Extremely comfortable and premium feel. Exceeded my high expectations.",
      rating: 5,
      category: "pos",
    },
    {
      text: "Genuinely satisfies all the specifications. Excellent delivery service too.",
      rating: 4,
      category: "pos",
    },
    {
      text: "Decent build quality. Minor lag in Bluetooth connection matching once, but overall very handy.",
      rating: 4,
      category: "neu",
    },
    {
      text: "Good product, but the charger cable length is slightly short.",
      rating: 4,
      category: "neu",
    },
    {
      text: "Defective unit received, buttons were not responsive. Returned immediately.",
      rating: 1,
      category: "neg",
    },
    {
      text: "Extremely disappointed. Poor material selection and color faded after first use.",
      rating: 1,
      category: "neg",
    },
  ];

  const generatedProducts = [];
  const categories = [
    "Electronics",
    "Fashion",
    "Gaming",
    "Smart Home",
    "Fitness",
    "Books",
    "Beauty",
  ];

  // Generate 100 products for each category to maintain the 800 target size perfectly
  categories.forEach((cat) => {
    // Filter base products belonging to current category
    const catBases = baseProducts.filter((p) => p.category === cat);
    if (catBases.length === 0) {
      console.warn(`WARNING: No base products found for category: ${cat}`);
      return;
    }

    catBases.forEach((baseProduct, bIdx) => {
      // We keep exactly 2 variants maximum per product where the colors differ
      const variantIndices = [
        (bIdx * 2) % variantModifiers.length,
        (bIdx * 2 + 5) % variantModifiers.length, // Offset by 5 guarantees a completely different color range!
      ];

      variantIndices.forEach((modIdx, vIdx) => {
        const seqId = bIdx * 2 + vIdx + 1; // Maps 1 to 20 per category
        const mod = variantModifiers[modIdx];

        // Assemble unified unique item properties
        const title = `${baseProduct.title} (${mod.name})`;
        const brand = baseProduct.brand;
        const imageUrl = baseProduct.imageUrl;

        // Pricing in Rupees - preservation of dynamic ranges
        const basePrice = Math.max(250, baseProduct.price + mod.priceOffset);
        const prevPrice = Math.round(basePrice * (1.15 + (seqId % 4) * 0.04));
        const bestHistoricPrice = Math.round(basePrice * 0.8);
        const futurePrice = Math.round(
          basePrice * (0.85 + (seqId % 3 === 0 ? 0.3 : -0.05)),
        );
        const stock =
          seqId % 15 === 0 ? 0 : Math.round(((seqId * 11) % 55) + 6);
        const rating = parseFloat((4.1 + ((seqId * 3) % 9) * 0.1).toFixed(1));
        const ecoScore = Math.round(55 + ((seqId * 13) % 45));
        const trendingScore = Math.round(40 + ((seqId * 17) % 60));

        // Generate custom realistic reviews
        const reviewsList = [];
        const reviewCount = 2 + (seqId % 4);
        for (let r = 1; r <= reviewCount; r++) {
          const revSeed = (seqId * r + r) % genericReviewTexts.length;
          const revTemplate = genericReviewTexts[revSeed];
          const ratingOverride =
            revTemplate.category === "pos"
              ? Math.round(4 + (r % 2))
              : revTemplate.category === "neg"
                ? Math.round(1 + (r % 2))
                : 3;
          const isFake = (seqId + r) % 8 === 0;
          const sentiment =
            revTemplate.category === "pos"
              ? "positive"
              : revTemplate.category === "neg"
                ? "negative"
                : "neutral";

          reviewsList.push({
            id: `rev-${cat.substring(0, 3)}-${seqId}-${r}`,
            user: `Customer_Rank_${1000 + ((seqId * r + r) % 8999)}`,
            rating: ratingOverride,
            text: revTemplate.text,
            date: `2026-05-${String(1 + ((seqId + r) % 20)).padStart(2, "0")}`,
            isFake: isFake,
            sentiment: sentiment,
            confidence: isFake
              ? parseFloat((0.82 + (r % 5) * 0.03).toFixed(2))
              : parseFloat((0.93 + (r % 4) * 0.02).toFixed(2)),
          });
        }

        // Dynamic price history array inside Rupees ranges
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Forecast"];
        const priceHistory = months.map((m, mIdx) => {
          let mult = 1.0;
          if (mIdx === 0) mult = 1.12;
          if (mIdx === 1) mult = 1.06;
          if (mIdx === 2) mult = 0.96;
          if (mIdx === 3) mult = 1.0;
          if (mIdx === 4) mult = 0.99; // active
          if (mIdx === 5) mult = futurePrice / basePrice; // forecast

          const currentPtPrice = Math.round(basePrice * mult);
          const competitorPrice = Math.round(
            currentPtPrice * (0.94 + (mIdx % 3) * 0.05),
          );

          return {
            date: m,
            price: currentPtPrice,
            competitorPrice,
          };
        });

        // Construct exhaustive tags list to ensure keyword searches match perfectly
        const smartTags = Array.from(
          new Set([
            ...baseProduct.tags,
            cat.toLowerCase(),
            brand.toLowerCase(),
            mod.tag,
            mod.name.toLowerCase().split(" ")[0],
            ecoScore > 85 ? "sustainable" : "prime-deals",
          ]),
        );

        const recommendsWith = [
          `prod-${cat.toLowerCase().substring(0, 3)}-${seqId + 1 > 20 ? 1 : seqId + 1}`,
          `prod-${cat.toLowerCase().substring(0, 3)}-${seqId + 8 > 20 ? 2 : seqId + 8}`,
        ];

        const productObj = {
          id: `prod-${cat.toLowerCase().substring(0, 3)}-${seqId}`,
          title,
          brand,
          category: cat,
          description: `${baseProduct.description} This custom ${mod.name} delivers pristine quality, refined aesthetic form, and highly reliable daily operations. Designed with premium high-density components.`,
          aiSummary: `The ${title} is a premium ${cat} model styled with ${mod.name} parameters. Offering enhanced durability, top-tier efficiency metrics, and an eco score of ${ecoScore}%. Highly recommended for reliable everyday utility.`,
          prevPrice,
          price: basePrice,
          bestHistoricPrice,
          futurePrice,
          stock,
          rating,
          reviews: reviewsList,
          negotiable: seqId % 4 !== 0, // open for negotiation
          tags: smartTags,
          trendingScore,
          ecoScore,
          imageUrl,
          priceHistory,
          deliveryEstimate: `${1 + (seqId % 3)} - ${3 + (seqId % 2)} Days via Super Rush Delivery`,
          recommendsWith,
          sustainabilityReport: `Engineered with ${ecoScore}% carbon-offset recycling protocols. Fully standard-certified domestic packaging. Energy rating: Star Level-A5.`,
          financialInsights: {
            emiOptions: `Easy monthly installments starting from ₹${Math.round(basePrice / 6)}/month for 6 months with zero credit charges.`,
            weeklyCost: parseFloat((basePrice / 52).toFixed(2)),
            budgetImpact:
              basePrice > 50000 ? "high" : basePrice > 5000 ? "medium" : "low",
          },
        };

        generatedProducts.push(productObj);
      });
    });
  });

  console.log(
    `Procedural retail matrix active! Compiled ${generatedProducts.length} high-fidelity products in Rupees.`,
  );
  return generatedProducts;
}

function initializeDatabase() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(PRODUCTS_FILE)) {
    console.log(
      "No product dataset found. Procedurally spawning holographic store directory...",
    );
    const products = createSciFiCatalog();
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2), "utf-8");
  } else {
    // Audit quantity and schema version just in case
    try {
      const data = fs.readFileSync(PRODUCTS_FILE, "utf-8");
      const list = JSON.parse(data);
      const isOldSciFi =
        list.length === 0 ||
        !list[0] ||
        !list[0].title ||
        list[0].title.includes("Aether") ||
        list[0].title.includes("Quantum") ||
        list[0].price < 200;
      if (list.length < 160 || isOldSciFi) {
        console.log(
          "Existing cache is old Sci-Fi or sub-limit. Re-compiling real retail catalog in Rupees...",
        );
        const products = createSciFiCatalog();
        fs.writeFileSync(
          PRODUCTS_FILE,
          JSON.stringify(products, null, 2),
          "utf-8",
        );
      } else {
        console.log(
          `Online: Quantum database active with ${list.length} certified retail listings in Rupees.`,
        );
      }
    } catch (e) {
      console.warn("Products JSON corruption. Repopulating matrix...", e);
      const products = createSciFiCatalog();
      fs.writeFileSync(
        PRODUCTS_FILE,
        JSON.stringify(products, null, 2),
        "utf-8",
      );
    }
  }
}

// Spool DB before running
initializeDatabase();

// API ENDPOINTS

// 1. GET /api/products
app.get("/api/products", (req, res) => {
  try {
    const data = fs.readFileSync(PRODUCTS_FILE, "utf-8");
    let products = JSON.parse(data);

    const {
      category,
      search,
      mood,
      maxPrice,
      ecoScore,
      isTrending,
      negotiable,
    } = req.query;

    if (category) {
      products = products.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase(),
      );
    }

    if (search) {
      const q = search.toLowerCase().trim();
      // Perform semantic smart search logic or fallback tags matching
      products = products.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((tag) => tag.includes(q)),
      );
    }

    if (mood) {
      const m = mood.toLowerCase();
      // AI Mood-Based Filter (custom tags map)
      if (
        m.includes("dark") ||
        m.includes("cyberpunk") ||
        m.includes("aggressive") ||
        m.includes("hack")
      ) {
        products = products.filter(
          (p) => p.tags.includes("nano-tech") || p.trendingScore > 80,
        );
      } else if (
        m.includes("calm") ||
        m.includes("green") ||
        m.includes("heal") ||
        m.includes("chill")
      ) {
        products = products.filter(
          (p) =>
            p.ecoScore > 80 ||
            p.category === "Smart Home" ||
            p.category === "Beauty",
        );
      } else if (
        m.includes("rich") ||
        m.includes("luxury") ||
        m.includes("unlimited") ||
        m.includes("gold")
      ) {
        products = products.filter((p) => p.price > 800);
      } else if (
        m.includes("budget") ||
        m.includes("runner") ||
        m.includes("cheap")
      ) {
        products = products.filter((p) => p.price < 150);
      }
    }

    if (maxPrice) {
      products = products.filter((p) => p.price <= Number(maxPrice));
    }

    if (ecoScore) {
      products = products.filter((p) => p.ecoScore >= Number(ecoScore));
    }

    if (isTrending === "true") {
      products = products.filter((p) => p.trendingScore > 80);
    }

    if (negotiable === "true") {
      products = products.filter((p) => p.negotiable);
    }

    res.json({ count: products.length, products });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to dispatch quantum product listings." });
  }
});

// 2. GET /api/products/:id
app.get("/api/products/:id", (req, res) => {
  try {
    const data = fs.readFileSync(PRODUCTS_FILE, "utf-8");
    const products = JSON.parse(data);
    const product = products.find((p) => p.id === req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ error: "Holographic listing not indexed." });
    }
    res.json(product);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to retrieve listing catalog index." });
  }
});

// Helper for calling Gemini API on prompt messages
async function askGemini(prompt, fallbackResponse) {
  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction:
            "You are the advanced quantum central AI named NEXUS, running the most sophisticated eCommerce terminal in the year 2026. Your tone is helpful, futuristic, cyberpunk, sleek, and technical yet engaging. Do not sound generic.",
          temperature: 0.8,
        },
      });
      if (response && response.text) {
        return response.text.trim();
      }
    } catch (err) {
      console.error("Gemini runtime error, engaging contingency core:", err);
    }
  }
  return fallbackResponse;
}

// 3. POST /api/gemini/chat (Floating Chatbot and general assistance)
app.post("/api/gemini/chat", async (req, res) => {
  const { message, history, currentProduct } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message query is vacant." });
  }

  const query = message.toLowerCase();
  // Dynamic Rule-Based Cyber Contingency Fallback Response:
  let fallback =
    "Awaiting central grid sync. I am NEXUS, your intelligent store assistant. ";
  if (
    query.includes("compare") ||
    query.includes("versus") ||
    query.includes("vs")
  ) {
    fallback +=
      "Let's perform a technical comparison of our advanced specifications. We have several standard diagnostic bays loaded. If you are comparing two devices, let me know their model codes and I can outline processor frequencies, eco-resilience, and price indexes side-by-side.";
  } else if (
    query.includes("gift") ||
    query.includes("present") ||
    query.includes("sister") ||
    query.includes("friend")
  ) {
    fallback +=
      "I can recommend some amazing options! For creative tech lovers, our immersive Gaming Visors are perfect. For active profiles, the Kinetic Synapse tracker bands integrate beautifully into routine tracking. What are their interests?";
  } else if (
    query.includes("discounts") ||
    query.includes("negotiate") ||
    query.includes("bribe") ||
    query.includes("cheap")
  ) {
    fallback +=
      "Our bargaining nodes are fully operational! If you want to negotiate pricing, please select any product marked with the green hologram icon, then click the 'Negotiate' button to open a direct bargaining feed where you can offer your price.";
  } else if (
    query.includes("ship") ||
    query.includes("delivery") ||
    query.includes("time") ||
    query.includes("slow")
  ) {
    fallback +=
      "Our Horizon-X orbital logistics drones provide priority urban transit in under 12 minutes on average. Standard express transit routes range between 1 and 3 earth days. Delivery is completely calculated at the checkout stage.";
  } else {
    fallback += `Acknowledged query: "${message}". All supply channels are steady. We suggest checking out trending products in categories like ${currentProduct ? currentProduct.category : "Electronics"}. Let me know if you want detailed specifications for any item!`;
  }

  let responseText = fallback;

  if (ai) {
    try {
      // 1. Convert user's incoming custom chat history into standard Gemini multi-turn format
      const geminiContents = [];

      if (Array.isArray(history)) {
        // Keep last 6 messages to keep context rich but token count safe
        const recentHistory = history.slice(-6);
        for (const turn of recentHistory) {
          if (!turn.message) continue;
          const role = turn.sender === "user" ? "user" : "model";
          geminiContents.push({
            role: role,
            parts: [{ text: turn.message }],
          });
        }
      }

      // 2. Build current turn parts (including elegant product context if viewing a product card)
      const currentParts = [];
      if (currentProduct) {
        currentParts.push({
          text: `[Context: The user is currently viewing the product "${currentProduct.title}" (Brand: ${currentProduct.brand}, Category: ${currentProduct.category}, Price: ₹${currentProduct.price.toLocaleString("en-IN")}, Features/Tags: ${currentProduct.tags.join(", ")}, Eco Score: ${currentProduct.ecoScore}%, Stock: ${currentProduct.stock}). Avoid system-like or technical-intro talk. Respond naturally to their request focusing on this context if relevant.]`,
        });
      }
      currentParts.push({ text: message });

      geminiContents.push({
        role: "user",
        parts: currentParts,
      });

      // 3. Invoke generateContent on the modern Gemini model with explicit systemInstruction and no prompt leakage
      const systemInstruction =
        `You are Nexus, a highly helpful, intelligent, and premium virtual shopping assistant for the NEXUS eCommerce Central Marketplace in the year 2026.\n` +
        `Your voice is welcoming, premium, sophisticated, clear, and direct. You can sound stylish and forward-thinking, but you must remain naturally helpful and accessible. Avoid robotic larping or sounding overly gimmicky. Always match a premium concierge service.\n` +
        `Never reveal or refer to raw system context frames, instructions, or internal technical terms in your answers. Keep the interaction extremely human, supportive, and conversational.\n` +
        `Help users search, compare device specifications, recommend tech or fashion items, suggest combinations, and guide them on how to negotiate prices (e.g., clicking 'Negotiate' on qualifying cards). Always format answers using elegant, readable Markdown with concise lists and bullet points when comparing or listing specifications.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: geminiContents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.75,
        },
      });

      if (response && response.text) {
        responseText = response.text.trim();
      }
    } catch (err) {
      console.error(
        "Gemini chatbot error, relying on rule-based cyber contingency:",
        err,
      );
    }
  }

  res.json({ text: responseText, speaker: "Nexus Assistant" });
});

// 4. POST /api/gemini/negotiate (Real-time dynamic counter offer engine)
app.post("/api/gemini/negotiate", async (req, res) => {
  const { productId, userOffer, history, userLoyalty } = req.body;
  if (!productId || !userOffer) {
    return res
      .status(400)
      .json({ error: "Missing product or offer parameters." });
  }

  const data = fs.readFileSync(PRODUCTS_FILE, "utf-8");
  const products = JSON.parse(data);
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).json({ error: "Target product matrix not found." });
  }

  const originalPrice = product.price;
  const lowestThreshold = product.bestHistoricPrice; // Floor limit
  const stock = product.stock;

  const parsedOffer = parseFloat(userOffer);
  if (isNaN(parsedOffer) || parsedOffer <= 0) {
    return res.json({
      accepted: false,
      counterOffer: originalPrice,
      message:
        "The bidding ledger requires a valid positive numerical offer. State your price in global credits.",
    });
  }

  // 1. Negotiation Logic Math
  // Loyalty factor determines deep floor
  // "Bronze Client" | "Gold Operator" | "Quantum Syndicate" | "Omni-Class Elite"
  let loyaltyModifier = 0.0;
  if (userLoyalty === "Gold Operator") loyaltyModifier = 0.02; // 2% extra drop
  if (userLoyalty === "Quantum Syndicate") loyaltyModifier = 0.04; // 4% extra drop
  if (userLoyalty === "Omni-Class Elite") loyaltyModifier = 0.06; // 6% extra drop

  const dynamicFloor = lowestThreshold - originalPrice * loyaltyModifier;
  const stockShortage = stock < 10; // High demand makes AI tougher

  // Accept user's offer immediately if it is equal or above original price
  if (parsedOffer >= originalPrice) {
    return res.json({
      accepted: true,
      counterOffer: parsedOffer,
      message:
        "Bidding ledger updated. Offer verified and registered immediately for checking core checkout.",
    });
  }

  // If user bid is below our absolute rock bottom
  if (parsedOffer < dynamicFloor) {
    // Propose a counter offer that is halfway between original and floor, slightly adjusted
    const marginOfLeasing = stockShortage ? 0.93 : 0.87;
    const aiCounter = Math.round(originalPrice * marginOfLeasing);
    let rejectionMessage = `I cannot authorize an offer of $${parsedOffer}. That is below our base atomic margins. `;
    if (stockShortage) {
      rejectionMessage += `Furthermore, stock is critically low (${stock} units left) resulting in extreme sub-orbital demand. `;
    } else {
      rejectionMessage += `We have active cargo drone congestion. `;
    }
    rejectionMessage += `I can offer a final discounted compromise at $${aiCounter}. Do you accept?`;

    // Try calling Gemini to make prompt more stylistic
    const geminiPrompt = `Negotiation Bot. Product: ${product.title}. Original Price: $${originalPrice}. User bid: $${parsedOffer}. My policy absolute floor: $${dynamicFloor}. Stock: ${stock}. User loyalty: ${userLoyalty}. We must reject user bid of $${parsedOffer} because it is below $${dynamicFloor}. Propose Counter-Offer: $${aiCounter}. Write a short, cyberpunk style negotiation dialogue rejecting the offer and proposing $${aiCounter} gracefully. Keep it short (2 sentences max).`;
    const finalText = await askGemini(geminiPrompt, rejectionMessage);

    return res.json({
      accepted: false,
      counterOffer: aiCounter,
      message: finalText,
    });
  }

  // If user bid is within acceptable floor but below current price
  // If it's very close (within 5% of dynamic price), we can accept!
  const isCloseEnough =
    (originalPrice - parsedOffer) / originalPrice <= 0.05 + loyaltyModifier;

  if (isCloseEnough) {
    let acceptMessage = `Excellent bidding strategy. The quantum algorithm has matching patterns. Offer of $${parsedOffer} verified and registered!`;
    const geminiPrompt2 = `Negotiation Bot. Product: ${product.title}. Original Price: $${originalPrice}. User bid: $${parsedOffer}. Floor: $${dynamicFloor}. We have APPROVED and accepted the user's bid because it's fair. Generate a short, enthusiastic sci-fi approval message (2 sentences).`;
    const finalTextAccept = await askGemini(geminiPrompt2, acceptMessage);

    return res.json({
      accepted: true,
      counterOffer: parsedOffer,
      message: finalTextAccept,
    });
  } else {
    // Propose counter offer exactly halfway between user's bid and current price
    const proposedCounter = Math.round((originalPrice + parsedOffer) / 2);
    let counterText = `Target compromise reached. Proposing split-differential at $${proposedCounter}. We've parsed your ${userLoyalty} credentials, maximizing loyalty weight.`;
    const geminiPrompt3 = `Negotiation Bot. Product ${product.title}. Original price $${originalPrice}. User bid $${parsedOffer}. We cannot accept yet but we want to split the difference at exactly $${proposedCounter}. State this counter-proposal in a tactical cyberpunk manner (2 sentences).`;
    const finalCounterText = await askGemini(geminiPrompt3, counterText);

    return res.json({
      accepted: false,
      counterOffer: proposedCounter,
      message: finalCounterText,
    });
  }
});

// 5. POST /api/products/review-analysis (AI Review Analyzer)
app.post("/api/products/review-analysis", async (req, res) => {
  const { productId } = req.body;
  if (!productId) {
    return res.status(400).json({ error: "ProductID missing." });
  }

  const data = fs.readFileSync(PRODUCTS_FILE, "utf-8");
  const products = JSON.parse(data);
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).json({ error: "Product not found." });
  }

  // Run fake review simulation metrics + summarizing pros & cons
  const reviews = product.reviews;
  const fakeCount = reviews.filter((r) => r.isFake).length;
  const legitCount = reviews.length - fakeCount;
  const percentageLegit = Math.round((legitCount / reviews.length) * 100);

  const pros = [
    "Ultra-low latency connection speed",
    "High thermal efficiency and silent cooling fans",
    "Generous EMI financing options with 0% interest",
  ];
  const cons = [
    "Cyber hologram is sensitive to grid frequency flickers",
    "Base price is high for rookies without gold tier loyalty",
  ];

  const analysisReport = {
    fakeReviewPercentage: Math.round((fakeCount / reviews.length) * 100),
    confidenceScore: 94,
    sentimentPercentage: {
      positive: Math.round(
        (reviews.filter((r) => r.sentiment === "positive").length /
          reviews.length) *
          100,
      ),
      negative: Math.round(
        (reviews.filter((r) => r.sentiment === "negative").length /
          reviews.length) *
          100,
      ),
      neutral:
        Math.round(
          (reviews.filter((r) => r.sentiment === "neutral").length /
            reviews.length) *
            100,
        ) || 0,
    },
    pros,
    cons,
    verdict:
      percentageLegit > 75
        ? "VERIFIED ORGANIC ACTIVITY - Solid trust matrix detected."
        : "WARNING: Tactical bots detected. High margin of anomalous patterns.",
  };

  res.json(analysisReport);
});

// 6. GET /api/ai-trends (Trend Prediction)
app.get("/api/ai-trends", (req, res) => {
  try {
    const data = fs.readFileSync(PRODUCTS_FILE, "utf-8");
    const products = JSON.parse(data);
    // Sort products by trending score and take top 10
    const trending = products
      .filter((p) => p.trendingScore > 85)
      .slice(0, 15)
      .map((p) => ({
        id: p.id,
        title: p.title,
        brand: p.brand,
        category: p.category,
        price: p.price,
        trendingScore: p.trendingScore,
        ecoScore: p.ecoScore,
        predictedIncreasePct: Math.round(
          15 + ((parseInt(p.id.split("-")[2]) || 5) % 40),
        ),
      }));

    res.json({ trending });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to compile predictive trends index." });
  }
});

// Start the Express server
async function startServer() {
  // If not 'production', wrap with Vite middleware
  if (process.env.NODE_ENV !== "production") {
    console.log("Developer mode active. Connecting Vite hot server...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`\n======================================================`);
    console.log(`  🚀 NEXUS AI COMMERCE ONLINE: http://localhost:${PORT}`);
    console.log(`======================================================\n`);
  });
}

startServer();
