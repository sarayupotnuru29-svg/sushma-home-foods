import { useState } from "react";
import MenuCard from "./MenuCard";

// --- Pickles Imports ---
import chickenPicklebone from "@/assets/chicken_pickel.jpg";
import chickenPickleboneless from "@/assets/Chicken_Pickel_boneless.jpg";
import chickengongurabone from "@/assets/chicken_gongura_bone.jpg";
import chickengonguraboneless from "@/assets/chicken_gongura_boneless.webp";
import muttonPicklebone from "@/assets/mutton_pickel.jpg";
import muttonPickleboneless from "@/assets/mutton_pickel_boneless.webp";
import prawnPickle from "@/assets/prawn_pickel.jpg";
import fishPickle from "@/assets/fish_Pickel.jpg";
import mangoPickle from "@/assets/mangopickel.jpg";
import lemonPickle from "@/assets/lemon_Pickel.jpg";
import tomatoPickle from "@/assets/tomato_Pickel.jpg";
import amlaPickle from "@/assets/amla_pickel.jpg";
import kakarkaya from "@/assets/kakarkaya_pickel.jpg";
import gonguraPickle from "@/assets/gongura_Pickel.jpg";
import pandumirchiPickle from "@/assets/mandu_mirchi_pickel.jpg";

// --- Cookies & Podis Imports ---
import chocolateCookies from "@/assets/chocolate_Cookies.jpg";
import ragiandoatscookies from "@/assets/ragi_and_oats_cookies.jpg";
import redvelvetcookies from "@/assets/red_velvet_cookies.jpg";
import kajuCookies from "@/assets/kaju_Cookies.jpg";
import karivepakuPodi from "@/assets/karivepaku_Podi.jpg";
import munigakuPodi from "@/assets/munigaku_Podi.jpg";

// --- Sweets & Snacks Imports ---
import palliladdu from "@/assets/palli_laddu.jpg";
import nuvulaladdu from "@/assets/nuvula_laddu.jpg";
import sunundalu from "@/assets/sunundalu.jpg";
import dryFruitsLaddu from "@/assets/dry_fruits_laddu.jpg";
import palliChikki from "@/assets/palli_chikki.jpg";
import Cashewpadoki from "@/assets/Cashewpadoki.jpg";
import Saggubiyyamchekkalu from "@/assets/Saggubiyyamchekkalu.jpg";
import Chittijanthikalu from "@/assets/Chittijanthikalu.jpg";
import Kajjakayalu from "@/assets/Kajjakayalu.jpg";

// --- Chocolates Imports ---
import Pistachocolate from "@/assets/Pistachocolate.jpg";
import strawberrychocolate from "@/assets/Strawberrychocolate.jpg";
import darkchocolate from "@/assets/darkchocolate.jpg";
import brownchocolate from "@/assets/brownchocolate.jpg";
import milkchocolate from "@/assets/milkchocolate.jpg";
import badamchocolate from "@/assets/badamchocolate.jpg";

interface MenuSectionProps {
  onAddToCart: (item: any, weight: string, price: string) => void;
}

const menuItems = [
  // Non-Veg Pickles
  { id: "chicken-bone", name: "Chicken Pickle (Bone)", description: "Spicy chicken with bone in aromatic oil", prices: { "0.5kg": "₹950", "1kg": "₹1800" }, image: chickenPicklebone, category: "Non-Veg Pickles" },
  { id: "chicken-boneless", name: "Chicken Pickle (Boneless)", description: "Premium boneless chicken in rich spices", prices: { "0.5kg": "₹1150", "1kg": "₹2200" }, image: chickenPickleboneless, category: "Non-Veg Pickles" },
  { id: "chicken-gongura-bone", name: "Chicken Gongura (Bone)", description: "Tangy gongura with chicken pieces", prices: { "0.5kg": "₹1000", "1kg": "₹1900" }, image: chickengongurabone, category: "Non-Veg Pickles" },
  { id: "chicken-gongura-boneless", name: "Chicken Gongura (Boneless)", description: "Boneless chicken in tangy gongura", prices: { "0.5kg": "₹1200", "1kg": "₹2300" }, image: chickengonguraboneless, category: "Non-Veg Pickles" },
  { id: "mutton-bone", name: "Mutton Pickle (Bone)", description: "Tender mutton in traditional spices", prices: { "0.5kg": "₹1150", "1kg": "₹2200" }, image: muttonPicklebone, category: "Non-Veg Pickles" },
  { id: "mutton-boneless", name: "Mutton Pickle (Boneless)", description: "Premium boneless mutton pickle", prices: { "0.5kg": "₹1450", "1kg": "₹2800" }, image: muttonPickleboneless, category: "Non-Veg Pickles" },
  { id: "prawn", name: "Prawn Pickle", description: "Spicy prawns in aromatic oil", prices: { "0.5kg": "₹1050", "1kg": "₹2000" }, image: prawnPickle, category: "Non-Veg Pickles" },
  { id: "fish", name: "Fish Pickle", description: "Crispy fish in tangy spices", prices: { "0.5kg": "₹800", "1kg": "₹1500" }, image: fishPickle, category: "Non-Veg Pickles" },

  // Veg Pickles
  { id: "tomato", name: "Tomato Pickle", description: "Tangy tomato in traditional style", prices: { "0.5kg": "₹220", "1kg": "₹400" }, image: tomatoPickle, category: "Veg Pickles" },
  { id: "mango", name: "Mango Pickle", description: "Classic raw mango in mustard oil", prices: { "0.5kg": "₹220", "1kg": "₹400" }, image: mangoPickle, category: "Veg Pickles" },
  { id: "amla", name: "Amla Pickle", description: "Healthy gooseberry pickle", prices: { "0.5kg": "₹220", "1kg": "₹400" }, image: amlaPickle, category: "Veg Pickles" },
  { id: "gongura", name: "Gongura Pickle", description: "Tangy sorrel leaves pickle", prices: { "0.5kg": "₹180", "1kg": "₹350" }, image: gonguraPickle, category: "Veg Pickles" },
  { id: "lemon", name: "Lemon Pickle", description: "Zesty lemon in spiced oil", prices: { "0.5kg": "₹160", "1kg": "₹300" }, image: lemonPickle, category: "Veg Pickles" },
  { id: "kakarkaya", name: "kakarkaya Pickle", description: "Bold and spicy bitter gourd", prices: { "0.5kg": "₹160", "1kg": "₹300" }, image: kakarkaya, category: "Veg Pickles" },
  { id: "pandu-mirchi", name: "Pandu Mirchi Pickle", description: "Spicy red chilli pickle", prices: { "0.5kg": "₹240", "1kg": "₹450" }, image: pandumirchiPickle, category: "Veg Pickles" },

  // Cookies
  { id: "chocolate-cookies", name: "Chocolate Cookies", description: "Rich chocolate chip cookies", prices: { "100g": "₹180", "200g": "₹350" }, image: chocolateCookies, category: "Cookies" },
  { id: "kaju-cookies", name: "Kaju Cookies", description: "Buttery cashew cookies", prices: { "100g": "₹180", "200g": "₹350" }, image: kajuCookies, category: "Cookies" },
  { id: "ragi-oats", name: "Ragi & Oats Cookies", description: "Healthy ragi oats blend", prices: { "100g": "₹160", "200g": "₹300" }, image: ragiandoatscookies, category: "Cookies" },
  { id: "red-velvet", name: "Red Velvet Cookies", description: "Premium red velvet cookies", prices: { "100g": "₹160", "200g": "₹300" }, image: redvelvetcookies, category: "Cookies" },

  // Chocolates
  { id: "pista-choc", name: "Pista Chocolate", description: "Delicious pistachio chocolate", prices: { "250g": "₹190" }, image: Pistachocolate, category: "Chocolates" },
  { id: "strawberry-choc", name: "Strawberry Chocolate", description: "Fruity strawberry chocolate", prices: { "250g": "₹190" }, image: strawberrychocolate, category: "Chocolates" },
  { id: "dark-choc", name: "Dark Chocolate", description: "Rich dark chocolate", prices: { "250g": "₹190" }, image: darkchocolate, category: "Chocolates" },
  { id: "brown-choc", name: "Brown Chocolate", description: "Classic brown chocolate", prices: { "250g": "₹190" }, image: brownchocolate, category: "Chocolates" },
  { id: "milk-choc", name: "Milk Chocolate", description: "Creamy milk chocolate", prices: { "250g": "₹190" }, image: milkchocolate, category: "Chocolates" },
  { id: "badam-choc", name: "Badam Chocolate", description: "Almond filled chocolate", prices: { "250g": "₹190" }, image: badamchocolate, category: "Chocolates" },

  // Laddus & Sweets
  { id: "cashew-padoki", name: "Cashew Padoki", description: "Crunchy and traditional cashew snack", prices: { "250g": "₹290" }, image: Cashewpadoki, category: "Laddus & Sweets" },
  { id: "saggubiyyam-chekkalu", name: "Saggubiyyam Chekkalu", description: "Crispy traditional sago crackers", prices: { "1kg": "₹500" }, image: Saggubiyyamchekkalu, category: "Laddus & Sweets" },
  { id: "chitti-janthikalu", name: "Chitti Janthikalu", description: "Small, crunchy and savory janthikalu", prices: { "1kg": "₹400" }, image: Chittijanthikalu, category: "Laddus & Sweets" },
  { id: "kajja-kayalu", name: "Kajja Kayalu", description: "Traditional sweet stuffed pastries", prices: { "1kg": "₹500" }, image: Kajjakayalu, category: "Laddus & Sweets" },
  { id: "dry-fruits-laddu", name: "Dry Fruits Laddu", prices: { "250g": "₹300", "500g": "₹580" }, image: dryFruitsLaddu, category: "Laddus & Sweets", description: "Nutritious dry fruit balls" },
  { id: "palli-laddu", name: "Palli Laddu", prices: { "250g": "₹160", "500g": "₹300" }, image: palliladdu, category: "Laddus & Sweets", description: "Peanut jaggery balls" },
  { id: "nuvvula-laddu", name: "Nuvvula Laddu", prices: { "250g": "₹250", "500g": "₹480" }, image: nuvulaladdu, category: "Laddus & Sweets", description: "Sesame seed balls" },
  { id: "sunnundalu", name: "Sunnundalu", prices: { "250g": "₹200", "500g": "₹380" }, image: sunundalu, category: "Laddus & Sweets", description: "Urad dal sweet" },
  { id: "palli-chikki", name: "Palli Chikki", prices: { "200g": "₹180", "500g": "₹420" }, image: palliChikki, category: "Laddus & Sweets", description: "Peanut brittle" },

  // Podis
  { id: "karivepaku-podi", name: "Karivepaku Podi", description: "Aromatic curry leaves powder", prices: { "0.5kg": "₹160", "1kg": "₹300" }, image: karivepakuPodi, category: "Podis" },
  { id: "munigaku-podi", name: "Munigaku Podi", description: "Nutritious drumstick leaves powder", prices: { "0.5kg": "₹220", "1kg": "₹400" }, image: munigakuPodi, category: "Podis" },
];

const categories = ["All", "Non-Veg Pickles", "Veg Pickles", "Cookies", "Chocolates", "Laddus & Sweets", "Podis"];

const MenuSection = ({ onAddToCart }: MenuSectionProps) => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All" 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Menu
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 text-sm rounded-full font-medium transition-all ${
                activeCategory === category 
                ? "bg-orange-500 text-white" 
                : "bg-gray-100 text-gray-800 hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredItems.map((item) => (
            <MenuCard 
              key={item.id} 
              item={item} 
              onAddToCart={onAddToCart} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;