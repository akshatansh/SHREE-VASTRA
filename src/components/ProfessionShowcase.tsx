import corporateOffice from '../assets/profession/corporate-office.png';
import weddingFestive from '../assets/profession/wedding-festive.png';
import traditionalCultural from '../assets/profession/traditional-cultural.png';
import casualWeekend from '../assets/profession/casual-weekend.png';

export default function ProfessionShowcase() {
  const professions = [
    {
      title: 'Corporate / Office Wear',
      description: 'Sharp formal shirts, trousers and blazers for everyday office and boardroom meetings.',
      image: corporateOffice,
    },
    {
      title: 'Wedding & Festive Wear',
      description: 'Royal sherwanis, lehengas and sarees for weddings, receptions and grand celebrations.',
      image: weddingFestive,
    },
    {
      title: 'Traditional & Cultural Events',
      description: 'Elegant kurtas, sarees and ethnic sets perfect for pujas and cultural functions.',
      image: traditionalCultural,
    },
    {
      title: 'Casual & Weekend Outings',
      description: 'Comfortable casuals for everyday wear, movies, cafes and family gatherings.',
      image: casualWeekend,
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Dress for Every Occasion & Profession
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From formal shirts for office to traditional kurtas for cultural events, Shree Vastra has
            curated looks for every profession and occasion.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {professions.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all cursor-pointer"
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-5 space-y-2">
                <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

