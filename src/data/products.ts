export interface Product {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
    subCategory?: string;
    description: string;
    fabric?: string;
    stock: number;
}

export const products: Product[] = [
    // LEHENGA
    {
        id: "l1",
        name: "Bridal Lehenga (Ivory Gold)",
        price: 45000,
        image: "/images/bridal_boutique_hero_1772535203425.png",
        category: "lehenga",
        subCategory: "Bridal Lehenga",
        description: "A breathtaking ivory and gold bridal lehenga with intricate hand-embroidery. Perfect for a grand wedding reception.",
        fabric: "Silk & Net",
        stock: 5,
    },
    {
        id: "l2",
        name: "Ruby Red Bridal Lehenga",
        price: 52000,
        image: "/images/ruby_red_lehenga_bridal_1772539505207.png",
        category: "lehenga",
        subCategory: "Bridal Lehenga",
        description: "Traditional ruby red lehenga with heavy zari work and gemstone embellishments.",
        fabric: "Velvet",
        stock: 3,
    },

    // KIDS WEAR
    {
        id: "k1",
        name: "Royal Blue Ball Gown",
        price: 8500,
        image: "/images/royal_blue_kids_gown_new_1772539673076.png",
        category: "kids",
        subCategory: "Kids Gown",
        description: "A stunning royal blue gown for your little princess. Ideal for first birthdays and weddings.",
        fabric: "Tulle & Lace",
        stock: 10,
    },
    {
        id: "k2",
        name: "Kids Wear (1st Bday Dress)",
        price: 6500,
        image: "/images/pink_1st_bday_frock_kids_1772539524645.png",
        category: "kids",
        subCategory: "Kids Wear Frock",
        description: "Soft pink layered frock with floral accents for a magical 1st birthday.",
        fabric: "Soft Silk",
        stock: 8,
    },
    {
        id: "k3",
        name: "Designer Kids Frock",
        price: 4500,
        image: "/images/kids_designer_floral_frock_1772539573029.png",
        category: "kids",
        subCategory: "Kids Wear -frock",
        description: "Elegant party wear frock for kids with comfortable lining.",
        fabric: "Cotton Silk",
        stock: 12,
    },

    // GOWNS
    {
        id: "g1",
        name: "Emerald Anarkali Party Gown",
        price: 12500,
        image: "/images/anarkali_party_gown_1772537749299.png",
        category: "gown",
        subCategory: "Anarkali Gown",
        description: "Deep emerald green Anarkali gown with golden embroidery. Perfect for bridesmaids.",
        fabric: "Georgette",
        stock: 6,
    },
    {
        id: "g2",
        name: "Christian Bridal Gown",
        price: 35000,
        image: "/images/christian_bridal_gown_white_1772537791160.png",
        category: "gown",
        subCategory: "Bridal Gown",
        description: "A classic white Christian bridal gown with a contemporary lace design and delicate train.",
        fabric: "Premium Lace & Satin",
        stock: 2,
    },
    {
        id: "g3",
        name: "Reception Gown (Midnight Blue)",
        price: 18000,
        image: "/images/midnight_blue_reception_gown_1772539538064.png",
        category: "gown",
        subCategory: "Reception Gown",
        description: "Sleek and sophisticated reception gown with a touch of sparkle.",
        fabric: "Crepe",
        stock: 4,
    },

    // SAREE & BLOUSE
    {
        id: "s1",
        name: "Red Bridal Silk Saree",
        price: 28000,
        image: "/images/bridal_saree_red_1772537732819.png",
        category: "saree",
        subCategory: "Bridal Saree",
        description: "Traditional Kanchipuram silk saree in vibrant red with heavy gold borders.",
        fabric: "Pure Silk",
        stock: 7,
    },
    {
        id: "s2",
        name: "Designer Party Wear Saree",
        price: 15000,
        image: "/images/organza_designer_saree_modern_1772539559489.png",
        category: "saree",
        subCategory: "Party Wear Saree",
        description: "Modern designer saree with a custom-fit bridal blouse.",
        fabric: "Organza",
        stock: 5,
    },

    // CUSTOMIZED WEAR / FAMILY
    {
        id: "f1",
        name: "Mom N Daughter Powder Pink Combo",
        price: 15500,
        image: "/images/mom_daughter_pink_combo_1772535220848.png",
        category: "custom",
        subCategory: "Mom N Daughter",
        description: "Adorable matching powder pink outfits for mother and daughter. Perfect for 1st birthdays.",
        fabric: "Raw Silk",
        stock: 3,
    },
    {
        id: "f2",
        name: "Family Haldi Dress Set",
        price: 22000,
        image: "/images/family_haldi_combo_1772537767078.png",
        category: "custom",
        subCategory: "Complete Family Attire",
        description: "Bright yellow coordinated outfits for the whole family for Haldi ceremony.",
        fabric: "Cotton Silk",
        stock: 2,
    }
];
