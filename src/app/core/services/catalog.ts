import { Injectable } from '@angular/core';
import { Product, ProductCategory } from './product.model';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Lumina Roller',
      description:
        'Roleta z tkaniną transparentną o matowym wykończeniu. Precyzyjna kontrola światła dziennego z zachowaniem widoku na zewnątrz.',
      image: 'https://images.pexels.com/photos/6585598/pexels-photo-6585598.jpeg?auto=compress&cs=tinysrgb&w=900',
      category: 'roller',
      specs: { material: 'Poliester z powłoką PVC', opacity: '5% przepuszczalności', control: 'Ręczny łańcuch', useCase: 'Salony, biura' },
    },
    {
      id: 2,
      name: 'Noir Blackout',
      description:
        'Zasłona blackout o trzywarstwowej strukturze. Całkowita blokada światła i izolacja termiczna dla idealnych warunków snu.',
      image: 'https://images.pexels.com/photos/6444/pencil-typography-black-design.jpg?auto=compress&cs=tinysrgb&w=900',
      category: 'blackout',
      specs: { material: 'Tkanina blackout 3-warstwowa', opacity: '100% blackout', control: 'Ręczny', useCase: 'Sypialnie, sale konferencyjne' },
    },
    {
      id: 3,
      name: 'Heritage Drapery',
      description:
        'Klasyczna zasłona z naturalnego lnu o splocie ręcznym. Miękka, opadająca tkanina dodaje ciepła i charakteru tradycyjnym wnętrzom.',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=900',
      category: 'traditional',
      specs: { material: '100% len', opacity: 'Filtracja światła', control: 'Ręczny', useCase: 'Salony, jadalnie' },
    },
    {
      id: 4,
      name: 'Silent Motion',
      description:
        'Motorizowana zasłona z cichym silnikiem tubowym i integracją smart-home. Dyskretne sterowanie bez widocznych przewodów.',
      image: 'https://images.pexels.com/photos/3935352/pexels-photo-3935352.jpeg?auto=compress&cs=tinysrgb&w=900',
      category: 'motorized',
      specs: { material: 'Tkanina z włókna szklanego', opacity: '1–10% przepuszczalności', control: 'Silnik tubowy + app', useCase: 'Penthousy, sale konferencyjne' },
    },
    {
      id: 5,
      name: 'Aurora Roller',
      description:
        'Roleta z tkaniną screenową o niskim współczynniku odbicia. Redukuje odblaski i chroni meble przed promieniowaniem UV.',
      image: 'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=900',
      category: 'roller',
      specs: { material: 'Tkanina screenowa PVC', opacity: '3% przepuszczalności', control: 'Ręczny łańcuch', useCase: 'Biura, kuchnie' },
    },
    {
      id: 6,
      name: 'Velvet Noir',
      description:
        'Blackout welurowy o głębokiej teksturze. Luksusowa tkanina, która łączy funkcjonalność blackout z eleganckim wykończeniem.',
      image: 'https://images.pexels.com/photos/3935350/pexels-photo-3935350.jpeg?auto=compress&cs=tinysrgb&w=900',
      category: 'blackout',
      specs: { material: 'Welur blackout', opacity: '100% blackout', control: 'Ręczny', useCase: 'Sypialnie, kina domowe' },
    },
    {
      id: 7,
      name: 'Silk Cascade',
      description:
        'Tradycyjna zasłona jedwabna z ciężkim zaszyciem. Naturalny połysk i opad tworzą luksusowy, hotelowy wyraz.',
      image: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=900',
      category: 'traditional',
      specs: { material: 'Jedwab mieszany', opacity: 'Filtracja światła', control: 'Ręczny', useCase: 'Suite hotelowe, salony' },
    },
    {
      id: 8,
      name: 'Motion Drapery Pro',
      description:
        'Motorizowana zasłana tradycyjna z szyną łukową. Idealna do dużych przeszkleń i okien dachowych w rezydencjach.',
      image: 'https://images.pexels.com/photos/3935351/pexels-photo-3935351.jpeg?auto=compress&cs=tinysrgb&w=900',
      category: 'motorized',
      specs: { material: 'Tkanina lniana', opacity: 'Filtracja światła', control: 'Silnik kurtynowy + app', useCase: 'Atria, okna dachowe' },
    },
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getCategories(): ProductCategory[] {
    return ['roller', 'blackout', 'traditional', 'motorized'];
  }
}
