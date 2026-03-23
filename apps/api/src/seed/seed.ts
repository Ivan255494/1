import { config } from 'dotenv';
import mongoose from 'mongoose';
import { UserModel } from '../models/user.model.js';
import { CategoryModel } from '../models/category.model.js';
import { ProductModel } from '../models/product.model.js';
import { hashPassword } from '../utils/hash.js';

config();

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/start33');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await UserModel.deleteMany({});
    await CategoryModel.deleteMany({});
    await ProductModel.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create admin user
    const adminPassword = await hashPassword('admin123');
    await UserModel.create({
      email: 'admin@start33.ru',
      password: adminPassword,
      firstName: 'Админ',
      lastName: 'Системы',
      role: 'admin',
    });

    // Create test customer
    const customerPassword = await hashPassword('customer123');
    await UserModel.create({
      email: 'customer@start33.ru',
      password: customerPassword,
      firstName: 'Иван',
      lastName: 'Петров',
      role: 'customer',
    });
    console.log('👥 Created users');

    // Create categories
    const categories = await CategoryModel.create([
      {
        name: 'Моторные масла',
        slug: 'motor-oils',
        description: 'Высококачественные моторные масла',
      },
      { name: 'Фильтры', slug: 'filters', description: 'Масляные, воздушные и топливные фильтры' },
      {
        name: 'Тормозные колодки',
        slug: 'brake-pads',
        description: 'Тормозные колодки для всех типов автомобилей',
      },
      { name: 'Аккумуляторы', slug: 'batteries', description: 'Аккумуляторные батареи' },
      {
        name: 'Автохимия',
        slug: 'auto-chemistry',
        description: 'Средства для ухода за автомобилем',
      },
      { name: 'Аксессуары', slug: 'accessories', description: 'Автомобильные аксессуары' },
    ]);
    console.log('📂 Created categories');

    // Create products
    const products = [
      // Моторные масла (категория 0)
      {
        name: 'Масло Mobil Super 3000 5W-40',
        slug: 'maslo-mobil-super-3000-5w-40',
        description:
          'Синтетическое моторное масло премиум класса. Обеспечивает отличную защиту двигателя в широком диапазоне температур. Рекомендуется для современных бензиновых и дизельных двигателей. Снижает износ деталей и продлевает срок службы мотора.',
        price: 2450,
        categoryId: categories[0]._id,
        stock: 50,
        image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&h=300&fit=crop',
      },
      {
        name: 'Масло Castrol EDGE 5W-30',
        slug: 'maslo-castrol-edge-5w-30',
        description:
          'Полностью синтетическое моторное масло с технологией Fluid Titanium. Превосходная защита при экстремальных нагрузках. Идеально для турбированных и высокопроизводительных двигателей.',
        price: 2890,
        categoryId: categories[0]._id,
        stock: 35,
        image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&h=300&fit=crop',
      },
      {
        name: 'Масло Liqui Moly Top Tec 4200 5W-30',
        slug: 'maslo-liqui-moly-top-tec-4200-5w-30',
        description:
          'Высокотехнологичное синтетическое масло для современных двигателей. Специально разработано для автомобилей с сажевыми фильтрами. Обеспечивает экономию топлива и снижение выбросов.',
        price: 3200,
        categoryId: categories[0]._id,
        stock: 25,
        image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&h=300&fit=crop',
      },
      {
        name: 'Масло Shell Helix Ultra 5W-40',
        slug: 'maslo-shell-helix-ultra-5w-40',
        description:
          'Премиальное синтетическое моторное масло с технологией PurePlus. Обеспечивает maximumную чистоту двигателя и защиту от износа.',
        price: 2750,
        categoryId: categories[0]._id,
        stock: 40,
        image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&h=300&fit=crop',
      },
      // Фильтры (категория 1)
      {
        name: 'Фильтр масляный Mann W 712/95',
        slug: 'filtr-maslyanyy-mann-w-712-95',
        description:
          'Высококачественный масляный фильтр для европейских автомобилей. Обеспечивает эффективную фильтрацию масла и защиту двигателя от загрязнений. Соответствует оригинальным спецификациям.',
        price: 450,
        categoryId: categories[1]._id,
        stock: 100,
        image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=300&fit=crop',
      },
      {
        name: 'Фильтр воздушный Bosch F 026 400 036',
        slug: 'filtr-vozdushnyy-bosch-f-026-400-036',
        description:
          'Воздушный фильтр высокого качества от немецкого производителя. Гарантирует оптимальное смесеобразование и защиту двигателя. Увеличивает мощность и снижает расход топлива.',
        price: 680,
        categoryId: categories[1]._id,
        stock: 60,
        image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=300&fit=crop',
      },
      {
        name: 'Фильтр салонный Mann CUK 26009',
        slug: 'filtr-salonnyy-mann-cuk-26009',
        description:
          'Салонный фильтр с активированным углем. Эффективно очищает воздух от пыли, пыльцы и неприятных запахов. Обеспечивает комфорт в салоне автомобиля.',
        price: 520,
        categoryId: categories[1]._id,
        stock: 75,
        image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=300&fit=crop',
      },
      {
        name: 'Фильтр топливный Bosch F 026 402 832',
        slug: 'filtr-toplivnyy-bosch-f-026-402-832',
        description:
          'Топливный фильтр для дизельных двигателей. Обеспечивает эффективную очистку топлива от примесей и воды. Защищает топливную систему от коррозии.',
        price: 890,
        categoryId: categories[1]._id,
        stock: 45,
        image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=300&fit=crop',
      },
      // Тормозные колодки (категория 2)
      {
        name: 'Колодки тормозные ATE Ceramic',
        slug: 'kolodki-tormoznye-ate-ceramic',
        description:
          'Керамические тормозные колодки премиум класса. Минимальная пыль, тихая работа, отличное торможение. Идеальны для комфортной ежедневной эксплуатации.',
        price: 3400,
        categoryId: categories[2]._id,
        stock: 40,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      },
      {
        name: 'Колодки тормозные Brembo P 85 020',
        slug: 'kolodki-tormoznye-brembo-p-85-020',
        description:
          'Оригинальные тормозные колодки от итальянского производителя. Стабильное торможение при любых условиях. Разработаны специально для спортивного стиля вождения.',
        price: 2900,
        categoryId: categories[2]._id,
        stock: 55,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      },
      {
        name: 'Колодки тормозные TRW GDB1447',
        slug: 'kolodki-tormoznye-trw-gdb1447',
        description:
          'Тормозные колодки от известного производителя. Оптимальное сочетание цены и качества. Стабильные характеристики торможения на протяжении всего срока службы.',
        price: 1850,
        categoryId: categories[2]._id,
        stock: 80,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      },
      // Аккумуляторы (категория 3)
      {
        name: 'Аккумулятор Bosch S4 005 60Ah',
        slug: 'akkumulyator-bosch-s4-005-60ah',
        description:
          'Необслуживаемый аккумулятор европейского качества. Высокий пусковой ток, надежный запуск в любую погоду. Подходит для автомобилей среднего класса.',
        price: 6500,
        categoryId: categories[3]._id,
        stock: 20,
        image: 'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=400&h=300&fit=crop',
      },
      {
        name: 'Аккумулятор Varta Blue Dynamic 60Ah',
        slug: 'akkumulyator-varta-blue-dynamic-60ah',
        description:
          'Надежный аккумулятор для всех условий эксплуатации. Технология PowerFrame обеспечивает длительный срок службы. Отличное соотношение цены и качества.',
        price: 5900,
        categoryId: categories[3]._id,
        stock: 30,
        image: 'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=400&h=300&fit=crop',
      },
      {
        name: 'Аккумулятор Topla Energy 74Ah',
        slug: 'akkumulyator-topla-energy-74ah',
        description:
          'Словенский аккумулятор премиум сегмента. Увеличенная емкость для автомобилей с большим количеством электроники. Гарантия 3 года.',
        price: 7200,
        categoryId: categories[3]._id,
        stock: 15,
        image: 'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=400&h=300&fit=crop',
      },
      // Автохимия (категория 4)
      {
        name: 'Омывающая жидкость LIQUI MOLY Scheiben-Frostschutz',
        slug: 'omyvayushchaya-zhidkost-liqui-moly-scheiben-frostschutz',
        description:
          'Незамерзающая омывающая жидкость до -30°C. Эффективно удаляет дорожную грязь, соль и насекомых. Безопасна для лакокрасочного покрытия и резиновых уплотнений.',
        price: 350,
        categoryId: categories[4]._id,
        stock: 80,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      },
      {
        name: 'Очиститель карбюратора Mannol Carburetor Cleaner',
        slug: 'ochistitel-karbyuratora-mannol-carburetor-cleaner',
        description:
          'Эффективный очиститель карбюратора и дроссельной заслонки. Быстро растворяет отложения и нагар. Восстанавливает стабильную работу двигателя.',
        price: 280,
        categoryId: categories[4]._id,
        stock: 45,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      },
      {
        name: 'Смазка WD-40 100мл',
        slug: 'smazka-wd-40-100ml',
        description:
          'Универсальная проникающая смазка. Устраняет скрипы, защищает от коррозии, вытесняет влагу. Незаменимый помощник в гараже и дома.',
        price: 420,
        categoryId: categories[4]._id,
        stock: 120,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      },
      {
        name: 'Антифриз Felix Carbox 5л',
        slug: 'antifriz-felix-carbox-5l',
        description:
          'Готовый к использованию антифриз на основе карбоксилатных присадок. Защита от замерзания до -40°C. Срок службы 5 лет.',
        price: 890,
        categoryId: categories[4]._id,
        stock: 55,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      },
      // Аксессуары (категория 5)
      {
        name: 'Держатель телефона Baseus',
        slug: 'derzhatel-telefona-baseus',
        description:
          'Универсальный магнитный держатель для смартфона. Надежная фиксация одной рукой. Совместим со всеми типами телефонов. Легкая установка на приборную панель.',
        price: 890,
        categoryId: categories[5]._id,
        stock: 70,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      },
      {
        name: 'Автомобильный компрессор Xiaomi',
        slug: 'avtomobilnyy-kompressor-xiaomi',
        description:
          'Портативный компрессор с цифровым манометром. Быстрая накачка шин, мячей, матрасов. Встроенный аккумулятор, USB-зарядка. Компактный размер для хранения в багажнике.',
        price: 2100,
        categoryId: categories[5]._id,
        stock: 25,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      },
      {
        name: 'Видеорегистратор Xiaomi 70mai',
        slug: 'videoregistrator-xiaomi-70mai',
        description:
          'Компактный видеорегистратор с разрешением FullHD. Широкий угол обзора 130°, ночной режим, датчик движения. Автоматическая запись при включении зажигания.',
        price: 3500,
        categoryId: categories[5]._id,
        stock: 18,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      },
      {
        name: 'Набор инструментов аварийный',
        slug: 'nabor-instrumentov-avariynyy',
        description:
          'Компактный аварийный набор: буксировочный трос, знак аварийной остановки, перчатки, фонарик. Все необходимое для экстренных ситуаций на дороге.',
        price: 1250,
        categoryId: categories[5]._id,
        stock: 40,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      },
    ];

    await ProductModel.create(products);
    console.log(`🛍️  Created ${products.length} products`);

    console.log('\n✅ Seed completed successfully!');
    console.log('\n📧 Test accounts:');
    console.log('   Admin: admin@start33.ru / admin123');
    console.log('   Customer: customer@start33.ru / customer123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
}

seed();
