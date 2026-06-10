export type Product = {
  id: string
  name: string
  price: number
  category: "Men" | "Women" | "Essentials" | "Outerwear"
  subtitle: string
  image: string
  colors: { name: string; hex: string }[]
  sizes: string[]
  description: string
  details: string[]
  isNew?: boolean
}

export const products: Product[] = [
  {
    id: "heavyweight-tee",
    name: "Heavyweight Cotton Tee",
    price: 68,
    category: "Essentials",
    subtitle: "Oatmeal",
    image: "/products/tee-oatmeal.png",
    colors: [
      { name: "Oatmeal", hex: "#d8cdb8" },
      { name: "Black", hex: "#2a2a28" },
      { name: "Olive", hex: "#6b6b4e" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Cut from 9oz long-staple cotton, our heavyweight tee is built to hold its shape wash after wash. A modern fit with a structured collar and clean hem.",
    details: [
      "9oz long-staple combed cotton",
      "Ribbed crewneck collar",
      "Garment dyed for depth of color",
      "Made in Portugal",
    ],
    isNew: true,
  },
  {
    id: "field-overshirt",
    name: "Field Overshirt",
    price: 188,
    category: "Men",
    subtitle: "Olive",
    image: "/products/overshirt-olive.png",
    colors: [
      { name: "Olive", hex: "#6b6b4e" },
      { name: "Tan", hex: "#b7a07e" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "A versatile layer that works open or buttoned. Heavyweight cotton twill with a relaxed shoulder and twin chest pockets.",
    details: [
      "100% cotton twill, 10oz",
      "Corozo nut buttons",
      "Twin flap chest pockets",
      "Made in Japan",
    ],
  },
  {
    id: "selvedge-denim",
    name: "Selvedge Denim",
    price: 158,
    category: "Men",
    subtitle: "Raw Indigo",
    image: "/products/denim.png",
    colors: [{ name: "Raw Indigo", hex: "#33415c" }],
    sizes: ["28", "30", "32", "34", "36"],
    description:
      "Raw 13.5oz selvedge denim woven on vintage shuttle looms. Designed to fade beautifully and uniquely to its wearer over time.",
    details: [
      "13.5oz selvedge denim",
      "Woven on shuttle looms",
      "Hidden rivets, tapered leg",
      "Made in the USA",
    ],
    isNew: true,
  },
  {
    id: "merino-knit",
    name: "Merino Crew Knit",
    price: 145,
    category: "Women",
    subtitle: "Cream",
    image: "/products/knit-cream.png",
    colors: [
      { name: "Cream", hex: "#e8ded0" },
      { name: "Camel", hex: "#b7a07e" },
    ],
    sizes: ["XS", "S", "M", "L"],
    description:
      "Spun from extra-fine merino wool for warmth without weight. A clean crewneck silhouette that layers effortlessly.",
    details: [
      "Extra-fine 19.5 micron merino",
      "Fully fashioned knit",
      "Naturally temperature regulating",
      "Made in Scotland",
    ],
  },
  {
    id: "pleated-trouser",
    name: "Pleated Wool Trouser",
    price: 198,
    category: "Women",
    subtitle: "Camel",
    image: "/products/trouser-camel.png",
    colors: [
      { name: "Camel", hex: "#b7a07e" },
      { name: "Charcoal", hex: "#3a3a38" },
    ],
    sizes: ["24", "26", "28", "30", "32"],
    description:
      "A single-pleat trouser tailored from Italian wool flannel. Sits at the natural waist with a clean, tapered break.",
    details: [
      "Italian wool flannel",
      "Single forward pleat",
      "Hook-and-bar closure",
      "Made in Italy",
    ],
  },
  {
    id: "topcoat",
    name: "Wool Topcoat",
    price: 445,
    category: "Outerwear",
    subtitle: "Tan",
    image: "/products/coat-tan.png",
    colors: [
      { name: "Tan", hex: "#b7a07e" },
      { name: "Charcoal", hex: "#3a3a38" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "An unstructured topcoat in double-faced wool. Cut long and lean with a notch lapel and patch pockets for everyday elegance.",
    details: [
      "Double-faced wool, no lining",
      "Hand-finished notch lapel",
      "Patch pockets",
      "Made in Italy",
    ],
    isNew: true,
  },
]

export function getProduct(id: string) {
  return products.find((p) => p.id === id)
}

export function formatPrice(value: number) {
  return `$${value.toFixed(0)}`
}
