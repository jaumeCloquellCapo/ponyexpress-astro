import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*', { eager: true });

const alts = {
  'grupo.jpeg': ['Niñas con los brazos en alto montadas en ponis, junto a un carro tirado por otro poni', 'Girls with their arms in the air riding ponies, next to a pony-drawn cart'],
  '9-min.jpg': ['Un grupo de niños en un carro y sobre ponis en un jardín', 'A group of children in a cart and on ponies in a garden'],
  'b9.jpeg': ['Niños subidos a un carro tirado por un poni frente a las cuadras', 'Children in a pony-drawn cart in front of the stables'],
  'b8.jpeg': ['Una familia de paseo en carro por el camino de la finca', 'A family riding in a cart along the farm track'],
  '14-min.jpeg': ['Excursión con ponis y carro por un camino de campo', 'An outing with ponies and a cart along a country track'],
  '12-min.jpeg': ['Un niño montado en un poni blanco entre pinos', 'A boy riding a white pony among pine trees'],
  '4-min.jpg': ['Un jinete disfrazado sobre un poni en una fiesta con público', 'A rider in costume on a pony at a fiesta with a crowd'],
  'finca.webp': ['Un grupo a caballo por el camino de la finca', 'A group riding along the farm track'],
  'parada.webp': ['Ponis ensillados a la sombra', 'Saddled ponies in the shade'],
  'parada-logo.webp': ['Zona de sombra bajo los árboles con el cartel de Pony Express', 'Shaded area under the trees with the Pony Express sign'],
  'b6.jpeg': ['Mesas bajo un olivo decoradas con globos para un cumpleaños', 'Tables under an olive tree decorated with balloons for a birthday'],
  'b1.jpeg': ['Cartel de feliz cumpleaños y globos en el jardín de la finca', 'Happy birthday banner and balloons in the farm garden'],
  'b7.jpeg': ['Niños jugando en la cama elástica', 'Children playing on the trampoline'],
  'b5.jpeg': ['Dos niñas saltando en la cama elástica', 'Two girls jumping on the trampoline'],
  'b3.jpeg': ['Castillo hinchable y carpas en la explanada de la finca', 'Bouncy castle and gazebos in the farm yard'],
  'b10.jpeg': ['Césped con un tobogán infantil entre olivos', "Lawn with a children's slide among olive trees"],
  'b4.jpeg': ['Mesas de picnic en el patio de la finca', 'Picnic tables in the farm courtyard'],
  'b11.jpeg': ['Porche cubierto con mesas', 'Covered porch with tables'],
  'b2.jpeg': ['Vista aérea de la finca y sus campos', 'Aerial view of the farm and its fields'],
  '10-min.jpeg': ['Las cuadras y el patio de la finca', 'The stables and farm courtyard'],
  '13-min.jpeg': ['Ponis pastando en una ladera', 'Ponies grazing on a hillside'],
  '11-min.jpeg': ['Ponis sueltos por un camino entre pinos', 'Ponies loose on a track among pine trees'],
  '2-min.jpg': ['Dos ponis entre la hierba alta', 'Two ponies in tall grass'],
  '3-min.jpg': ['Una yegua y su potro a la sombra de un árbol', 'A mare and her foal in the shade of a tree'],
  '1-min.jpg': ['Una yegua clara con su potro', 'A pale mare with her foal'],
} satisfies Record<string, [string, string]>;

export type PhotoName = keyof typeof alts;

export function photo(name: PhotoName) {
  const [es, en] = alts[name];
  return { image: files[`../assets/photos/${name}`].default, alt: { es, en } };
}

export const galleryPhotos = Object.keys(alts) as PhotoName[];

export const birthdayPhotos: PhotoName[] = ['b6.jpeg', '9-min.jpg', 'b7.jpeg', 'b1.jpeg', 'b9.jpeg', 'b3.jpeg', 'b10.jpeg', 'b4.jpeg'];
