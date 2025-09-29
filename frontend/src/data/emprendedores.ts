export interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  whatsappLink?: string;
  instagramLink?: string;
}

export interface Entrepreneur {
  id: number;
  name: string;
  description: string;
  profileImage: string;
  tiktokLink: string;
  followers: number;
  products: Product[];
}

export const entrepreneurs: Entrepreneur[] = [
  {
    id: 1,
    name: "María Ropa",
    description: "Ropa y accesorios hechos a mano",
    profileImage: "https://www.shutterstock.com/image-vector/woman-face-one-line-drawing-600nw-2493788945.jpg",
    tiktokLink: "https://www.tiktok.com/@mariaropa",
    followers: 23,
    products: [
      {
        id: 1,
        name: "Camisa estampada",
        price: "$1500",
        image: "https://tequierofashion.com/cdn/shop/files/S3ebd6e1fb9724cca8bcd00cffaab207eA_1024x1024@2x.jpg?v=1698256905",
        whatsappLink: "https://wa.me/549112345678",
      },
      {
        id: 2,
        name: "Bufanda tejida",
        price: "$900",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnSBWdohrqd7B18s8hHqIEiMaXzu3yPMsbPQ&s",
        instagramLink: "https://www.instagram.com/maria.ropahandmade",
      },
    ],
  },
  {
    id: 2,
    name: "Juan Cosmética",
    description: "Cosmética natural y vegana",
    profileImage: "https://st2.depositphotos.com/2706039/43236/v/450/depositphotos_432360808-stock-illustration-abstract-face-line-drawing-beauty.jpg",
    tiktokLink: "https://www.tiktok.com/@juancosmetica",
    followers: 45,
    products: [
      {
        id: 3,
        name: "Crema hidratante",
        price: "$1200",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0k6TxibAE-VtokFtVv174wb2Hb0TTQNopVQ&s",
      },
    ],
  },
];
