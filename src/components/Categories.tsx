import { ArrowRight } from 'lucide-react';
import mensTraditional from '../assets/mens/traditional-kurta.png';
import mensFormal from '../assets/mens/formal-shirt.png';
import mensCasual from '../assets/mens/casual-wear.png';
import mensEthnic from '../assets/mens/ethnic-wear.png';
import womensSaree from '../assets/womens/designer-saree.png';
import womensSalwar from '../assets/womens/salwar-suit.png';
import womensLehenga from '../assets/womens/lehenga.png';
import womensKurti from '../assets/womens/kurti-tops.png';
import kidsBoys from '../assets/kids/boys-wear.png';
import kidsGirls from '../assets/kids/girls-wear.png';
import kidsEthnic from '../assets/kids/ethnic-kids-wear.png';
import kidsParty from '../assets/kids/party-wear.png';

export default function Categories() {
  const categories = [
    {
      id: 'men',
      title: "Men's Collection",
      description: 'Discover our premium range of traditional and modern menswear',
      image: mensCasual,
      products: [
        {
          name: 'Traditional Kurtas',
          image: mensTraditional,
          price: '₹1,999',
        },
        {
          name: 'Formal Shirts',
          image: mensFormal,
          price: '₹1,499',
        },
        {
          name: 'Casual Wear',
          image: mensCasual,
          price: '₹1,299',
        },
        {
          name: 'Ethnic Wear',
          image: mensEthnic,
          price: '₹2,499',
        },
      ],
    },
    {
      id: 'women',
      title: "Women's Collection",
      description: 'Explore elegant sarees, suits, and contemporary fashion',
      image:
        'https://images.pexels.com/photos/6311633/pexels-photo-6311633.jpeg?auto=compress&cs=tinysrgb&w=800',
      products: [
        {
          name: 'Designer Sarees',
          image: womensSaree,
          price: '₹3,999',
        },
        {
          name: 'Salwar Suits',
          image: womensSalwar,
          price: '₹2,499',
        },
        {
          name: 'Lehengas',
          image: womensLehenga,
          price: '₹5,499',
        },
        {
          name: 'Kurtis & Tops',
          image: womensKurti,
          price: '₹1,199',
        },
      ],
    },
    {
      id: 'kids',
      title: 'Kids Collection',
      description: 'Adorable and comfortable clothing for your little ones',
      image: kidsBoys,
      products: [
        {
          name: 'Boys Wear',
          image: kidsBoys,
          price: '₹999',
        },
        {
          name: 'Girls Wear',
          image: kidsGirls,
          price: '₹999',
        },
        {
          name: 'Ethnic Kids Wear',
          image: kidsEthnic,
          price: '₹1,499',
        },
        {
          name: 'Party Wear',
          image: kidsParty,
          price: '₹1,799',
        },
      ],
    },
  ];

  return (
    <div className="bg-white py-16">
      {categories.map((category, index) => (
        <section
          key={category.id}
          id={category.id}
          className={`py-12 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}
        >
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {category.title}
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                {category.description}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {category.products.map((product, idx) => (
                <div
                  key={idx}
                  className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer"
                >
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl font-bold mb-1">{product.name}</h3>
                    <p className="text-sm font-semibold mb-2">{product.price}</p>
                    <button className="flex items-center space-x-2 text-sm font-medium">
                      <span>View Collection</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-full text-sm font-semibold text-gray-900 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300">
                    {product.name}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <button className="bg-orange-600 text-white px-8 py-3 rounded-full hover:bg-orange-700 transition-all transform hover:scale-105 inline-flex items-center space-x-2 shadow-lg">
                <span className="font-medium">View All {category.title}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
