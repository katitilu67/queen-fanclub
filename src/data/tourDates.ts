export interface TourStop {
  city: string;
  venue: string;
}

export const TOUR_STOPS: TourStop[] = [
  { city: 'Londres', venue: 'Wembley Stadium' },
  { city: 'Buenos Aires', venue: 'Estadio Monumental' },
  { city: 'Tokio', venue: 'Budokan Hall' },
  { city: 'Nueva York', venue: 'Madison Square Garden' },
  { city: 'Río de Janeiro', venue: 'Maracaná' },
  { city: 'Sídney', venue: 'Entertainment Centre' },
  { city: 'Múnich', venue: 'Olympiahalle' },
  { city: 'Estocolmo', venue: 'Globen Arena' },
  { city: 'Barcelona', venue: 'Palau Sant Jordi' },
  { city: 'Ciudad de México', venue: 'Palacio de los Deportes' },
  { city: 'París', venue: 'Bercy Arena' },
  { city: 'Madrid', venue: 'WiZink Center' },
  { city: 'Montreal', venue: 'Bell Centre' },
  { city: 'Berlín', venue: 'Waldbühne' },
  { city: 'Ámsterdam', venue: 'Ziggo Dome' },
  { city: 'Praga', venue: 'O2 Arena' },
  { city: 'Viena', venue: 'Stadthalle' },
  { city: 'Roma', venue: 'Palazzo dello Sport' },
  { city: 'Milán', venue: 'Mediolanum Forum' },
  { city: 'Lisboa', venue: 'Altice Arena' },
  { city: 'Santiago', venue: 'Estadio Nacional' },
  { city: 'Bogotá', venue: 'Movistar Arena' },
  { city: 'Lima', venue: 'Estadio Nacional' },
  { city: 'Johannesburgo', venue: 'Ellis Park' },
  { city: 'Seúl', venue: 'Olympic Gymnastics Arena' },
  { city: 'Osaka', venue: 'Kyocera Dome' },
  { city: 'Toronto', venue: 'Scotiabank Arena' },
  { city: 'Chicago', venue: 'United Center' },
];

export const ABSURD_DATE_FORMATS: ((n: number) => string)[] = [
  (n) => `Ocurrió ${n} días después del cumpleaños de Brian May`,
  (n) => `Hace ${n * 1000} minutos`,
  () => 'En el aniversario del peinado de John Deacon',
  (n) => `${n} semanas antes de que Roger Taylor estornudara`,
  (n) => `El mismo día pero ${n} años más tarde que Bohemian Rhapsody`,
  (n) => `Pasaron ${n} horas desde el último café de Freddie`,
  (n) => `Sucedió ${n * 7} segundos después del Big Bang`,
  (n) => `${n} lunas llenas después del Live Aid`,
  (n) => `Exactamente ${n} suspiros antes de la pausa de invierno`,
  (n) => `Dentro de ${n} martes que todavía no han ocurrido`,
  (n) => `Hace ${n} años que alguien dijo "esto es buena idea"`,
  () => 'La semana en que el micrófono de Freddie se quedó sin pilas',
];
